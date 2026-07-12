"""Templates e envio de emails via Resend para Vanda Vale | Solicitadora."""
import os
import asyncio
import logging
import resend
from dotenv import load_dotenv
from pathlib import Path

load_dotenv(Path(__file__).parent / ".env")

logger = logging.getLogger(__name__)

resend.api_key = os.environ.get("RESEND_API_KEY", "")
SENDER_EMAIL = os.environ.get("SENDER_EMAIL", "onboarding@resend.dev")
NOTIFY_EMAIL = os.environ.get("BOOKING_NOTIFY_EMAIL", "")

BRAND_WINE = "#8B1E2D"
BRAND_BLACK = "#111111"

FOOTER_HTML = f"""
<tr><td style="background-color: {BRAND_BLACK}; padding: 18px; text-align: center; color: #FFFFFF; font-size: 12px; line-height: 1.6;">
  Vanda Vale | Solicitadora &middot; C&eacute;dula Profissional n.&ordm; 10333<br/>
  Rua Doutor Agostinho Tinoco, Lote 7, 1.&ordm; Esq., 2400-084 Leiria<br/>
  Tel/WhatsApp: 939 088 952 &middot; Vandavale10333@osae.pt
</td></tr>
"""


def _wrap(title: str, body_html: str) -> str:
    return f"""
<table width="100%" cellpadding="0" cellspacing="0" style="font-family: Arial, Helvetica, sans-serif; background-color: #F5F5F5; padding: 24px 8px;">
  <tr><td align="center">
    <table width="600" cellpadding="0" cellspacing="0" style="background-color: #FFFFFF; border-radius: 8px; overflow: hidden; max-width: 600px; width: 100%;">
      <tr><td style="background-color: {BRAND_WINE}; padding: 22px; text-align: center;">
        <span style="color: #FFFFFF; font-size: 20px; font-weight: bold; letter-spacing: 0.5px;">Vanda Vale | Solicitadora</span>
      </td></tr>
      <tr><td style="padding: 30px;">
        <h2 style="color: {BRAND_BLACK}; margin: 0 0 16px 0; font-size: 20px;">{title}</h2>
        {body_html}
      </td></tr>
      {FOOTER_HTML}
    </table>
  </td></tr>
</table>
"""


async def _send(to: str, subject: str, html: str):
    if not resend.api_key:
        logger.warning("RESEND_API_KEY nao configurada - email nao enviado")
        return {"sent": False, "error": "api_key_missing"}
    params = {
        "from": f"Vanda Vale Solicitadora <{SENDER_EMAIL}>",
        "to": [to],
        "subject": subject,
        "html": html,
    }
    try:
        email = await asyncio.to_thread(resend.Emails.send, params)
        logger.info(f"Email enviado para {to} (id={email.get('id')})")
        return {"sent": True, "id": email.get("id")}
    except Exception as e:
        logger.error(f"Falha no envio de email para {to}: {e}")
        return {"sent": False, "error": str(e)}


TYPE_LABELS = {
    "presencial": "Consulta Presencial",
    "online": "Consulta Online",
    "telefonica": "Consulta Telef\u00f3nica",
}


