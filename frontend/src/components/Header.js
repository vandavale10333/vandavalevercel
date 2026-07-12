import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Search, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { SearchDialog } from "@/components/SearchDialog";
import { SITE } from "@/data/site";

const NAV_ITEMS = [
  { to: "/", label: "Início" },
  { to: "/sobre", label: "Sobre" },
  { to: "/servicos", label: "Serviços" },
  { to: "/blog", label: "Blog Jurídico" },
  { to: "/guias", label: "Guias" },
  { to: "/faq", label: "FAQ" },
  { to: "/contactos", label: "Contactos" },
];

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        data-testid="site-header"
        className={`fixed inset-x-0 top-0 z-50 border-b border-border backdrop-blur transition-shadow duration-300 ${
          scrolled ? "bg-white/95 shadow-[0_10px_30px_rgba(17,17,17,0.06)]" : "bg-white/80"
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 max-w-[76rem] transition-[height] duration-300 ${
            scrolled ? "h-16" : "h-20"
          }`}
        >
          <Link to="/" className="flex items-center gap-3 shrink-0" data-testid="site-logo-link">
            <img src="/images/logo.png" alt="Vanda Vale Solicitadora – logótipo" className="h-11 w-auto" />
            <span className="hidden md:flex flex-col leading-tight">
              <span className="font-serif text-lg font-semibold tracking-tight text-[#111111]">Vanda Vale</span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Solicitadora</span>
            </span>
          </Link>

          <nav data-testid="site-header-nav" className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `nav-underline text-sm font-medium transition-colors duration-200 ${
                    isActive ? "text-[#8B1E2D]" : "text-[#111111] hover:text-[#8B1E2D]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              data-testid="site-header-search-button"
              onClick={() => setSearchOpen(true)}
              aria-label="Pesquisar no website"
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#111111] hover:bg-[#F5F5F5] transition-colors duration-200"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </button>
            <a
              href={`tel:+351${SITE.phone}`}
              data-testid="site-header-call-link"
              className="hidden xl:flex items-center gap-2 text-sm font-medium text-[#111111] hover:text-[#8B1E2D] transition-colors duration-200 mr-1"
            >
              <Phone className="h-4 w-4" strokeWidth={1.75} />
              {SITE.phoneDisplay}
            </a>
            <Button
              asChild
              data-testid="site-header-book-consultation-button"
              className="hidden sm:inline-flex rounded-xl bg-[#8B1E2D] text-white hover:bg-[#7A1A27] active:scale-[0.98] px-5"
            >
              <Link to="/marcar-consulta">Marcar Consulta</Link>
            </Button>

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <button
                  data-testid="mobile-menu-button"
                  aria-label="Abrir menu"
                  className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#F5F5F5] transition-colors duration-200"
                >
                  <Menu className="h-5 w-5" strokeWidth={1.75} />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] bg-white p-0">
                <div className="flex flex-col h-full">
                  <div className="p-6 border-b border-border">
                    <span className="font-serif text-lg font-semibold">Vanda Vale</span>
                    <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mt-0.5">Solicitadora</p>
                  </div>
                  <nav className="flex flex-col p-4 gap-1" data-testid="mobile-nav">
                    {NAV_ITEMS.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) =>
                          `rounded-lg px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                            isActive ? "bg-[rgba(139,30,45,0.07)] text-[#8B1E2D]" : "text-[#111111] hover:bg-[#F5F5F5]"
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    ))}
                  </nav>
                  <div className="mt-auto p-6 border-t border-border space-y-3">
                    <Button asChild className="w-full rounded-xl bg-[#8B1E2D] text-white hover:bg-[#7A1A27]">
                      <Link to="/marcar-consulta" data-testid="mobile-book-consultation-button">Marcar Consulta</Link>
                    </Button>
                    <Button asChild variant="outline" className="w-full rounded-xl border-[#8B1E2D] text-[#8B1E2D] hover:bg-[rgba(139,30,45,0.06)]">
                      <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" data-testid="mobile-whatsapp-link">Falar no WhatsApp</a>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
};
