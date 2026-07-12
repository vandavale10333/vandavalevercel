import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { CTASection } from "@/components/CTASection";
import { Breadcrumbs, breadcrumbSchema } from "@/components/Breadcrumbs";
import { Reveal, RevealStagger, RevealItem } from "@/components/Reveal";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { BLOG_POSTS, BLOG_CATEGORIES } from "@/data/blog";

const formatDate = (iso) =>
  new Date(iso + "T12:00:00").toLocaleDateString("pt-PT", { day: "numeric", month: "long", year: "numeric" });

export default function Blog() {
  const [category, setCategory] = useState("Todas");
  const [query, setQuery] = useState("");
  const crumbs = [{ label: "Blog Jurídico" }];

  const posts = useMemo(
    () =>
      BLOG_POSTS.filter(
        (p) =>
          (category === "Todas" || p.category === category) &&
          (query.length < 2 || (p.title + p.excerpt).toLowerCase().includes(query.toLowerCase()))
      ),
    [category, query]
  );

  return (
    <>
      <SEO
        title="Blog Jurídico | Vanda Vale Solicitadora em Leiria"
        description="Artigos jurídicos práticos sobre imóveis, heranças, empresas, família e registos, escritos por Vanda Vale, Solicitadora em Leiria."
        schema={breadcrumbSchema(crumbs)}
      />
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-24 bg-white">
        <div className="mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={crumbs} />
          <Reveal className="mt-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8B1E2D]">Blog Jurídico</p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#111111]">Artigos e informação jurídica</h1>
            <p className="mt-5 max-w-2xl text-base text-muted-foreground leading-relaxed">
              Informação jurídica clara e prática sobre os temas que mais afetam o seu dia a dia — imóveis, heranças, empresas, família e registos.
            </p>
          </Reveal>

          <Reveal className="mt-10 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2" data-testid="blog-category-filter">
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  data-testid={`blog-category-${cat === "Todas" ? "todas" : "chip"}`}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium border transition-colors duration-200 ${
                    category === cat
                      ? "bg-[#8B1E2D] text-white border-[#8B1E2D]"
                      : "bg-white text-[#333333] border-border hover:border-[#8B1E2D] hover:text-[#8B1E2D]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-64 shrink-0">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" strokeWidth={1.75} />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Pesquisar artigos..."
                data-testid="blog-search-input"
                className="pl-10 rounded-xl"
              />
            </div>
          </Reveal>

          {posts.length === 0 ? (
            <div className="mt-16 rounded-2xl border border-border bg-[#F5F5F5] p-12 text-center" data-testid="blog-empty-state">
              <p className="font-serif text-lg font-semibold text-[#111111]">Sem artigos para esta pesquisa</p>
              <p className="mt-2 text-sm text-muted-foreground">Experimente outra categoria ou termo de pesquisa.</p>
            </div>
          ) : (
            <RevealStagger className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => (
                <RevealItem key={p.slug}>
                  <Link
                    to={`/blog/${p.slug}`}
                    data-testid="blog-article-card"
                    className="group flex h-full flex-col rounded-2xl border border-border bg-white p-7 hover:shadow-[0_10px_30px_rgba(17,17,17,0.10)] hover:border-[rgba(139,30,45,0.35)] transition-[box-shadow,border-color] duration-300"
                  >
                    <span className="inline-flex w-fit items-center rounded-full bg-[rgba(139,30,45,0.08)] px-3 py-1 text-[11px] font-medium text-[#8B1E2D]">
                      {p.category}
                    </span>
                    <h2 className="mt-4 font-serif text-lg font-semibold tracking-tight text-[#111111] leading-snug group-hover:text-[#8B1E2D] transition-colors duration-200">
                      {p.title}
                    </h2>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">{p.excerpt}</p>
                    <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
                      <span>{formatDate(p.date)}</span>
                      <span>{p.readTime} de leitura</span>
                    </div>
                  </Link>
                </RevealItem>
              ))}
            </RevealStagger>
          )}
        </div>
      </section>
      <CTASection title="Tem uma questão jurídica concreta?" text="Os artigos informam — mas cada caso é único. Fale connosco e obtenha uma resposta à medida da sua situação." />
    </>
  );
}
