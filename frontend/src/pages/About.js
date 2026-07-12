import { Link } from "react-router-dom";
import { GraduationCap, BadgeCheck, CalendarDays, Languages, MapPin, Globe, ShieldCheck, Zap, Eye, Scale, Lock, HeartHandshake } from "lucide-react";
import { SEO } from "@/components/SEO";
import { CTASection } from "@/components/CTASection";
import { Breadcrumbs, breadcrumbSchema } from "@/components/Breadcrumbs";
import { Reveal, RevealStagger, RevealItem } from "@/components/Reveal";
import { Button } from "@/components/ui/button";

const CREDENTIALS = [
  { icon: GraduationCap, title: "Formação", text: "Licenciada em Solicitadoria pelo Instituto Politécnico de Leiria." },
  { icon: BadgeCheck, title: "Cédula Profissional", text: "Inscrita na OSAE com a Cédula Profissional n.º 10333." },
  { icon: CalendarDays, title: "Experiência", text: "5 anos de experiência em solicitadoria, com centenas de processos concluídos." },
  { icon: Languages, title: "Idiomas", text: "Atendimento em Português, Inglês e Espanhol." },
  { icon: MapPin, title: "Presencial", text: "Escritório em Leiria, com atendimento próximo e horário alargado." },
  { icon: Globe, title: "Online", text: "Atendimento à distância para todo o país e portugueses no estrangeiro." },
];

const VALUES = [
  { icon: HeartHandshake, title: "Atendimento personalizado" },
  { icon: Zap, title: "Rapidez" },
  { icon: Eye, title: "Transparência" },
  { icon: Scale, title: "Ética" },
  { icon: Lock, title: "Confidencialidade" },
  { icon: ShieldCheck, title: "Acompanhamento permanente" },
];

export default function About() {
  const crumbs = [{ label: "Sobre" }];
  return (
    <>
      <SEO
        title="Sobre Vanda Vale – Solicitadora em Leiria | Cédula n.º 10333"
        description="Conheça Vanda Vale, Solicitadora licenciada pelo Instituto Politécnico de Leiria, com 5 anos de experiência. Atendimento em Leiria e online, em Português, Inglês e Espanhol."
        schema={breadcrumbSchema(crumbs)}
      />
      <section className="pt-28 sm:pt-36 pb-16 bg-white">
        <div className="mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={crumbs} />
          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8B1E2D]">Sobre</p>
                <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#111111]">Vanda Vale</h1>
                <p className="mt-2 text-sm uppercase tracking-[0.18em] text-muted-foreground">Solicitadora · Cédula n.º 10333</p>
                <div className="mt-8 space-y-5 text-base leading-relaxed text-[#333333] max-w-2xl">
                  <p>
                    Sou licenciada em Solicitadoria pelo Instituto Politécnico de Leiria e exerço a profissão há 5 anos, inscrita na Ordem dos Solicitadores e dos Agentes de Execução com a cédula profissional n.º 10333.
                  </p>
                  <p>
                    Acompanho particulares e empresas em processos de compra e venda de imóveis, heranças e partilhas, constituição de empresas, procurações, contratos e todo o tipo de registos — prediais, comerciais e automóveis. O meu trabalho orienta-se por um princípio simples: tratar cada processo como se fosse meu, com rigor técnico e comunicação transparente.
                  </p>
                  <p>
                    Atendo presencialmente no escritório em Leiria e online para todo o país — incluindo portugueses residentes no estrangeiro — em Português, Inglês e Espanhol. Do primeiro contacto à conclusão, garanto acompanhamento permanente: saberá sempre em que fase está o seu processo, quanto custa e o que falta fazer.
                  </p>
                </div>
                <div className="mt-9 flex flex-col sm:flex-row gap-3">
                  <Button asChild size="lg" className="rounded-xl bg-[#8B1E2D] text-white hover:bg-[#7A1A27]">
                    <Link to="/marcar-consulta" data-testid="about-book-button">Marcar Consulta</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="rounded-xl border-[#8B1E2D] text-[#8B1E2D] hover:bg-[rgba(139,30,45,0.06)] hover:text-[#8B1E2D]">
                    <Link to="/servicos">Conhecer os serviços</Link>
                  </Button>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={0.15}>
                <div className="relative mx-auto max-w-sm">
                  <div className="absolute -inset-3 rounded-3xl bg-[rgba(139,30,45,0.06)]" aria-hidden="true" />
                  <img
                    src="/images/vanda-vale.jpg"
                    alt="Vanda Vale, Solicitadora"
                    className="relative w-full rounded-2xl border border-border shadow-[0_10px_30px_rgba(17,17,17,0.10)]"
                    loading="lazy"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#F5F5F5]">
        <div className="mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#111111]">Credenciais e atendimento</h2>
          </Reveal>
          <RevealStagger className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="credentials-grid">
            {CREDENTIALS.map(({ icon: Icon, title, text }) => (
              <RevealItem key={title}>
                <div className="h-full rounded-2xl border border-border bg-white p-7">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-[#F5F5F5]">
                    <Icon className="h-[18px] w-[18px] text-[#8B1E2D]" strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-[#111111]">{title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{text}</p>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#111111]">Os valores que orientam o meu trabalho</h2>
          </Reveal>
          <RevealStagger className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {VALUES.map(({ icon: Icon, title }) => (
              <RevealItem key={title}>
                <div className="flex h-full flex-col items-center gap-3 rounded-2xl border border-border bg-white p-6 text-center">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[rgba(139,30,45,0.08)]">
                    <Icon className="h-5 w-5 text-[#8B1E2D]" strokeWidth={1.5} />
                  </span>
                  <p className="text-sm font-medium text-[#111111] leading-snug">{title}</p>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <CTASection title="Fale diretamente com a Vanda Vale." text="Esclareça as suas dúvidas sem compromisso — por telefone, WhatsApp ou marcação de consulta." />
    </>
  );
}
