import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { MapPin, Phone, Mail, Clock, Linkedin, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SITE } from "@/data/site";
import { SERVICES } from "@/data/services";

const API = `${process.env.REACT_APP_BACKEND_URL || ""}/api`;

export const Footer = () => {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const subscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitting(true);
    try {
      const res = await axios.post(`${API}/newsletter`, { email });
      toast.success(res.data.message || "Subscrição efetuada com sucesso.");
      setEmail("");
    } catch (err) {
      toast.error("Não foi possível concluir a subscrição. Verifique o email e tente novamente.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#111111] text-white" data-testid="site-footer">
      <div className="mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-serif text-xl font-semibold">Vanda Vale</p>
            <p className="text-[11px] uppercase tracking-[0.2em] text-white/60 mt-1">Solicitadora · Cédula n.º 10333</p>
            <p className="mt-5 text-sm leading-relaxed text-white/70">
              Rigor jurídico, confiança e acompanhamento personalizado para particulares e empresas, em Leiria e em todo o país.
            </p>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de Vanda Vale"
              data-testid="footer-linkedin-link"
              className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 hover:border-white/60 hover:bg-white/5 transition-colors duration-200"
            >
              <Linkedin className="h-4 w-4" strokeWidth={1.75} />
            </a>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-white/50 mb-5">Serviços</p>
            <ul className="space-y-2.5">
              {SERVICES.slice(0, 7).map((s) => (
                <li key={s.slug}>
                  <Link to={`/servicos/${s.slug}`} className="text-sm text-white/75 hover:text-white transition-colors duration-200">
                    {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/servicos" className="text-sm font-medium text-white hover:underline">
                  Ver todos os serviços →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-white/50 mb-5">Contactos</p>
            <ul className="space-y-3.5 text-sm text-white/75">
              <li className="flex gap-3">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" strokeWidth={1.75} />
                <span>{SITE.address}<br />{SITE.postalCode}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-4 w-4 mt-0.5 shrink-0" strokeWidth={1.75} />
                <a href={`tel:+351${SITE.phone}`} className="hover:text-white transition-colors duration-200">{SITE.phoneDisplay}</a>
              </li>
              <li className="flex gap-3">
                <Mail className="h-4 w-4 mt-0.5 shrink-0" strokeWidth={1.75} />
                <a href={`mailto:${SITE.email}`} className="hover:text-white transition-colors duration-200 break-all">{SITE.email}</a>
              </li>
              <li className="flex gap-3">
                <Clock className="h-4 w-4 mt-0.5 shrink-0" strokeWidth={1.75} />
                <span>{SITE.scheduleDays}, {SITE.schedule}</span>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-white/50 mb-5">Newsletter Jurídica</p>
            <p className="text-sm text-white/70 leading-relaxed mb-4">
              Receba artigos e novidades jurídicas relevantes, sem spam.
            </p>
            <form onSubmit={subscribe} data-testid="footer-newsletter-form" className="flex gap-2">
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="O seu email"
                data-testid="footer-newsletter-input"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/40 rounded-xl focus-visible:ring-[rgba(139,30,45,0.5)]"
              />
              <Button
                type="submit"
                disabled={submitting}
                data-testid="footer-newsletter-submit-button"
                className="rounded-xl bg-[#8B1E2D] text-white hover:bg-[#7A1A27] shrink-0"
              >
                {submitting ? "..." : "Subscrever"}
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} Vanda Vale | Solicitadora. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6 flex-wrap justify-center">
            <Link to="/politica-privacidade" className="text-xs text-white/50 hover:text-white transition-colors duration-200" data-testid="footer-privacy-link">
              Política de Privacidade
            </Link>
            <Link to="/politica-privacidade#cookies" className="text-xs text-white/50 hover:text-white transition-colors duration-200">
              Política de Cookies
            </Link>
            <a
              href={SITE.livroReclamacoes}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-complaints-book-link"
              className="inline-flex items-center gap-1.5 text-xs text-white/50 hover:text-white transition-colors duration-200"
            >
              <BookOpen className="h-3.5 w-3.5" strokeWidth={1.75} />
              Livro de Reclamações
            </a>
          </div>
        </div>
        <p className="mt-6 text-[11px] leading-relaxed text-white/35">
          Os conteúdos deste website têm carácter meramente informativo e não constituem aconselhamento jurídico. Cada situação deve ser analisada individualmente em consulta.
        </p>
      </div>
    </footer>
  );
};
