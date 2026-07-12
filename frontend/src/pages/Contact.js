import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { MapPin, Phone, Mail, Clock, Linkedin, MessageCircle, Loader2, BookOpen } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Breadcrumbs, breadcrumbSchema } from "@/components/Breadcrumbs";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { SITE } from "@/data/site";

const API = `${process.env.REACT_APP_BACKEND_URL || ""}/api`;

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const crumbs = [{ label: "Contactos" }];

  const submit = async (e) => {
    e.preventDefault();
    if (!consent) {
      toast.error("Para enviar a mensagem é necessário aceitar a Política de Privacidade.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await axios.post(`${API}/contact`, { ...form, consent: true });
      toast.success(res.data.message || "Mensagem enviada com sucesso.");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      setConsent(false);
    } catch {
      toast.error("Não foi possível enviar a mensagem. Verifique os dados e tente novamente.");
    } finally {
      setSubmitting(false);
    }
  };

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <>
      <SEO
        title="Contactos | Vanda Vale Solicitadora em Leiria"
        description="Contacte Vanda Vale, Solicitadora em Leiria: Rua Doutor Agostinho Tinoco, Lote 7, 1.º Esq. Telefone e WhatsApp 939 088 952. Horário 09h00-19h00."
        schema={breadcrumbSchema(crumbs)}
      />
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-24 bg-white">
        <div className="mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={crumbs} />
          <Reveal className="mt-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8B1E2D]">Contactos</p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#111111]">Fale connosco</h1>
            <p className="mt-5 max-w-2xl text-base text-muted-foreground leading-relaxed">
              Estamos disponíveis por telefone, WhatsApp, email ou através do formulário. Respondemos com rapidez a todos os pedidos.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <Reveal>
                <div className="rounded-2xl border border-border bg-white p-7 space-y-5" data-testid="contact-info-card">
                  <div className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5F5] border border-border">
                      <MapPin className="h-[18px] w-[18px] text-[#8B1E2D]" strokeWidth={1.75} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#111111]">Morada</p>
                      <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                        {SITE.address}<br />{SITE.postalCode}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5F5] border border-border">
                      <Phone className="h-[18px] w-[18px] text-[#8B1E2D]" strokeWidth={1.75} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#111111]">Telefone / WhatsApp</p>
                      <a href={`tel:+351${SITE.phone}`} className="mt-1 block text-sm text-muted-foreground hover:text-[#8B1E2D] transition-colors duration-200" data-testid="contact-call-link">
                        {SITE.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5F5] border border-border">
                      <Mail className="h-[18px] w-[18px] text-[#8B1E2D]" strokeWidth={1.75} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#111111]">Email</p>
                      <a href={`mailto:${SITE.email}`} className="mt-1 block text-sm text-muted-foreground hover:text-[#8B1E2D] transition-colors duration-200 break-all">
                        {SITE.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5F5] border border-border">
                      <Clock className="h-[18px] w-[18px] text-[#8B1E2D]" strokeWidth={1.75} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#111111]">Horário</p>
                      <p className="mt-1 text-sm text-muted-foreground">{SITE.scheduleDays}, {SITE.schedule}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5F5] border border-border">
                      <Linkedin className="h-[18px] w-[18px] text-[#8B1E2D]" strokeWidth={1.75} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#111111]">LinkedIn</p>
                      <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="mt-1 block text-sm text-muted-foreground hover:text-[#8B1E2D] transition-colors duration-200">
                        Vanda Vale
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5F5] border border-border">
                      <BookOpen className="h-[18px] w-[18px] text-[#8B1E2D]" strokeWidth={1.75} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#111111]">Livro de Reclamações</p>
                      <a
                        href={SITE.livroReclamacoes}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="contact-complaints-book-link"
                        className="mt-1 block text-sm text-muted-foreground hover:text-[#8B1E2D] transition-colors duration-200"
                      >
                        Aceder ao Livro de Reclamações Eletrónico
                      </a>
                    </div>
                  </div>
                  <Button asChild className="w-full rounded-xl bg-[#25D366] text-white hover:bg-[#1fb457]">
                    <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" data-testid="contact-whatsapp-link">
                      <MessageCircle className="h-4 w-4 mr-2" strokeWidth={1.75} /> Falar no WhatsApp
                    </a>
                  </Button>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="overflow-hidden rounded-2xl border border-border" data-testid="contact-map-embed">
                  <iframe
                    title="Localização do escritório de Vanda Vale em Leiria"
                    src={SITE.mapsEmbed}
                    width="100%"
                    height="260"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={0.15}>
                <form onSubmit={submit} className="rounded-2xl border border-border bg-white p-8 shadow-[0_10px_30px_rgba(17,17,17,0.06)]" data-testid="contact-form">
                  <h2 className="font-serif text-2xl font-semibold text-[#111111]">Envie-nos uma mensagem</h2>
                  <p className="mt-2 text-sm text-muted-foreground">Responderemos no próprio dia útil, sempre que possível.</p>
                  <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <Label htmlFor="c-name">Nome *</Label>
                      <Input id="c-name" required minLength={2} value={form.name} onChange={set("name")} placeholder="O seu nome" data-testid="contact-name-input" className="rounded-xl" />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="c-email">Email *</Label>
                      <Input id="c-email" type="email" required value={form.email} onChange={set("email")} placeholder="exemplo@email.com" data-testid="contact-email-input" className="rounded-xl" />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="c-phone">Telefone</Label>
                      <Input id="c-phone" type="tel" value={form.phone} onChange={set("phone")} placeholder="912 345 678" data-testid="contact-phone-input" className="rounded-xl" />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="c-subject">Assunto</Label>
                      <Input id="c-subject" value={form.subject} onChange={set("subject")} placeholder="Ex.: Compra de imóvel" data-testid="contact-subject-input" className="rounded-xl" />
                    </div>
                    <div className="sm:col-span-2 space-y-1.5">
                      <Label htmlFor="c-message">Mensagem *</Label>
                      <Textarea id="c-message" required minLength={5} rows={5} value={form.message} onChange={set("message")} placeholder="Descreva brevemente a sua situação..." data-testid="contact-message-input" className="rounded-xl resize-none" />
                    </div>
                  </div>
                  <div className="mt-5 flex items-start gap-3">
                    <Checkbox id="c-consent" checked={consent} onCheckedChange={setConsent} className="mt-0.5" data-testid="contact-consent-checkbox" />
                    <Label htmlFor="c-consent" className="text-xs font-normal text-muted-foreground leading-relaxed cursor-pointer">
                      Autorizo o tratamento dos meus dados pessoais para resposta ao meu pedido, nos termos da Política de Privacidade (RGPD). *
                    </Label>
                  </div>
                  <Button type="submit" disabled={submitting} data-testid="contact-submit-button" className="mt-7 w-full sm:w-auto rounded-xl bg-[#8B1E2D] text-white hover:bg-[#7A1A27] px-10">
                    {submitting ? (<><Loader2 className="h-4 w-4 mr-2 animate-spin" /> A enviar...</>) : "Enviar mensagem"}
                  </Button>
                </form>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