async def send_booking_confirmation(booking: dict):
    """Email de confirma\u00e7\u00e3o para o cliente."""
    tipo = TYPE_LABELS.get(booking["type"], booking["type"])
    body = f"""
<p style="color: #333333; font-size: 15px; line-height: 1.7;">Exmo.(a) Sr.(a) <strong>{booking['name']}</strong>,</p>
<p style="color: #333333; font-size: 15px; line-height: 1.7;">O seu pedido de marca&ccedil;&atilde;o de consulta foi registado com sucesso. Seguem os detalhes:</p>
<table cellpadding="8" cellspacing="0" style="background-color: #F5F5F5; border-radius: 6px; width: 100%; font-size: 14px; color: {BRAND_BLACK}; margin: 12px 0;">
  <tr><td style="width:130px;"><strong>Tipo:</strong></td><td>{tipo}</td></tr>
  <tr><td><strong>Data:</strong></td><td>{booking['date']}</td></tr>
  <tr><td><strong>Hora:</strong></td><td>{booking['time']}</td></tr>
  <tr><td><strong>Assunto:</strong></td><td>{booking['subject']}</td></tr>
</table>
<p style="color: #333333; font-size: 15px; line-height: 1.7;">Entraremos em contacto consigo para confirmar a disponibilidade da data e hora escolhidas. Caso necessite de alterar ou cancelar a marca&ccedil;&atilde;o, contacte-nos atrav&eacute;s do 939 088 952 (telefone ou WhatsApp).</p>
<p style="color: #333333; font-size: 15px; line-height: 1.7;">Com os melhores cumprimentos,<br/><strong>Vanda Vale</strong><br/>Solicitadora &middot; C&eacute;dula n.&ordm; 10333</p>
"""
    return await _send(
        booking["email"],
        "Confirma\u00e7\u00e3o de Marca\u00e7\u00e3o de Consulta \u2013 Vanda Vale | Solicitadora",
        _wrap("Confirma\u00e7\u00e3o de Marca\u00e7\u00e3o", body),
    )


async def send_booking_notification(booking: dict):
    """Notifica\u00e7\u00e3o interna para a Vanda Vale."""
    if not NOTIFY_EMAIL:
        return {"sent": False, "error": "notify_email_missing"}
    tipo = TYPE_LABELS.get(booking["type"], booking["type"])
    body = f"""
<p style="color: #333333; font-size: 15px; line-height: 1.7;">Nova marca&ccedil;&atilde;o recebida atrav&eacute;s do website:</p>
<table cellpadding="8" cellspacing="0" style="background-color: #F5F5F5; border-radius: 6px; width: 100%; font-size: 14px; color: {BRAND_BLACK}; margin: 12px 0;">
  <tr><td style="width:130px;"><strong>Nome:</strong></td><td>{booking['name']}</td></tr>
  <tr><td><strong>Email:</strong></td><td>{booking['email']}</td></tr>
  <tr><td><strong>Telefone:</strong></td><td>{booking.get('phone', '-')}</td></tr>
  <tr><td><strong>Tipo:</strong></td><td>{tipo}</td></tr>
  <tr><td><strong>Data:</strong></td><td>{booking['date']}</td></tr>
  <tr><td><strong>Hora:</strong></td><td>{booking['time']}</td></tr>
  <tr><td><strong>Assunto:</strong></td><td>{booking['subject']}</td></tr>
  <tr><td><strong>Mensagem:</strong></td><td>{booking.get('message') or '-'}</td></tr>
</table>
"""
    return await _send(
        NOTIFY_EMAIL,
        f"Nova Marca\u00e7\u00e3o: {booking['name']} \u2013 {booking['date']} {booking['time']}",
        _wrap("Nova Marca\u00e7\u00e3o de Consulta", body),
    )


async def send_contact_notification(contact: dict):
    """Notifica\u00e7\u00e3o de novo contacto recebido via formul\u00e1rio."""
    if not NOTIFY_EMAIL:
        return {"sent": False, "error": "notify_email_missing"}
    body = f"""
<p style="color: #333333; font-size: 15px; line-height: 1.7;">Nova mensagem recebida atrav&eacute;s do formul&aacute;rio de contacto:</p>
<table cellpadding="8" cellspacing="0" style="background-color: #F5F5F5; border-radius: 6px; width: 100%; font-size: 14px; color: {BRAND_BLACK}; margin: 12px 0;">
  <tr><td style="width:130px;"><strong>Nome:</strong></td><td>{contact['name']}</td></tr>
  <tr><td><strong>Email:</strong></td><td>{contact['email']}</td></tr>
  <tr><td><strong>Telefone:</strong></td><td>{contact.get('phone', '-')}</td></tr>
  <tr><td><strong>Assunto:</strong></td><td>{contact.get('subject', '-')}</td></tr>
  <tr><td><strong>Mensagem:</strong></td><td>{contact['message']}</td></tr>
</table>
"""
    return await _send(
        NOTIFY_EMAIL,
        f"Novo Contacto do Website: {contact['name']}",
        _wrap("Nova Mensagem de Contacto", body),
    )
