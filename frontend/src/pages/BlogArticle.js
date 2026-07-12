import { useParams, Link, Navigate } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { Breadcrumbs, breadcrumbSchema } from "@/components/Breadcrumbs";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { getPostBySlug, BLOG_POSTS } from "@/data/blog";
import { SITE } from "@/data/site";

const formatDate = (iso) =>
  new Date(iso + "T12:00:00").toLocaleDateString("pt-PT", { day: "numeric", month: "long", year: "numeric" });

export default function BlogArticle() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);
  if (!post) return <Navigate to="/blog" replace />;

  const crumbs = [{ label: "Blog Jurídico", to: "/blog" }, { label: post.title }];
  const related = BLOG_POSTS.filter((p) => p.slug !== slug && p.category === post.category).slice(0, 2);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.seoDescription,
    datePublished: post.date,
    inLanguage: "pt-PT",
    author: { "@type": "Person", name: "Vanda Vale", jobTitle: "Solicitadora" },
    publisher: { "@type": "Organization", name: "Vanda Vale | Solicitadora" },
  };

  return (
    <>
      <SEO title={`${post.title} | Vanda Vale Solicitadora`} description={post.seoDescription} type="article" schema={articleSchema} />
      <article className="pt-28 sm:pt-36 pb-16 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Blog Jurídico", to: "/blog" }, { label: post.category }]} />
          <Reveal className="mt-10">
            <span className="inline-flex items-center rounded-full bg-[rgba(139,30,45,0.08)] px-3 py-1 text-[11px] font-medium text-[#8B1E2D]">
              {post.category}
            </span>
            <h1 className="mt-5 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#111111] leading-[1.15]" data-testid="article-title">
              {post.title}
            </h1>
            <div className="mt-5 flex items-center gap-4 text-sm text-muted-foreground">
              <span>Por <strong className="text-[#111111] font-medium">Vanda Vale</strong>, Solicitadora</span>
              <span aria-hidden="true">·</span>
              <span>{formatDate(post.date)}</span>
              <span aria-hidden="true">·</span>
              <span>{post.readTime}</span>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-10 space-y-5" data-testid="article-content">
            {post.content.map((block, i) => {
              if (block.t === "h2")
                return (
                  <h2 key={i} className="font-serif text-2xl font-semibold tracking-tight text-[#111111] pt-4">
                    {block.v}
                  </h2>
                );
              if (block.t === "ul")
                return (
                  <ul key={i} className="space-y-2.5 pl-1">
                    {block.v.map((item, j) => (
                      <li key={j} className="flex gap-3 text-base leading-relaxed text-[#333333]">
                        <span className="mt-[0.65rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B1E2D]" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                );
              return (
                <p key={i} className="text-base leading-[1.8] text-[#333333]">
                  {block.v}
                </p>
              );
            })}
          </Reveal>

          <Reveal className="mt-12 rounded-2xl border border-border bg-[#F5F5F5] p-8">
            <p className="text-xs text-muted-foreground leading-relaxed">
              Este artigo tem carácter meramente informativo e não constitui aconselhamento jurídico. Cada situação concreta deve ser analisada individualmente.
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <div className="rounded-3xl bg-[#8B1E2D] px-8 py-10 text-center" data-testid="article-cta">
              <h2 className="font-serif text-2xl font-semibold text-white tracking-tight">Precisa de ajuda neste tema?</h2>
              <p className="mt-2 text-sm text-white/85">Marque uma consulta e obtenha uma resposta à medida do seu caso.</p>
              <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
                <Button asChild className="rounded-xl bg-white text-[#8B1E2D] hover:bg-[#F5F5F5] font-semibold">
                  <Link to="/marcar-consulta">Marcar Consulta</Link>
                </Button>
                <Button asChild variant="outline" className="rounded-xl border-white/60 bg-transparent text-white hover:bg-white/10 hover:text-white">
                  <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer">Falar no WhatsApp</a>
                </Button>
              </div>
            </div>
          </Reveal>

          {related.length > 0 && (
            <Reveal className="mt-14">
              <h2 className="font-serif text-xl font-semibold text-[#111111]">Artigos relacionados</h2>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {related.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/blog/${p.slug}`}
                    className="rounded-2xl border border-border bg-white p-6 hover:border-[rgba(139,30,45,0.35)] hover:shadow-[0_10px_30px_rgba(17,17,17,0.08)] transition-[box-shadow,border-color] duration-300"
                  >
                    <p className="font-serif text-base font-semibold text-[#111111] leading-snug">{p.title}</p>
                    <p className="mt-2 text-xs text-muted-foreground">{p.readTime} de leitura</p>
                  </Link>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </article>
    </>
  );
}
