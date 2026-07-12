import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <>
      <SEO title="Página não encontrada | Vanda Vale Solicitadora" description="A página que procura não existe." />
      <section className="pt-40 pb-32 bg-white min-h-[70vh] flex items-center">
        <div className="mx-auto max-w-xl px-4 text-center">
          <p className="font-serif text-8xl font-semibold text-[rgba(139,30,45,0.15)]">404</p>
          <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-[#111111]">Página não encontrada</h1>
          <p className="mt-4 text-base text-muted-foreground">
            A página que procura não existe ou foi movida. Explore os nossos serviços ou volte ao início.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <Button asChild className="rounded-xl bg-[#8B1E2D] text-white hover:bg-[#7A1A27]">
              <Link to="/" data-testid="notfound-home-button">Voltar ao início</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-xl">
              <Link to="/servicos">Ver serviços</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
