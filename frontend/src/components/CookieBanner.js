import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const STORAGE_KEY = "vv-cookie-consent";

export const getConsent = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
};

export const CookieBanner = () => {
  const [visible, setVisible] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    if (!getConsent()) setVisible(true);
  }, []);

  const save = (consent) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...consent, date: new Date().toISOString() }));
    setVisible(false);
    setSettingsOpen(false);
    window.dispatchEvent(new Event("vv-consent-updated"));
  };

  if (!visible) return null;

  return (
    <>
      <div
        data-testid="cookie-banner"
        className="fixed bottom-0 inset-x-0 z-[60] border-t border-border bg-white shadow-[0_-10px_30px_rgba(17,17,17,0.08)]"
      >
        <div className="mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed flex-1">
            Utilizamos cookies para melhorar a sua experiência e analisar o tráfego do website, em conformidade com o RGPD.
            Pode aceitar, rejeitar ou configurar as suas preferências.{" "}
            <Link to="/politica-privacidade" className="underline text-[#8B1E2D]">Saber mais</Link>
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSettingsOpen(true)}
              data-testid="cookie-settings-button"
              className="rounded-xl"
            >
              Definições
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => save({ necessary: true, analytics: false, marketing: false })}
              data-testid="cookie-reject-button"
              className="rounded-xl"
            >
              Rejeitar
            </Button>
            <Button
              size="sm"
              onClick={() => save({ necessary: true, analytics: true, marketing: true })}
              data-testid="cookie-accept-button"
              className="rounded-xl bg-[#8B1E2D] text-white hover:bg-[#7A1A27]"
            >
              Aceitar
            </Button>
          </div>
        </div>
      </div>

      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent className="bg-white sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-serif">Definições de Cookies</DialogTitle>
            <DialogDescription>Escolha as categorias de cookies que autoriza.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="flex items-start gap-3">
              <Checkbox checked disabled className="mt-0.5" />
              <div>
                <p className="text-sm font-medium">Essenciais</p>
                <p className="text-xs text-muted-foreground">Necessários ao funcionamento do website. Sempre ativos.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Checkbox checked={analytics} onCheckedChange={setAnalytics} className="mt-0.5" data-testid="cookie-analytics-checkbox" />
              <div>
                <p className="text-sm font-medium">Analíticos</p>
                <p className="text-xs text-muted-foreground">Ajudam-nos a compreender como o website é utilizado (Google Analytics).</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Checkbox checked={marketing} onCheckedChange={setMarketing} className="mt-0.5" data-testid="cookie-marketing-checkbox" />
              <div>
                <p className="text-sm font-medium">Marketing</p>
                <p className="text-xs text-muted-foreground">Permitem medir campanhas publicitárias (Meta Pixel).</p>
              </div>
            </div>
          </div>
          <Button
            onClick={() => save({ necessary: true, analytics, marketing })}
            data-testid="cookie-save-settings-button"
            className="rounded-xl bg-[#8B1E2D] text-white hover:bg-[#7A1A27] w-full"
          >
            Guardar preferências
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
};
