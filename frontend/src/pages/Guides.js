import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Home as HomeIcon, Scroll, Building2, ClipboardCheck, ListChecks, Download, Loader2 } from "lucide-react";
import { SEO } from "@/components/SEO";
import { CTASection } from "@/components/CTASection";
import { Breadcrumbs, breadcrumbSchema } from "@/components/Breadcrumbs";
import { Reveal, RevealStagger, RevealItem } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { GUIDES } from "@/data/guides";

const API = `${process.env.REACT_APP_BACKEND_URL || ""}/api`;
const ICONS = { Home: HomeIcon, Scroll, Building2, ClipboardCheck, ListChecks };

export default function Guides() {
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const crumbs = [{ label: "Guias Gratuitos" }];

  const submit = async (e) => {
    e.preventDefault();
    if (!consent) {
      toast.error("Para descarregar o guia é necessário aceitar a Política de Privacidade.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await axios.post(`${API}/guides/lead`, {
        name: form.name,
        email: form.email,
        phone: form.phone,
        guide_slug: selected.slug,
        consent: true,
      });
      toast.success("Obrigada! O download do guia vai começar.");
      window.open(`${process.env.REACT_APP_BACKEND_URL || ""}${res.data.download_url}`, "_blank");
      setSelected(null);
      setForm({ name: "", email: "", phone: "" });
      setConsent(false);
    } catch (err) {
      const detail = err.response?.data?.detail;
      toast.error(typeof detail === "string" ? detail : "Verifique os dados introduzidos e tente novamente.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SEO
        title="Guias Jurídicos Gratuitos | Vanda Vale Solicitadora em Leiria"
        description="Descarregue gratuitamente guias jurídicos práticos: compra e venda de imóveis, heranças, constituição de empresas, checklists para escrituras e partilhas."
        schema={breadcrumbSchema(crumbs)}
      />
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-24 bg-white">
        <div className="mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={crumbs} />
          <Reveal className="mt-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8B1E2D]">Recursos</p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#111111]">Guias Gratuitos</h1>
            <p className="mt-5 max-w-2xl text-base text-muted-foreground leading-relaxed">
              Guias práticos e checklists em PDF, preparados para o ajudar a compreender e organizar os seus processos jurídicos. Preencha os seus dados e descarregue gratuitamente.
            </p>
          </Reveal>
          <RevealStagger className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="guides-grid">
            {GUIDES.map((g) => {
              const Icon = ICONS[g.icon] || Download;
              return (
                <RevealItem key={g.slug}>
                  <div className="flex h-full flex-col rounded-2xl border border-border bg-white p-7 shadow-[0_1px_2px_rgba(17,17,17,0.06)]">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5F5F5] border border-border">
                      <Icon className="h-5 w-5 text-[#8B1E2D]" strokeWidth={1.75} />
                    </span>
                    <h2 className="mt-5 font-serif text-lg font-semibold tracking-tight text-[#111111]">{g.title}</h2>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">{g.description}</p>
                    <Button
                      onClick={() => setSelected(g)}
                      data-testid="guide-download-button"
                      className="mt-6 rounded-xl bg-[#8B1E2D] text-white hover:bg-[#7A1A27] w-full"
                    >
                      <Download className="h-4 w-4 mr-2" strokeWidth={1.75} /> Descarregar PDF
                    </Button>
                  </div>
                </RevealItem>
              );
            })}
          </RevealStagger>
        </div>
      </section>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="bg-white sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-serif">{selected?.title}</DialogTitle>
            <DialogDescription>Preencha os seus dados para receber o guia gratuitamente.</DialogDescription>
          </DialogHeader>
          <form onSubmit={submit} className="space-y-4" data-testid="guide-lead-form">
            <div className="space-y-1.5">
              <Label htmlFor="lead-name">Nome *</Label>
              <Input
                id="lead-name"
                required
                minLength={2}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="O seu nome completo"
                data-testid="guide-lead-name-input"
                className="rounded-xl"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="lead-email">Email *</Label>
              <Input
                id="lead-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="exemplo@email.com"
                data-testid="guide-lead-email-input"
                className="rounded-xl"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="lead-phone">Telefone *</Label>
              <Input
                id="lead-phone"
                type="tel"
                required
                minLength={9}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="912 345 678"
                data-testid="guide-lead-phone-input"
                className="rounded-xl"
              />
            </div>
            <div className="flex items-start gap-3">
              <Checkbox id="lead-consent" checked={consent} onCheckedChange={setConsent} className="mt-0.5" data-testid="guide-lead-consent-checkbox" />
              <Label htmlFor="lead-consent" className="text-xs font-normal text-muted-foreground leading-relaxed cursor-pointer">
                Autorizo o tratamento dos meus dados para envio do guia e eventuais contactos informativos, nos termos da Política de Privacidade (RGPD). *
              </Label>
            </div>
            <Button
              type="submit"
              disabled={submitting}
              data-testid="guide-lead-submit-button"
              className="w-full rounded-xl bg-[#8B1E2D] text-white hover:bg-[#7A1A27]"
            >
              {submitting ? (<><Loader2 className="h-4 w-4 mr-2 animate-spin" /> A processar...</>) : "Descarregar guia"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <CTASection title="Prefere falar diretamente?" text="Os guias são um bom começo — mas nada substitui uma análise do seu caso concreto. Marque uma consulta sem compromisso." />
    </>
  );
}
