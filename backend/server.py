"""API Backend - Vanda Vale | Solicitadora."""
from fastapi import FastAPI, APIRouter, HTTPException, BackgroundTasks
from fastapi.responses import FileResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import re
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr, field_validator
from typing import Optional, Literal
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

from emails import send_booking_confirmation, send_booking_notification, send_contact_notification  # noqa: E402
from pdf_guides import GUIDES, GUIDES_DIR, ensure_all_guides  # noqa: E402

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="Vanda Vale | Solicitadora API")
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

EMERGENT_LLM_KEY = os.environ.get("EMERGENT_LLM_KEY", "")

PHONE_RE = re.compile(r"^[+\d][\d\s()-]{6,20}$")


def now_iso():
    return datetime.now(timezone.utc).isoformat()


# ---------------------- Models ----------------------
class BookingCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    phone: str = Field(min_length=7, max_length=25)
    type: Literal["presencial", "online", "telefonica"]
    date: str  # YYYY-MM-DD
    time: str  # HH:MM
    subject: str = Field(min_length=2, max_length=200)
    message: Optional[str] = Field(default=None, max_length=2000)
    consent: bool = True

    @field_validator("phone")
    @classmethod
    def valid_phone(cls, v):
        if not PHONE_RE.match(v.strip()):
            raise ValueError("N\u00famero de telefone inv\u00e1lido")
        return v.strip()

    @field_validator("date")
    @classmethod
    def valid_date(cls, v):
        d = datetime.strptime(v, "%Y-%m-%d").date()
        if d < datetime.now(timezone.utc).date():
            raise ValueError("A data n\u00e3o pode ser no passado")
        return v

    @field_validator("time")
    @classmethod
    def valid_time(cls, v):
        datetime.strptime(v, "%H:%M")
        return v


class ContactCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    phone: Optional[str] = Field(default=None, max_length=25)
    subject: Optional[str] = Field(default=None, max_length=200)
    message: str = Field(min_length=5, max_length=3000)
    consent: bool = True


class NewsletterCreate(BaseModel):
    email: EmailStr


class GuideLeadCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    phone: str = Field(min_length=7, max_length=25)
    guide_slug: str
    consent: bool = True

    @field_validator("guide_slug")
    @classmethod
    def valid_guide(cls, v):
        if v not in GUIDES:
            raise ValueError("Guia inexistente")
        return v


class ChatMessage(BaseModel):
    session_id: str = Field(min_length=6, max_length=80)
    message: str = Field(min_length=1, max_length=1500)


# ---------------------- Endpoints ----------------------
@api_router.get("/")
async def root():
    return {"message": "Vanda Vale | Solicitadora API", "status": "ok"}


@api_router.post("/bookings")
async def create_booking(payload: BookingCreate):
    booking = payload.model_dump()
    booking["id"] = str(uuid.uuid4())
    booking["created_at"] = now_iso()
    booking["status"] = "pendente"
    await db.bookings.insert_one({**booking})

    confirmation = await send_booking_confirmation(booking)
    notification = await send_booking_notification(booking)

    await db.bookings.update_one(
        {"id": booking["id"]},
        {"$set": {"email_confirmation_sent": confirmation.get("sent", False), "email_notification_sent": notification.get("sent", False)}},
    )
    return {
        "success": True,
        "id": booking["id"],
        "email_sent": confirmation.get("sent", False),
        "message": "Marca\u00e7\u00e3o registada com sucesso." + ("" if confirmation.get("sent") else " O email de confirma\u00e7\u00e3o ser\u00e1 enviado ap\u00f3s valida\u00e7\u00e3o manual."),
    }


@api_router.post("/contact")
async def create_contact(payload: ContactCreate):
    contact = payload.model_dump()
    contact["id"] = str(uuid.uuid4())
    contact["created_at"] = now_iso()
    await db.contacts.insert_one({**contact})
    notification = await send_contact_notification(contact)
    return {"success": True, "id": contact["id"], "email_sent": notification.get("sent", False), "message": "Mensagem enviada com sucesso. Entraremos em contacto brevemente."}


@api_router.post("/newsletter")
async def subscribe_newsletter(payload: NewsletterCreate):
    existing = await db.newsletter.find_one({"email": payload.email.lower()}, {"_id": 0})
    if existing:
        return {"success": True, "message": "Este email j\u00e1 est\u00e1 subscrito."}
    await db.newsletter.insert_one({"id": str(uuid.uuid4()), "email": payload.email.lower(), "created_at": now_iso()})
    return {"success": True, "message": "Subscri\u00e7\u00e3o efetuada com sucesso."}


@api_router.get("/guides")
async def list_guides():
    return {"guides": [{"slug": slug, "title": g["title"], "subtitle": g["subtitle"]} for slug, g in GUIDES.items()]}


@api_router.post("/guides/lead")
async def create_guide_lead(payload: GuideLeadCreate):
    lead = payload.model_dump()
    lead["id"] = str(uuid.uuid4())
    lead["created_at"] = now_iso()
    await db.guides_leads.insert_one({**lead})
    return {"success": True, "lead_id": lead["id"], "download_url": f"/api/guides/{payload.guide_slug}/download?lead={lead['id']}"}


