import { MessageCircle, Phone } from "lucide-react";
import { SITE } from "@/data/site";

export const FloatingActions = () => (
  <>
    <a
      href={SITE.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      data-testid="floating-whatsapp-button"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(17,17,17,0.25)] hover:scale-105 active:scale-95 transition-transform duration-200"
    >
      <MessageCircle className="h-6 w-6" strokeWidth={2} />
    </a>
    <a
      href={`tel:+351${SITE.phone}`}
      aria-label="Ligar agora"
      data-testid="floating-call-button"
      className="fixed bottom-5 left-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#111111] text-white shadow-[0_10px_30px_rgba(17,17,17,0.25)] hover:scale-105 active:scale-95 transition-transform duration-200 lg:hidden"
    >
      <Phone className="h-5 w-5" strokeWidth={2} />
    </a>
  </>
);
