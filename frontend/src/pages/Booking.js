import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { format } from "date-fns";
import { pt } from "date-fns/locale";
import { CalendarIcon, CheckCircle2, Loader2, MapPin, Video, Phone } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Breadcrumbs, breadcrumbSchema } from "@/components/Breadcrumbs";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SITE, TIME_SLOTS, CONSULTATION_TYPES } from "@/data/site";
import { SERVICES } from "@/data/services";

const API = `${process.env.REACT_APP_BACKEND_URL || ""}/api`;
const TYPE_ICONS = { presencial: MapPin, online: Video, telefonica: Phone };

export default function Booking() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", type: "presencial", subject: "", message: "" });
  const [date, setDate] = useState(null);
  const [time, setTime] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);
  const crumbs = [{ label: "Marcar Consulta" }];

  const submit = async (e) => {
    e.preventDefault();
    if (!date) { toast.error("Escolha a data da consulta."); return; }
    if (!time) { toast.error("Escolha a hora da consulta."); return; }
    if (!consent) { toast.error("Para marcar a consulta é necessário aceitar a Política de Privacidade."); return; }
    setSubmitting(true);
    try {
      const res = await axios.post(`${API}/bookings`, {
        ...form,
        date: format(date, "yyyy-MM-dd"),
        time,
        consent: true,
      });
      setSuccess({ ...res.data, date: format(date, "d 'de' MMMM 'de' yyyy", { locale: pt }), time });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      const detail = err.response?.data?.detail;
      toast.error(Array.isArray(detail) ? "Verifique os campos do formulário." : (detail || "Não foi possível registar a marcação. Tente novamente."));
    } finally {
      setSubmitting(false);
    }
  };

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  if (success) {
    return (
      <>
        <SEO title="Marcação Confirmada | Vanda Vale Solicitadora" description="A sua marcação de consulta foi registada com sucesso." />
        <section className="pt-28 sm:pt-40 pb-24 bg-white min-h-[70vh]">
          <div className="mx-auto max-w-xl px-4 sm:px-6 text-center">
            <Reveal>
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[rgba(139,30,45,0.08)]">
                <CheckCircle2 className="h-8 w-8 text-[#8B1E2D]" strokeWidth={1.75} />
              </span>
              <h1 className="mt-7 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111]" data-testid="booking-success-title">
                Marcação registada com sucesso
              </h1>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                A sua consulta ficou agendada para <strong className="text-[#111111]">{success.date}</strong> às <strong className="text-[#111111]">{success.time}</strong>.
                {success.email_sent
                  ? " Enviámos um email de confirmação com todos os detalhes."
                  : " Entraremos em contacto para confirmar os detalhes."}
              </p>
              <p className="mt-3 text-sm text-muted-foreground">
                Caso precise de alterar a marcação, contacte-nos pelo {SITE.phoneDisplay} (telefone ou WhatsApp).
              </p>
              <div className="mt-9 flex flex-col sm:flex-row justify-center gap-3">
                <Button asChild className="rounded-xl bg-[#8B1E2D] text-white hover:bg-[#7A1A27]">
                  <Link to="/" data-testid="booking-success-home-button">Voltar ao início</Link>
                </Button>
                <Button asChild variant="outline" className="rounded-xl">
                  <Link to="/servicos">Explorar serviços</Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SEO
        title="Marcar Consulta | Vanda Vale Solicitadora em Leiria"
        description="Marque a sua consulta com Vanda Vale, Solicitadora em Leiria: presencial, online ou telefónica. Escolha a data e hora e receba confirmação automática."
        schema={breadcrumbSchema(crumbs)}
      />
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-24 bg-white">
        <div className="mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={crumbs} />
          <Reveal className="mt-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8B1E2D]">Marcação Online</p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#111111]">Marcar Consulta</h1>
            <p className="mt-5 text-base text-muted-foreground leading-relaxed">
              Escolha o tipo de consulta, a data e a hora que mais lhe convier. Receberá uma confirmação automática por email e entraremos em contacto para validar a disponibilidade.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Reveal delay={0.1}>
                <form onSubmit={submit} className="rounded-2xl border border-border bg-white p-8 shadow-[0_10px_30px_rgba(17,17,17,0.06)] space-y-8" data-testid="booking-form">
                  {/* Tipo */}
                  <div>
                    <Label className="text-base font-semibold text-[#111111]">Tipo de consulta *</Label>
                    <RadioGroup
                      value={form.type}
                      onValueChange={(v) => setForm({ ...form, type: v })}
                      className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3"
                      data-testid="booking-type-radio"
                    >
                      {CONSULTATION_TYPES.map((t) => {
                        const Icon = TYPE_ICONS[t.value];
                        return (
                          <Label
                            key={t.value}
                            htmlFor={`type-${t.value}`}
                            data-testid={`booking-type-${t.value}`}
                            className={`flex cursor-pointer flex-col gap-2 rounded-2xl border p-5 transition-colors duration-200 ${
                              form.type === t.value ? "border-[#8B1E2D] bg-[rgba(139,30,45,0.05)]" : "border-border hover:border-[rgba(139,30,45,0.4)]"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <Icon className="h-5 w-5 text-[#8B1E2D]" strokeWidth={1.75} />
                              <RadioGroupItem value={t.value} id={`type-${t.value}`} />
                            </div>
                            <span className="text-sm font-semibold text-[#111111]">{t.label}</span>
                            <span className="text-xs text-muted-foreground font-normal">{t.description}</span>
                          </Label>
                        );
                      })}
                    </RadioGroup>
                  </div>

                  {/* Data e hora */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <Label>Data *</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            type="button"
                            variant="outline"
                            data-testid="booking-date-picker"
                            className="w-full justify-start rounded-xl font-normal text-left"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4 text-[#8B1E2D]" strokeWidth={1.75} />
                            {date ? format(date, "d 'de' MMMM 'de' yyyy", { locale: pt }) : <span className="text-muted-foreground">Escolher data</span>}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0 bg-white" align="start">
                          <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            locale={pt}
                            disabled={(d) => {
                              const today = new Date();
                              today.setHours(0, 0, 0, 0);
                              return d < today || d.getDay() === 0 || d.getDay() === 6;
                            }}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      <p className="text-[11px] text-muted-foreground">Dias úteis, de segunda a sexta.</p>
                    </div>
                    <div className="space-y-1.5">
                      <Label>Hora *</Label>
                      <Select value={time} onValueChange={setTime}>
                        <SelectTrigger className="rounded-xl" data-testid="booking-time-select">
                          <SelectValue placeholder="Escolher hora" />
                        </SelectTrigger>
                        <SelectContent className="bg-white">
                          {TIME_SLOTS.map((slot) => (
                            <SelectItem key={slot} value={slot} data-testid={`booking-time-${slot}`}>{slot}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <p className="text-[11px] text-muted-foreground">Horário: {SITE.schedule}.</p>
                    </div>
                  </div>

                  {/* Assunto */}
                  <div className="space-y-1.5">
                    <Label>Assunto *</Label>
                    <Select value={form.subject} onValueChange={(v) => setForm({ ...form, subject: v })}>
                      <SelectTrigger className="rounded-xl" data-testid="booking-subject-select">
                        <SelectValue placeholder="Escolher o assunto da consulta" />
                      </SelectTrigger>
                      <SelectContent className="bg-white max-h-72">
                        {SERVICES.map((s) => (
                          <SelectItem key={s.slug} value={s.title}>{s.title}</SelectItem>
                        ))}
                        <SelectItem value="Outro assunto">Outro assunto</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Dados pessoais */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <Label htmlFor="b-name">Nome *</Label>
                      <Input id="b-name" required minLength={2} value={form.name} onChange={set("name")} placeholder="O seu nome completo" data-testid="booking-name-input" className="rounded-xl" />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="b-email">Email *</Label>
                      <Input id="b-email" type="email" required value={form.email} onChange={set("email")} placeholder="exemplo@email.com" data-testid="booking-email-input" className="rounded-xl" />
                    </div>
                    <div className="space-y-1.5 sm:col-span-2">
                      <Label htmlFor="b-phone">Telefone *</Label>
                      <Input id="b-phone" type="tel" required minLength={9} value={form.phone} onChange={set("phone")} placeholder="912 345 678" data-testid="booking-phone-input" className="rounded-xl" />
                    </div>
                    <div className="space-y-1.5 sm:col-span-2">
                      <Label htmlFor="b-message">Mensagem (opcional)</Label>
                      <Textarea id="b-message" rows={4} value={form.message} onChange={set("message")} placeholder="Descreva brevemente a sua situação para prepararmos melhor a consulta..." data-testid="booking-message-input" className="rounded-xl resize-none" />
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Checkbox id="b-consent" checked={consent} onCheckedChange={setConsent} className="mt-0.5" data-testid="booking-consent-checkbox" />
                    <Label htmlFor="b-consent" className="text-xs font-normal text-muted-foreground leading-relaxed cursor-pointer">
                      Autorizo o tratamento dos meus dados pessoais para gestão da marcação e contactos relacionados, nos termos da Política de Privacidade (RGPD). *
                    </Label>
                  </div>

                  <Button type="submit" disabled={submitting} data-testid="booking-submit-button" size="lg" className="w-full rounded-xl bg-[#8B1E2D] text-white hover:bg-[#7A1A27] text-base">
                    {submitting ? (<><Loader2 className="h-4 w-4 mr-2 animate-spin" /> A registar marcação...</>) : "Confirmar Marcação"}
                  </Button>
                </form>
              </Reveal>
            </div>

            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28 space-y-4">
                <Reveal delay={0.2}>
                  <div className="rounded-2xl bg-[#F5F5F5] border border-border p-7">
                    <h2 className="font-serif text-lg font-semibold text-[#111111]">Como funciona a marcação</h2>
                    <ol className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed list-none">
                      {["Preenche o formulário com os seus dados e preferências.", "Recebe um email automático de confirmação do registo.", "Confirmamos a disponibilidade e, se necessário, sugerimos alternativa.", "No dia da consulta, atendemos presencialmente, por vídeo ou telefone."].map((step, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#8B1E2D] text-[11px] font-semibold text-white">{i + 1}</span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                </Reveal>
                <Reveal delay={0.3}>
                  <div className="rounded-2xl bg-[#111111] p-7 text-white">
                    <p className="text-sm font-semibold">Prefere marcar por telefone?</p>
                    <p className="mt-2 text-xs text-white/70 leading-relaxed">Ligue ou envie mensagem no WhatsApp — respondemos rapidamente.</p>
                    <a href={`tel:+351${SITE.phone}`} className="mt-4 block font-serif text-2xl font-semibold hover:text-white/80 transition-colors duration-200">
                      {SITE.phoneDisplay}
                    </a>
                    <p className="mt-1 text-[11px] text-white/50">{SITE.scheduleDays}, {SITE.schedule}</p>
                  </div>
                </Reveal>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
