import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { FileText, Newspaper, HelpCircle, BookOpen } from "lucide-react";
import { SERVICES } from "@/data/services";
import { BLOG_POSTS } from "@/data/blog";
import { FAQ_ITEMS } from "@/data/faq";
import { GUIDES } from "@/data/guides";

export const SearchDialog = ({ open, onOpenChange }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const go = (path) => {
    onOpenChange(false);
    setQuery("");
    navigate(path);
  };

  const faqMatches = useMemo(
    () => (query.length > 1 ? FAQ_ITEMS.filter((f) => f.q.toLowerCase().includes(query.toLowerCase())).slice(0, 4) : []),
    [query]
  );

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput
        placeholder="Pesquisar serviços, artigos, perguntas..."
        value={query}
        onValueChange={setQuery}
        data-testid="site-search-input"
      />
      <CommandList data-testid="site-search-results">
        <CommandEmpty>Sem resultados. Tente outro termo ou contacte-nos diretamente.</CommandEmpty>
        <CommandGroup heading="Serviços">
          {SERVICES.map((s) => (
            <CommandItem key={s.slug} value={`${s.title} ${s.short}`} onSelect={() => go(`/servicos/${s.slug}`)}>
              <FileText className="mr-2 h-4 w-4 text-[#8B1E2D]" strokeWidth={1.75} />
              {s.title}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Blog Jurídico">
          {BLOG_POSTS.map((p) => (
            <CommandItem key={p.slug} value={`${p.title} ${p.excerpt}`} onSelect={() => go(`/blog/${p.slug}`)}>
              <Newspaper className="mr-2 h-4 w-4 text-[#8B1E2D]" strokeWidth={1.75} />
              {p.title}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Guias Gratuitos">
          {GUIDES.map((g) => (
            <CommandItem key={g.slug} value={g.title} onSelect={() => go("/guias")}>
              <BookOpen className="mr-2 h-4 w-4 text-[#8B1E2D]" strokeWidth={1.75} />
              {g.title}
            </CommandItem>
          ))}
        </CommandGroup>
        {faqMatches.length > 0 && (
          <CommandGroup heading="Perguntas Frequentes">
            {faqMatches.map((f, i) => (
              <CommandItem key={i} value={f.q} onSelect={() => go("/faq")}>
                <HelpCircle className="mr-2 h-4 w-4 text-[#8B1E2D]" strokeWidth={1.75} />
                {f.q}
              </CommandItem>
            ))}
          </CommandGroup>
        )}
      </CommandList>
    </CommandDialog>
  );
};
