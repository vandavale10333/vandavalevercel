"""Gera\u00e7\u00e3o dos 5 guias PDF originais (reportlab) - Vanda Vale | Solicitadora."""
import os
from pathlib import Path
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import cm
from reportlab.lib.colors import HexColor
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable

def _resolve_guides_dir() -> Path:
    """Diret\u00f3rio para os PDFs: configur\u00e1vel por env; em serverless (filesystem
    read-only, ex. Vercel) recorre automaticamente a /tmp."""
    env_dir = os.environ.get("GUIDES_DIR")
    if env_dir:
        return Path(env_dir)
    default = Path(__file__).parent / "static" / "guides"
    try:
        default.mkdir(parents=True, exist_ok=True)
        probe = default / ".write_probe"
        probe.write_text("ok")
        probe.unlink()
        return default
    except OSError:
        return Path("/tmp/vv_guides")


GUIDES_DIR = _resolve_guides_dir()

WINE = HexColor("#8B1E2D")
BLACK = HexColor("#111111")
GRAY = HexColor("#555555")

title_style = ParagraphStyle("Title", fontName="Helvetica-Bold", fontSize=22, textColor=WINE, spaceAfter=6, leading=27)
subtitle_style = ParagraphStyle("Subtitle", fontName="Helvetica", fontSize=11, textColor=GRAY, spaceAfter=18, leading=15)
h2_style = ParagraphStyle("H2", fontName="Helvetica-Bold", fontSize=14, textColor=BLACK, spaceBefore=14, spaceAfter=6, leading=18)
body_style = ParagraphStyle("Body", fontName="Helvetica", fontSize=10.5, textColor=BLACK, spaceAfter=8, leading=15)
bullet_style = ParagraphStyle("Bullet", parent=body_style, leftIndent=14, bulletIndent=4, spaceAfter=4)
footer_style = ParagraphStyle("Footer", fontName="Helvetica-Oblique", fontSize=8.5, textColor=GRAY, leading=12)

DISCLAIMER = (
    "Este guia tem car\u00e1cter meramente informativo e n\u00e3o dispensa a consulta de um profissional habilitado. "
    "Cada situa\u00e7\u00e3o concreta deve ser analisada individualmente. "
    "Vanda Vale | Solicitadora \u00b7 C\u00e9dula Profissional n.\u00ba 10333 \u00b7 939 088 952 \u00b7 Vandavale10333@osae.pt \u00b7 "
    "Rua Doutor Agostinho Tinoco, Lote 7, 1.\u00ba Esq., 2400-084 Leiria"
)