@api_router.get("/guides/{slug}/download")
async def download_guide(slug: str, lead: Optional[str] = None):
    if slug not in GUIDES:
        raise HTTPException(status_code=404, detail="Guia n\u00e3o encontrado")
    if lead:
        found = await db.guides_leads.find_one({"id": lead}, {"_id": 0})
        if not found:
            raise HTTPException(status_code=403, detail="Preencha o formul\u00e1rio para descarregar o guia")
    else:
        raise HTTPException(status_code=403, detail="Preencha o formul\u00e1rio para descarregar o guia")
    path = GUIDES_DIR / f"{slug}.pdf"
    if not path.exists():
        ensure_all_guides()
    return FileResponse(str(path), media_type="application/pdf", filename=f"{slug}.pdf")


# ---------------------- Chatbot IA ----------------------
CHAT_SYSTEM_MESSAGE = (
    "\u00c9s o assistente virtual do escrit\u00f3rio de Vanda Vale, Solicitadora em Leiria (C\u00e9dula Profissional n.\u00ba 10333). "
    "Respondes sempre em Portugu\u00eas de Portugal, de forma clara, profissional, cordial e concisa. "
    "Prestas informa\u00e7\u00e3o geral sobre os servi\u00e7os de solicitadoria: compra e venda de im\u00f3veis, registos prediais, heran\u00e7as, "
    "partilhas, invent\u00e1rios, procura\u00e7\u00f5es, reconhecimento de assinaturas, certifica\u00e7\u00e3o de documentos, constitui\u00e7\u00e3o de empresas, "
    "contratos, registo comercial, registo autom\u00f3vel, cobran\u00e7a de d\u00edvidas, execu\u00e7\u00f5es e autoriza\u00e7\u00e3o de sa\u00edda de menores do territ\u00f3rio nacional. "
    "NUNCA d\u00e1s aconselhamento jur\u00eddico vinculativo nem garantes resultados \u2013 recomendas sempre a marca\u00e7\u00e3o de uma consulta para an\u00e1lise do caso concreto. "
    "Informa\u00e7\u00f5es \u00fateis: atendimento presencial em Leiria (Rua Doutor Agostinho Tinoco, Lote 7, 1.\u00ba Esq., 2400-084 Leiria) e online para todo o pa\u00eds; "
    "hor\u00e1rio 09h00-19h00; telefone/WhatsApp 939 088 952; email Vandavale10333@osae.pt; atendimento em Portugu\u00eas, Ingl\u00eas e Espanhol. "
    "Se te perguntarem pre\u00e7os exatos, explica que os honor\u00e1rios dependem do caso e sugere contacto direto. "
    "Mant\u00e9m as respostas com menos de 180 palavras."
)

_chat_sessions = {}


@api_router.post("/chat")
async def chat_endpoint(payload: ChatMessage):
    await db.chat_messages.insert_one({"id": str(uuid.uuid4()), "session_id": payload.session_id, "role": "user", "content": payload.message, "created_at": now_iso()})
    try:
        from emergentintegrations.llm.chat import LlmChat, UserMessage
        message_text = payload.message
        if payload.session_id not in _chat_sessions:
            _chat_sessions[payload.session_id] = LlmChat(
                api_key=EMERGENT_LLM_KEY,
                session_id=payload.session_id,
                system_message=CHAT_SYSTEM_MESSAGE,
            ).with_model("openai", "gpt-5.4")
            # Em ambientes serverless (ex. Vercel) a mem\u00f3ria n\u00e3o persiste entre
            # invoca\u00e7\u00f5es: reconstruir contexto a partir do hist\u00f3rico em MongoDB.
            history = await db.chat_messages.find(
                {"session_id": payload.session_id}, {"_id": 0}
            ).sort("created_at", 1).to_list(30)
            prior = [m for m in history if not (m["role"] == "user" and m["content"] == payload.message)][-10:]
            if prior:
                transcript = "\n".join(
                    f"{'Utilizador' if m['role'] == 'user' else 'Assistente'}: {m['content']}" for m in prior
                )
                message_text = (
                    f"[Contexto da conversa anterior]\n{transcript}\n[Fim do contexto]\n\n{payload.message}"
                )
        chat = _chat_sessions[payload.session_id]
        response = await chat.send_message(UserMessage(text=message_text))
        await db.chat_messages.insert_one({"id": str(uuid.uuid4()), "session_id": payload.session_id, "role": "assistant", "content": response, "created_at": now_iso()})
        return {"success": True, "reply": response}
    except Exception as e:
        logger.error(f"Erro no chatbot: {e}")
        return {
            "success": False,
            "reply": "De momento o assistente virtual n\u00e3o est\u00e1 dispon\u00edvel. Contacte-nos diretamente pelo 939 088 952 (telefone/WhatsApp) ou marque uma consulta atrav\u00e9s do website. Teremos todo o gosto em ajudar.",
        }


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def startup():
    try:
        ensure_all_guides()
        logger.info("Guias PDF verificados/gerados")
    except Exception as e:
        # Em ambientes serverless os PDFs s\u00e3o gerados on-demand no download
        logger.warning(f"Gera\u00e7\u00e3o de guias adiada para on-demand: {e}")


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
