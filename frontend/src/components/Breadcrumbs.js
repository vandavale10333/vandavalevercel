import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export const Breadcrumbs = ({ items }) => (
  <nav aria-label="Navegação estrutural" data-testid="breadcrumbs" className="flex items-center flex-wrap gap-1.5 text-xs text-muted-foreground">
    <Link to="/" className="hover:text-[#8B1E2D] transition-colors duration-200">Início</Link>
    {items.map((item, i) => (
      <span key={i} className="flex items-center gap-1.5">
        <ChevronRight className="h-3 w-3" strokeWidth={1.75} />
        {item.to ? (
          <Link to={item.to} className="hover:text-[#8B1E2D] transition-colors duration-200">{item.label}</Link>
        ) : (
          <span className="text-[#111111] font-medium">{item.label}</span>
        )}
      </span>
    ))}
  </nav>
);

export const breadcrumbSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: typeof window !== "undefined" ? window.location.origin : "" },
    ...items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 2,
      name: item.label,
      ...(item.to ? { item: `${typeof window !== "undefined" ? window.location.origin : ""}${item.to}` } : {}),
    })),
  ],
});