GUIDES = {
    "guia-compra-venda-imoveis": {
        "title": "Guia da Compra e Venda de Im\u00f3veis",
        "subtitle": "Tudo o que precisa de saber antes de comprar ou vender casa em Portugal",
        "sections": [
            ("1. Antes de avan\u00e7ar: verifica\u00e7\u00f5es essenciais", [
                ("p", "Antes de assinar qualquer documento, \u00e9 fundamental confirmar a situa\u00e7\u00e3o jur\u00eddica do im\u00f3vel. A an\u00e1lise da caderneta predial e da certid\u00e3o permanente do registo predial permite verificar quem \u00e9 o propriet\u00e1rio, se existem hipotecas, penhoras ou outros \u00f3nus, e se a descri\u00e7\u00e3o do im\u00f3vel corresponde \u00e0 realidade."),
                ("ul", ["Certid\u00e3o permanente do registo predial atualizada", "Caderneta predial urbana (Portal das Finan\u00e7as)", "Licen\u00e7a de utiliza\u00e7\u00e3o (para im\u00f3veis p\u00f3s-1951)", "Certificado energ\u00e9tico v\u00e1lido", "Ficha t\u00e9cnica de habita\u00e7\u00e3o (im\u00f3veis p\u00f3s-2004)"]),
            ]),
            ("2. O contrato-promessa de compra e venda (CPCV)", [
                ("p", "O CPCV protege ambas as partes at\u00e9 \u00e0 escritura. Deve identificar rigorosamente as partes e o im\u00f3vel, fixar o pre\u00e7o e a forma de pagamento, o valor do sinal, o prazo para a escritura e as consequ\u00eancias do incumprimento. Em regra, se o comprador desistir perde o sinal; se o vendedor desistir devolve o sinal em dobro."),
            ]),
            ("3. Impostos a considerar", [
                ("ul", ["IMT \u2013 Imposto Municipal sobre as Transmiss\u00f5es On\u00e9rosas de Im\u00f3veis, pago antes da escritura", "Imposto do Selo \u2013 0,8% sobre o valor da aquisi\u00e7\u00e3o", "Imposto do Selo sobre o cr\u00e9dito, se houver financiamento banc\u00e1rio", "IMI \u2013 imposto anual a cargo do propriet\u00e1rio"]),
                ("p", "A habita\u00e7\u00e3o pr\u00f3pria e permanente beneficia de isen\u00e7\u00f5es e redu\u00e7\u00f5es de IMT em determinados escal\u00f5es de valor. O c\u00e1lculo deve ser feito caso a caso."),
            ]),
            ("4. A escritura ou documento particular autenticado", [
                ("p", "A transmiss\u00e3o da propriedade formaliza-se por escritura p\u00fablica ou documento particular autenticado (DPA). O solicitador pode autenticar o DPA, tratar do pagamento dos impostos e promover de imediato o registo predial a favor do comprador, garantindo seguran\u00e7a jur\u00eddica total na transa\u00e7\u00e3o."),
            ]),
            ("5. Depois da compra", [
                ("ul", ["Registo da aquisi\u00e7\u00e3o na Conservat\u00f3ria do Registo Predial", "Atualiza\u00e7\u00e3o da titularidade nas Finan\u00e7as", "Altera\u00e7\u00e3o de morada fiscal, se aplic\u00e1vel", "Transfer\u00eancia de contratos de \u00e1gua, luz e g\u00e1s"]),
            ]),
        ],
    },
    "guia-herancas": {
        "title": "Guia das Heran\u00e7as",
        "subtitle": "O processo sucess\u00f3rio em Portugal explicado passo a passo",
        "sections": [
            ("1. O que acontece quando algu\u00e9m falece", [
                ("p", "Com o falecimento abre-se a sucess\u00e3o. Os herdeiros legais (c\u00f4njuge, descendentes, ascendentes e, na sua falta, outros parentes) s\u00e3o chamados \u00e0 heran\u00e7a segundo a ordem definida no C\u00f3digo Civil, sem preju\u00edzo do que resultar de testamento v\u00e1lido."),
            ]),
            ("2. Habilita\u00e7\u00e3o de herdeiros", [
                ("p", "A habilita\u00e7\u00e3o de herdeiros \u00e9 o ato que identifica oficialmente quem s\u00e3o os herdeiros do falecido. \u00c9 indispens\u00e1vel para movimentar contas banc\u00e1rias, vender bens da heran\u00e7a ou registar im\u00f3veis em nome dos herdeiros."),
                ("ul", ["Assento de \u00f3bito", "Documentos de identifica\u00e7\u00e3o do falecido e dos herdeiros", "Testamento ou escritura de doa\u00e7\u00e3o, se existirem", "Assentos de nascimento/casamento comprovativos do parentesco"]),
            ]),
            ("3. Participa\u00e7\u00e3o \u00e0s Finan\u00e7as (Imposto do Selo)", [
                ("p", "Os herdeiros devem participar o \u00f3bito e relacionar os bens \u00e0s Finan\u00e7as at\u00e9 ao final do 3.\u00ba m\u00eas seguinte ao falecimento. C\u00f4njuge, descendentes e ascendentes est\u00e3o isentos de Imposto do Selo; os restantes herdeiros pagam 10% sobre o valor dos bens."),
            ]),
            ("4. Partilha da heran\u00e7a", [
                ("p", "A partilha pode ser feita por acordo entre todos os herdeiros (extrajudicial) ou, n\u00e3o havendo acordo, atrav\u00e9s de processo de invent\u00e1rio. Na partilha definem-se os bens que cabem a cada herdeiro e eventuais tornas a pagar entre eles."),
            ]),
            ("5. Registos finais", [
                ("ul", ["Registo dos im\u00f3veis a favor dos herdeiros na Conservat\u00f3ria", "Registo de ve\u00edculos", "Atualiza\u00e7\u00e3o da titularidade nas Finan\u00e7as", "Transfer\u00eancia de contas e valores mobili\u00e1rios"]),
            ]),
        ],
    },
    "guia-constituicao-empresas": {
        "title": "Guia da Constitui\u00e7\u00e3o de Empresas",
        "subtitle": "Como criar uma sociedade em Portugal com seguran\u00e7a jur\u00eddica",
        "sections": [
            ("1. Escolher a forma jur\u00eddica", [
                ("p", "A forma mais comum \u00e9 a sociedade por quotas (Lda.), que limita a responsabilidade dos s\u00f3cios ao capital social. Para neg\u00f3cios individuais existe a sociedade unipessoal por quotas. A escolha deve ponderar o n\u00famero de s\u00f3cios, o risco da atividade e o regime fiscal."),
            ]),
            ("2. Passos da constitui\u00e7\u00e3o", [
                ("ul", ["Obten\u00e7\u00e3o do certificado de admissibilidade da firma (nome da empresa)", "Defini\u00e7\u00e3o do capital social e das participa\u00e7\u00f5es de cada s\u00f3cio", "Elabora\u00e7\u00e3o do pacto social (estatutos)", "Registo comercial da constitui\u00e7\u00e3o", "Declara\u00e7\u00e3o de in\u00edcio de atividade nas Finan\u00e7as", "Inscri\u00e7\u00e3o na Seguran\u00e7a Social"]),
            ]),
            ("3. Documenta\u00e7\u00e3o necess\u00e1ria", [
                ("ul", ["Documentos de identifica\u00e7\u00e3o e NIF dos s\u00f3cios", "Certificado de admissibilidade de firma", "Pacto social assinado", "Comprovativo do dep\u00f3sito do capital social, quando exigido"]),
            ]),
            ("4. Obriga\u00e7\u00f5es ap\u00f3s a constitui\u00e7\u00e3o", [
                ("ul", ["Registo do benefici\u00e1rio efetivo (RCBE)", "Contabilidade organizada com contabilista certificado", "Comunica\u00e7\u00e3o de altera\u00e7\u00f5es ao registo comercial", "Cumprimento das obriga\u00e7\u00f5es fiscais peri\u00f3dicas"]),
                ("p", "O acompanhamento por um solicitador garante que todos os atos societ\u00e1rios \u2013 constitui\u00e7\u00e3o, altera\u00e7\u00f5es ao pacto, cess\u00f5es de quotas, aumentos de capital \u2013 s\u00e3o realizados e registados corretamente."),
            ]),
        ],
    },
    "checklist-escrituras": {
        "title": "Checklist para Escrituras",
        "subtitle": "Lista de verifica\u00e7\u00e3o completa para preparar a sua escritura sem surpresas",
        "sections": [
            ("Documentos do im\u00f3vel", [
                ("ul", ["Certid\u00e3o permanente do registo predial (validade 6 meses)", "Caderneta predial urbana ou r\u00fastica atualizada", "Licen\u00e7a de utiliza\u00e7\u00e3o ou comprovativo de isen\u00e7\u00e3o", "Certificado energ\u00e9tico v\u00e1lido", "Ficha t\u00e9cnica de habita\u00e7\u00e3o (constru\u00e7\u00e3o posterior a 2004)", "Dist rate/certid\u00e3o de encargo, se existir hipoteca a cancelar"]),
            ]),
            ("Documentos das partes", [
                ("ul", ["Cart\u00e3o de cidad\u00e3o ou passaporte v\u00e1lidos", "N\u00famero de identifica\u00e7\u00e3o fiscal (NIF)", "Certid\u00e3o de teor do registo civil, quando necess\u00e1ria", "Procura\u00e7\u00e3o com poderes especiais, se houver representa\u00e7\u00e3o"]),
            ]),
            ("Impostos e pagamentos", [
                ("ul", ["Guia de pagamento do IMT liquidada", "Guia do Imposto do Selo (0,8%) liquidada", "Comprovativo dos meios de pagamento do pre\u00e7o", "Distrate da hipoteca anterior, se aplic\u00e1vel"]),
            ]),
            ("No dia da escritura", [
                ("ul", ["Confirmar identidade e estado civil de todos os intervenientes", "Verificar valores, formas de pagamento e cl\u00e1usulas especiais", "Ler atentamente o documento antes de assinar", "Garantir o registo imediato da aquisi\u00e7\u00e3o"]),
                ("p", "Com o acompanhamento de um solicitador, todos estes pontos s\u00e3o verificados previamente, evitando adiamentos e custos desnecess\u00e1rios."),
            ]),
        ],
    },
    "checklist-partilhas": {
        "title": "Checklist para Partilhas",
        "subtitle": "Preparar a partilha de heran\u00e7a ou de bens do casal de forma organizada",
        "sections": [
            ("Documenta\u00e7\u00e3o de base", [
                ("ul", ["Habilita\u00e7\u00e3o de herdeiros (em caso de heran\u00e7a)", "Certid\u00e3o de \u00f3bito e testamento, se existir", "Participa\u00e7\u00e3o de Imposto do Selo apresentada nas Finan\u00e7as", "Documentos de identifica\u00e7\u00e3o de todos os interessados", "Certid\u00e3o de casamento/div\u00f3rcio (partilha de bens do casal)"]),
            ]),
            ("Levantamento dos bens", [
                ("ul", ["Certid\u00f5es prediais e cadernetas de todos os im\u00f3veis", "Documentos \u00fanicos dos ve\u00edculos", "Extratos banc\u00e1rios e valores mobili\u00e1rios", "Participa\u00e7\u00f5es sociais em empresas", "D\u00edvidas da heran\u00e7a ou do casal a considerar"]),
            ]),
            ("Decis\u00f5es a tomar", [
                ("ul", ["Valor atribu\u00eddo a cada bem (acordo entre as partes)", "Composi\u00e7\u00e3o dos quinh\u00f5es de cada interessado", "Tornas a pagar entre herdeiros ou ex-c\u00f4njuges", "Necessidade de invent\u00e1rio judicial, na falta de acordo"]),
            ]),
            ("Formaliza\u00e7\u00e3o e registos", [
                ("ul", ["Escritura de partilha ou documento particular autenticado", "Liquida\u00e7\u00e3o do IMT sobre tornas, quando devido", "Registo dos im\u00f3veis a favor de cada adjudicat\u00e1rio", "Atualiza\u00e7\u00e3o de ve\u00edculos, contas e participa\u00e7\u00f5es"]),
                ("p", "Uma partilha bem preparada evita conflitos familiares e garante que cada interessado recebe exatamente aquilo a que tem direito."),
            ]),
        ],
    },
}


