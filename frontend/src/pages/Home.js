import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Home as HomeIcon, Scroll, Users, FolderOpen, PenLine, FileText, Building2, Car, BookOpen, Plane,
  ArrowRight, ShieldCheck, Zap, Lock, HeartHandshake, MessageSquareText, MapPin, Clock, Award, Languages,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";
import { CTASection } from "@/components/CTASection";
import { Timeline } from "@/components/Timeline";
import { Reveal, RevealStagger, RevealItem } from "@/components/Reveal";
import { FEATURED_SERVICES } from "@/data/services";
import { BLOG_POSTS } from "@/data/blog";
import { SITE } from "@/data/site";

const ICONS = { Home: HomeIcon, Scroll, Users, FolderOpen, PenLine, FileText, Building2, Car, BookOpen, Plane };

const REASONS = [
  { icon: HeartHandshake, title: "Atendimento personalizado", text: "Cada cliente é acompanhado diretamente, com soluções à medida do seu caso concreto." },
  { icon: Zap, title: "Rapidez", text: "Processos tratados com eficiência e prazos claros, sem esperas desnecessárias." },
  { icon: Lock, title: "Confidencialidade", text: "Sigilo profissional absoluto em todos os assuntos, garantido por dever deontológico." },
  { icon: ShieldCheck, title: "Ética profissional", text: "Atuação rigorosa segundo as regras da Ordem dos Solicitadores e dos Agentes de Execução." },
  { icon: MessageSquareText, title: "Comunicação clara", text: "Linguagem simples e transparência total — sabe sempre em que fase está o seu processo." },
  { icon: MapPin, title: "Presencial e online", text: "Atendimento no escritório em Leiria e à distância para todo o país e estrangeiro." },
];

