import { SEO } from "@/components/SEO";
import { CTASection } from "@/components/CTASection";
import { Breadcrumbs, breadcrumbSchema } from "@/components/Breadcrumbs";
import { Reveal } from "@/components/Reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQ_ITEMS } from "@/data/faq";

export default function FAQ() {
  const crumbs = [{ label: "FAQ" }];
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <SEO
        title="Perguntas Frequentes | Vanda Vale Solicitadora em Leiria"
        description="Respostas às perguntas mais frequentes sobre serviços de solicitadoria: custos, prazos, heranças, escrituras, atendimento online e muito mais."
        schema={faqSchema}
      />
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-24 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={crumbs} />
          <Reveal className="mt-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8B1E2D]">FAQ</p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#111111]">Perguntas Frequentes</h1>
            <p className="mt-5 text-base text-muted-foreground leading-relaxed">
              Encontre respostas rápidas às dúvidas mais comuns. Se a sua pergunta não estiver aqui, contacte-nos — respondemos com todo o gosto.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-10">
            <Accordion type="single" collapsible data-testid="faq-accordion">
              {FAQ_ITEMS.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`} data-testid="faq-item">
                  <AccordionTrigger className="text-left text-sm sm:text-base font-medium hover:text-[#8B1E2D]">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>
      <CTASection title="Ainda tem dúvidas?" text="Esclareça a sua situação concreta numa consulta sem compromisso — presencial, online ou telefónica." />
    </>
  );
}
