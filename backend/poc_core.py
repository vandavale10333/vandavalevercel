"""
POC Core - Vanda Vale Solicitadora
Testa em isolamento os 2 fluxos críticos:
1. Envio de email real via Resend (confirmação de marcação)
2. Chatbot IA via Emergent LLM key (gpt-5.4)
"""
import os
import asyncio
import resend
from dotenv import load_dotenv
from emergentintegrations.llm.chat import LlmChat, UserMessage

load_dotenv()

RESEND_API_KEY = os.environ.get("RESEND_API_KEY")
SENDER_EMAIL = os.environ.get("SENDER_EMAIL", "onboarding@resend.dev")
EMERGENT_LLM_KEY = os.environ.get("EMERGENT_LLM_KEY")
TEST_RECIPIENT = "vandavale10333@gmail.com"

resend.api_key = RESEND_API_KEY


async def test_email():
    print("=" * 60)
    print("TESTE 1: Envio de email via Resend")
    print("=" * 60)
    html = """
    <table width="100%" cellpadding="0" cellspacing="0" style="font-family: Arial, sans-serif; background-color: #F5F5F5; padding: 24px;">
      <tr><td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #FFFFFF; border-radius: 8px; overflow: hidden;">
          <tr><td style="background-color: #8B1E2D; padding: 24px; text-align: center;">
            <span style="color: #FFFFFF; font-size: 22px; font-weight: bold;">Vanda Vale | Solicitadora</span>
          </td></tr>
          <tr><td style="padding: 32px;">
            <h2 style="color: #111111; margin-top: 0;">Confirmação de Marcação (TESTE POC)</h2>
            <p style="color: #333333; font-size: 15px; line-height: 1.6;">
              Exma. Sra. Maria Teste,<br/><br/>
              A sua consulta foi registada com sucesso:
            </p>
            <table cellpadding="8" style="background-color: #F5F5F5; border-radius: 6px; width: 100%; font-size: 14px; color: #111111;">
              <tr><td><strong>Tipo:</strong></td><td>Consulta Online</td></tr>
              <tr><td><strong>Data:</strong></td><td>2025-01-20</td></tr>
              <tr><td><strong>Hora:</strong></td><td>10:00</td></tr>
              <tr><td><strong>Assunto:</strong></td><td>Compra e Venda de Imóveis</td></tr>
            </table>
            <p style="color: #333333; font-size: 15px;">Entraremos em contacto para confirmar a disponibilidade.</p>
          </td></tr>
          <tr><td style="background-color: #111111; padding: 16px; text-align: center; color: #FFFFFF; font-size: 12px;">
            Rua Doutor Agostinho Tinoco, Lote 7, 1.º Esq., 2400-084 Leiria · 939 088 952
          </td></tr>
        </table>
      </td></tr>
    </table>
    """
    params = {
        "from": f"Vanda Vale Solicitadora <{SENDER_EMAIL}>",
        "to": [TEST_RECIPIENT],
        "subject": "[POC] Confirmação de Marcação - Vanda Vale Solicitadora",
        "html": html,
    }
    try:
        email = await asyncio.to_thread(resend.Emails.send, params)
        print(f"✅ Email enviado com sucesso! ID: {email.get('id')}")
        return True
    except Exception as e:
        print(f"❌ Falha no envio de email: {e}")
        return False


async def test_chatbot():
    print("=" * 60)
    print("TESTE 2: Chatbot IA (Emergent LLM key, gpt-5.4)")
    print("=" * 60)
    system_message = (
        "És o assistente virtual do escritório de Vanda Vale, Solicitadora em Leiria (Cédula 10333). "
        "Respondes em Português de Portugal, de forma clara, profissional e concisa. "
        "Prestas informação geral sobre serviços de solicitadoria (imóveis, heranças, partilhas, "
        "procurações, empresas, registos). Nunca dás aconselhamento jurídico vinculativo — "
        "recomendas sempre a marcação de uma consulta para análise do caso concreto. "
        "Contactos: 939 088 952 (telefone/WhatsApp), Vandavale10333@osae.pt."
    )
    try:
        chat = LlmChat(
            api_key=EMERGENT_LLM_KEY,
            session_id="poc-test-session",
            system_message=system_message,
        ).with_model("openai", "gpt-5.4")

        response = await chat.send_message(
            UserMessage(text="Olá, quero vender a minha casa. Que documentos preciso?")
        )
        print(f"✅ Resposta do chatbot ({len(response)} chars):")
        print(response[:500])

        # Multi-turn test
        response2 = await chat.send_message(
            UserMessage(text="E quanto tempo demora o processo?")
        )
        print(f"\n✅ Resposta multi-turn ({len(response2)} chars):")
        print(response2[:300])
        return True
    except Exception as e:
        print(f"❌ Falha no chatbot: {e}")
        return False


async def main():
    email_ok = await test_email()
    chat_ok = await test_chatbot()
    print("\n" + "=" * 60)
    print(f"RESULTADO POC: Email={'PASS' if email_ok else 'FAIL'} | Chatbot={'PASS' if chat_ok else 'FAIL'}")
    print("=" * 60)
    if email_ok and chat_ok:
        print("🎉 CORE VALIDADO — pronto para construir a aplicação")
    else:
        raise SystemExit(1)


if __name__ == "__main__":
    asyncio.run(main())
