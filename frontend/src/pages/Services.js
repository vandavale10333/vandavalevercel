import { Link } from "react-router-dom";
import {
  Home as HomeIcon, Landmark, Scroll, Users, FolderOpen, FileText, PenLine, BadgeCheck, Building2,
  FileSignature, BookOpen, Car, Banknote, Gavel, Plane, ArrowRight,
} from "lucide-react";
import { SEO } from "@/components/SEO";
import { CTASection } from "@/components/CTASection";
import { Breadcrumbs, breadcrumbSchema } from "@/components/Breadcrumbs";
import { Reveal, RevealStagger, RevealItem } from "@/components/Reveal";
import { SERVICES } from "@/data/services";

const ICONS = { Home: HomeIcon, Landmark, Scroll, Users, FolderOpen, FileText, PenLine, BadgeCheck, Building2, FileSignature, BookOpen, Car, Banknote, Gavel, Plane };

export default function Services() {
  const crumbs = [{ label: "Serviços" }];
  return (
    <>
      <SEO
        title="Serviços de Solicitadoria em Leiria | Vanda Vale Solicitadora"
        description="15 serviços de solicitadoria em Leiria: imóveis, heranças, partilhas, inventários, procurações, empresas, registos e cobrança de dívidas. Orçamento transparente."
        schema={breadcrumbSchema(crumbs)}
      />
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-24 bg-white">
        <div className="mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={crumbs} />
          <Reveal className="mt-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8B1E2D]">Serviços</p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#111111]">Serviços de Solicitadoria</h1>
            <p className="mt-5 max-w-2xl text-base text-muted-foreground leading-relaxed">
              Apoio jurídico completo para particulares e empresas. Escolha a área em que precisa de ajuda — em cada página encontrará a explicação do serviço, os documentos necessários e como funciona o processo.
            </p>
          </Reveal>
          <RevealStagger className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="all-services-grid">
            {SERVICES.map((s) => {
              const Icon = ICONS[s.icon] || FileText;
              return (
                <RevealItem key={s.slug}>
                  <Link
                    to={`/servicos/${s.slug}`}
                    data-testid="service-card"
                    className="group flex h-full flex-col rounded-2xl border border-border bg-white p-7 shadow-[0_1px_2px_rgba(17,17,17,0.06)] hover:shadow-[0_10px_30px_rgba(17,17,17,0.10)] hover:border-[rgba(139,30,45,0.35)] transition-[box-shadow,border-color] duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[rgba(139,30,45,0.18)]"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5F5F5] border border-border group-hover:bg-[rgba(139,30,45,0.08)] transition-colors duration-300">
                      <Icon className="h-5 w-5 text-[#8B1E2D]" strokeWidth={1.75} />
                    </span>
                    <h2 className="mt-5 font-serif text-lg font-semibold tracking-tight text-[#111111]">{s.title}</h2>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">{s.short}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#8B1E2D]">
                      Ver detalhes
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.75} />
                    </span>
                  </Link>
                </RevealItem>
              );
            })}
          </RevealStagger>
        </div>
      </section>
      <CTASection title="Não encontra o que procura?" text="Fale connosco — mesmo que a sua situação não esteja listada, indicamos-lhe o caminho certo, sem compromisso." />
    </>
  );
}
