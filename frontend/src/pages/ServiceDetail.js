import { useParams, Link, Navigate } from "react-router-dom";
import { CheckCircle2, FileText, Phone, MessageCircle, CalendarCheck } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Breadcrumbs, breadcrumbSchema } from "@/components/Breadcrumbs";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { getServiceBySlug } from "@/data/services";
import { SITE } from "@/data/site";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) return <Navigate to="/servicos" replace />;

  const crumbs = [{ label: "Serviços", to: "/servicos" }, { label: service.title }];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <SEO title={service.seoTitle} description={service.seoDescription} schema={faqSchema} />
      <section className="pt-28 sm:pt-36 pb-16 bg-white">
        <div className="mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={crumbs} />
          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8B1E2D]">Serviço de Solicitadoria</p>
                <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#111111]">{service.title}</h1>
              </Reveal>

              <Reveal delay={0.1} className="mt-8 space-y-5">
                {service.overview.map((p, i) => (
                  <p key={i} className="text-base leading-relaxed text-[#333333]">{p}</p>
                ))}
              </Reveal>

              <Reveal className="mt-12">
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#111111]">Quando é necessário?</h2>
                <ul className="mt-5 space-y-3" data-testid="service-when-needed">
                  {service.whenNeeded.map((item, i) => (
                    <li key={i} className="flex gap-3 text-sm sm:text-[15px] text-[#333333] leading-relaxed">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#8B1E2D] mt-0.5" strokeWidth={1.75} />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal className="mt-12">
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#111111]">Documentação necessária</h2>
                <div className="mt-5 rounded-2xl border border-border bg-[#F5F5F5] p-7" data-testid="service-documents">
                  <ul className="space-y-3">
                    {service.documents.map((doc, i) => (
                      <li key={i} className="flex gap-3 text-sm sm:text-[15px] text-[#333333] leading-relaxed">
                        <FileText className="h-5 w-5 shrink-0 text-[#8B1E2D] mt-0.5" strokeWidth={1.75} />
                        {doc}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-xs text-muted-foreground">
                    A lista pode variar consoante o caso concreto. Na primeira consulta confirmamos exatamente o que precisa.
                  </p>
                </div>
              </Reveal>

              <Reveal className="mt-12">
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#111111]">Como funciona o processo</h2>
                <div className="mt-6 space-y-5" data-testid="service-process">
                  {service.process.map((step, i) => (
                    <div key={i} className="flex gap-5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#8B1E2D] font-serif text-sm font-semibold text-white">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="text-base font-semibold text-[#111111]">{step.title}</h3>
                        <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{step.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal className="mt-12">
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#111111]">Perguntas frequentes</h2>
                <Accordion type="single" collapsible className="mt-4" data-testid="service-detail-faq">
                  {service.faqs.map((f, i) => (
                    <AccordionItem key={i} value={`faq-${i}`}>
                      <AccordionTrigger className="text-left text-sm sm:text-base font-medium hover:text-[#8B1E2D]">{f.q}</AccordionTrigger>
                      <AccordionContent className="text-sm text-muted-foreground leading-relaxed">{f.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </Reveal>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28 space-y-4">
                <div className="rounded-2xl border border-border bg-white p-7 shadow-[0_10px_30px_rgba(17,17,17,0.06)]" data-testid="service-sidebar-cta">
                  <h3 className="font-serif text-lg font-semibold text-[#111111]">Precisa deste serviço?</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    Marque uma consulta ou fale diretamente connosco. Orçamento transparente e sem compromisso.
                  </p>
                  <div className="mt-5 space-y-2.5">
                    <Button asChild className="w-full rounded-xl bg-[#8B1E2D] text-white hover:bg-[#7A1A27]">
                      <Link to="/marcar-consulta" data-testid="service-sidebar-book-button">
                        <CalendarCheck className="h-4 w-4 mr-2" strokeWidth={1.75} /> Marcar Consulta
                      </Link>
                    </Button>
                    <Button asChild variant="outline" className="w-full rounded-xl border-[#8B1E2D] text-[#8B1E2D] hover:bg-[rgba(139,30,45,0.06)] hover:text-[#8B1E2D]">
                      <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" data-testid="service-sidebar-whatsapp-button">
                        <MessageCircle className="h-4 w-4 mr-2" strokeWidth={1.75} /> WhatsApp
                      </a>
                    </Button>
                    <Button asChild variant="outline" className="w-full rounded-xl">
                      <a href={`tel:+351${SITE.phone}`} data-testid="service-sidebar-call-button">
                        <Phone className="h-4 w-4 mr-2" strokeWidth={1.75} /> {SITE.phoneDisplay}
                      </a>
                    </Button>
                  </div>
                  <p className="mt-4 text-[11px] text-muted-foreground text-center">
                    {SITE.scheduleDays}, {SITE.schedule}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#111111] p-7 text-white">
                  <p className="font-serif text-base font-semibold">Vanda Vale</p>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-white/60 mt-0.5">Solicitadora · Cédula n.º 10333</p>
                  <p className="mt-4 text-xs text-white/70 leading-relaxed">
                    Atendimento presencial em Leiria e online para todo o país, em Português, Inglês e Espanhol.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-20">
        <div className="mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div
              data-testid="service-detail-final-cta"
              className="rounded-3xl bg-[#8B1E2D] px-8 py-12 sm:px-14 text-center"
            >
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                Esclareça as suas dúvidas sobre {service.title.toLowerCase()} sem compromisso.
              </h2>
              <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
                <Button asChild size="lg" className="rounded-xl bg-white text-[#8B1E2D] hover:bg-[#F5F5F5] font-semibold">
                  <Link to="/marcar-consulta">Marcar Consulta</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-xl border-white/60 bg-transparent text-white hover:bg-white/10 hover:text-white">
                  <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer">Falar no WhatsApp</a>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
