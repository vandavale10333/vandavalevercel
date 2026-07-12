import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SITE } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export const CTASection = ({
  title = "Marque já a sua consulta.",
  text = "Esclareça as suas dúvidas sem compromisso. Atendimento presencial em Leiria e online para todo o país.",
}) => (
  <section className="py-16 sm:py-20">
    <div className="mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8">
      <Reveal>
        <div
          data-testid="final-cta-section"
          className="rounded-3xl bg-[#8B1E2D] px-8 py-14 sm:px-14 text-center sm:text-left sm:flex sm:items-center sm:justify-between gap-8"
        >
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white tracking-tight">{title}</h2>
            <p className="mt-3 text-white/85 text-sm sm:text-base max-w-xl leading-relaxed">{text}</p>
          </div>
          <div className="mt-8 sm:mt-0 flex flex-col sm:flex-row gap-3 shrink-0">
            <Button asChild size="lg" className="rounded-xl bg-white text-[#8B1E2D] hover:bg-[#F5F5F5] active:scale-[0.98] font-semibold">
              <Link to="/marcar-consulta" data-testid="cta-book-consultation-button">Marcar Consulta</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-xl border-white/60 bg-transparent text-white hover:bg-white/10 hover:text-white active:scale-[0.98]"
            >
              <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" data-testid="cta-whatsapp-button">
                Falar no WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