def generate_guide_pdf(slug: str) -> Path:
    guide = GUIDES[slug]
    GUIDES_DIR.mkdir(parents=True, exist_ok=True)
    path = GUIDES_DIR / f"{slug}.pdf"
    doc = SimpleDocTemplate(str(path), pagesize=A4, leftMargin=2 * cm, rightMargin=2 * cm, topMargin=2 * cm, bottomMargin=2 * cm, title=guide["title"], author="Vanda Vale | Solicitadora")
    story = [
        Paragraph("VANDA VALE | SOLICITADORA", ParagraphStyle("Brand", fontName="Helvetica-Bold", fontSize=9, textColor=GRAY, spaceAfter=10)),
        Paragraph(guide["title"], title_style),
        Paragraph(guide["subtitle"], subtitle_style),
        HRFlowable(width="100%", thickness=1.2, color=WINE, spaceAfter=14),
    ]
    for heading, blocks in guide["sections"]:
        story.append(Paragraph(heading, h2_style))
        for kind, content in blocks:
            if kind == "p":
                story.append(Paragraph(content, body_style))
            elif kind == "ul":
                for item in content:
                    story.append(Paragraph(item, bullet_style, bulletText="\u2022"))
                story.append(Spacer(1, 4))
    story.append(Spacer(1, 18))
    story.append(HRFlowable(width="100%", thickness=0.6, color=GRAY, spaceAfter=8))
    story.append(Paragraph(DISCLAIMER, footer_style))
    doc.build(story)
    return path


def ensure_all_guides():
    for slug in GUIDES:
        path = GUIDES_DIR / f"{slug}.pdf"
        if not path.exists():
            generate_guide_pdf(slug)
    return list(GUIDES.keys())


if __name__ == "__main__":
    generated = [str(generate_guide_pdf(s)) for s in GUIDES]
    print("\n".join(generated))