export default function Home() {
  return (
    <>
      <SEO
        title="Vanda Vale | Solicitadora em Leiria – Imóveis, Heranças e Empresas"
        description="Solicitadora em Leiria com 5 anos de experiência: compra e venda de imóveis, heranças, partilhas, procurações, constituição de empresas e registos. Atendimento presencial e online em todo o país. Marque a sua consulta."
      />

      {/* HERO */}
      <section className="pt-32 sm:pt-40 pb-16 sm:pb-24 bg-white">
        <div className="mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8B1E2D]"
              >
                Solicitadora · Cédula Profissional n.º 10333 · Leiria
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
                className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#111111] leading-[1.08]"
              >
                Vanda Vale
                <span className="block mt-2 text-[#8B1E2D]">Solicitadora</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2, ease: "easeOut" }}
                className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-muted-foreground"
              >
                Rigor jurídico, confiança e acompanhamento personalizado para particulares e empresas.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.3, ease: "easeOut" }}
                className="mt-9 flex flex-col sm:flex-row gap-3"
              >
                <Button asChild size="lg" className="rounded-xl bg-[#8B1E2D] text-white hover:bg-[#7A1A27] active:scale-[0.98] px-8 text-base">
                  <Link to="/marcar-consulta" data-testid="hero-book-consultation-button">Marcar Consulta</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-xl border-[#8B1E2D] text-[#8B1E2D] hover:bg-[rgba(139,30,45,0.06)] hover:text-[#8B1E2D] active:scale-[0.98] px-8 text-base"
                >
                  <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" data-testid="hero-whatsapp-button">
                    Falar no WhatsApp
                  </a>
                </Button>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-xl"
              >
                {[
                  { icon: Award, text: "5 anos de experiência" },
                  { icon: Languages, text: "PT · EN · ES" },
                  { icon: Clock, text: "Resposta rápida" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2.5 text-sm text-[#111111]">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F5] border border-border">
                      <Icon className="h-4 w-4 text-[#8B1E2D]" strokeWidth={1.75} />
                    </span>
                    <span className="font-medium">{text}</span>
                  </div>
                ))}
              </motion.div>
            </div>
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
                className="relative mx-auto max-w-sm lg:max-w-none"
              >
                <div className="absolute -inset-3 rounded-3xl bg-[rgba(139,30,45,0.06)]" aria-hidden="true" />
                <div className="relative overflow-hidden rounded-2xl border border-border bg-white shadow-[0_10px_30px_rgba(17,17,17,0.10)]">
                  <img
                    src="/images/vanda-vale.jpg"
                    alt="Vanda Vale, Solicitadora em Leiria"
                    className="w-full h-auto object-cover"
                    fetchpriority="high"
                  />
                </div>
                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 lg:left-auto lg:right-6 lg:translate-x-0 rounded-xl bg-white border border-border px-5 py-3 shadow-[0_10px_30px_rgba(17,17,17,0.12)] whitespace-nowrap">
                  <p className="font-serif text-sm font-semibold text-[#111111]">Vanda Vale</p>
                  <p className="text-[11px] text-muted-foreground">Solicitadora · Leiria</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* COMO POSSO AJUDAR */}
      <section className="py-16 sm:py-24 bg-[#F5F5F5]">
        <div className="mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8B1E2D]">Serviços de Solicitadoria</p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111]">Como posso ajudar?</h2>
            <p className="mt-4 max-w-2xl text-sm sm:text-base text-muted-foreground leading-relaxed">
              Apoio jurídico completo nas áreas mais importantes da vida pessoal, familiar e empresarial — sempre com orçamento transparente e acompanhamento do início ao fim.
            </p>
          </Reveal>
          <RevealStagger className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="services-index-grid">
            {FEATURED_SERVICES.map((s) => {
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
                    <h3 className="mt-5 font-serif text-lg font-semibold tracking-tight text-[#111111]">{s.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">{s.short}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#8B1E2D]">
                      Saber mais
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.75} />
                    </span>
                  </Link>
                </RevealItem>
              );
            })}
          </RevealStagger>
          <Reveal className="mt-10 text-center">
            <Button asChild variant="outline" className="rounded-xl border-[#8B1E2D] text-[#8B1E2D] hover:bg-[rgba(139,30,45,0.06)] hover:text-[#8B1E2D]">
              <Link to="/servicos" data-testid="see-all-services-button">Ver todos os 15 serviços</Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8B1E2D]">Processo simples</p>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111]">Como funciona</h2>
                <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Do primeiro contacto à conclusão do processo, tudo é tratado com clareza e organização. Saberá sempre o que está a acontecer, quanto custa e quanto tempo falta.
                </p>
                <div className="mt-8">
                  <Button asChild className="rounded-xl bg-[#8B1E2D] text-white hover:bg-[#7A1A27]">
                    <Link to="/marcar-consulta">Começar agora</Link>
                  </Button>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Timeline />
            </div>
          </div>
        </div>
      </section>

      {/* PORQUE ESCOLHER */}
      <section className="py-16 sm:py-24 bg-[#F5F5F5]">
        <div className="mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8B1E2D]">Compromisso com o cliente</p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111]">Porque escolher a Vanda Vale</h2>
          </Reveal>
          <RevealStagger className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="reasons-grid">
            {REASONS.map(({ icon: Icon, title, text }) => (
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

      {/* BLOG PREVIEW */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8B1E2D]">Blog Jurídico</p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111]">Artigos e guias práticos</h2>
            </div>
            <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-[#8B1E2D] hover:underline" data-testid="home-blog-link">
              Ver todos os artigos <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </Reveal>
          <RevealStagger className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            {BLOG_POSTS.slice(0, 3).map((p) => (
              <RevealItem key={p.slug}>
                <Link
                  to={`/blog/${p.slug}`}
                  data-testid="blog-article-card"
                  className="group flex h-full flex-col rounded-2xl border border-border bg-white p-7 hover:shadow-[0_10px_30px_rgba(17,17,17,0.10)] hover:border-[rgba(139,30,45,0.35)] transition-[box-shadow,border-color] duration-300"
                >
                  <span className="inline-flex w-fit items-center rounded-full bg-[rgba(139,30,45,0.08)] px-3 py-1 text-[11px] font-medium text-[#8B1E2D]">
                    {p.category}
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-semibold tracking-tight text-[#111111] leading-snug">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">{p.excerpt}</p>
                  <span className="mt-5 text-xs text-muted-foreground">{p.readTime} de leitura</span>
                </Link>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <CTASection />
    </>
  );
}
