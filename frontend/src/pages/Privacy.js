import { SEO } from "@/components/SEO";
import { Breadcrumbs, breadcrumbSchema } from "@/components/Breadcrumbs";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/data/site";

const Section = ({ title, children }) => (
  <div className="mt-10">
    <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#111111]">{title}</h2>
    <div className="mt-4 space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#333333]">{children}</div>
  </div>
);

export default function Privacy() {
  const crumbs = [{ label: "Política de Privacidade" }];
  return (
    <>
      <SEO
        title="Política de Privacidade e Cookies | Vanda Vale Solicitadora"
        description="Política de privacidade e de cookies do website de Vanda Vale, Solicitadora em Leiria, em conformidade com o RGPD."
        schema={breadcrumbSchema(crumbs)}
      />
      <section className="pt-28 sm:pt-36 pb-20 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={crumbs} />
          <Reveal className="mt-10">
            <h1 className="font-serif text-4xl font-semibold tracking-tight text-[#111111]">Política de Privacidade</h1>
            <p className="mt-4 text-sm text-muted-foreground">Última atualização: janeiro de 2025</p>

            <Section title="1. Responsável pelo tratamento">
              <p>
                A responsável pelo tratamento dos dados pessoais recolhidos neste website é Vanda Vale, Solicitadora inscrita na Ordem dos Solicitadores e dos Agentes de Execução com a cédula profissional n.º 10333, com escritório em {SITE.address}, {SITE.postalCode}. Pode contactá-la através do email {SITE.email} ou do telefone {SITE.phoneDisplay}.
              </p>
            </Section>

            <Section title="2. Dados recolhidos e finalidades">
              <p>Os dados pessoais são recolhidos exclusivamente através dos formulários do website e destinam-se às seguintes finalidades:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Marcação de consultas</strong>: nome, email, telefone, tipo de consulta, data, hora e assunto — para gestão e confirmação da marcação.</li>
                <li><strong>Formulário de contacto</strong>: nome, email, telefone e mensagem — para resposta ao pedido apresentado.</li>
                <li><strong>Guias gratuitos</strong>: nome, email e telefone — para envio do guia e eventuais contactos informativos.</li>
                <li><strong>Newsletter</strong>: email — para envio de artigos e informação jurídica.</li>
                <li><strong>Assistente virtual</strong>: mensagens introduzidas no chat — para prestação de informação automática.</li>
              </ul>
            </Section>

            <Section title="3. Fundamento e conservação">
              <p>
                O tratamento assenta no consentimento do titular (art. 6.º, n.º 1, al. a) do RGPD) e nas diligências pré-contratuais a pedido do titular (al. b)). Os dados são conservados apenas pelo período necessário às finalidades indicadas ou até à retirada do consentimento, sem prejuízo de prazos legais de conservação aplicáveis à atividade de solicitadoria.
              </p>
            </Section>

            <Section title="4. Direitos dos titulares">
              <p>
                Nos termos do RGPD, pode a todo o tempo exercer os direitos de acesso, retificação, apagamento, limitação, portabilidade e oposição, bem como retirar o consentimento, contactando {SITE.email}. Tem ainda o direito de apresentar reclamação à Comissão Nacional de Proteção de Dados (CNPD).
              </p>
            </Section>

            <Section title="5. Partilha de dados">
              <p>
                Os dados não são vendidos nem partilhados com terceiros para fins de marketing. Podem ser utilizados prestadores de serviços técnicos (alojamento, envio de emails) que atuam como subcontratantes, vinculados a obrigações de confidencialidade e proteção de dados. Todos os dados estão adicionalmente protegidos pelo sigilo profissional da solicitadoria.
              </p>
            </Section>

            <div id="cookies">
              <Section title="6. Política de Cookies">
                <p>Este website utiliza as seguintes categorias de cookies:</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>Essenciais</strong>: necessários ao funcionamento do website (ex.: registo da preferência de cookies). Não requerem consentimento.</li>
                  <li><strong>Analíticos</strong> (Google Analytics): medem a utilização do website. Só são ativados com o seu consentimento.</li>
                  <li><strong>Marketing</strong> (Meta Pixel): medem a eficácia de campanhas. Só são ativados com o seu consentimento.</li>
                </ul>
                <p>
                  Pode gerir as suas preferências a qualquer momento através do banner de cookies ou limpando os dados do navegador. A recusa de cookies não essenciais não afeta a utilização do website.
                </p>
              </Section>
            </div>

            <Section title="7. Segurança">
              <p>
                São aplicadas medidas técnicas e organizativas adequadas para proteger os dados pessoais contra acessos não autorizados, perda ou destruição, incluindo comunicações encriptadas (HTTPS) e acesso restrito à informação.
              </p>
            </Section>
          </Reveal>
        </div>
      </section>
    </>
  );
}
