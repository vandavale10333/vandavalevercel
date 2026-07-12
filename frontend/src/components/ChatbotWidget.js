import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { Scale, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";

const API = `${process.env.REACT_APP_BACKEND_URL || ""}/api`;

const genSessionId = () => {
  let id = sessionStorage.getItem("vv-chat-session");
  if (!id) {
    id = `web-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    sessionStorage.setItem("vv-chat-session", id);
  }
  return id;
};

export const ChatbotWidget = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Olá! Sou o assistente virtual do escritório de Vanda Vale, Solicitadora. Posso esclarecer dúvidas gerais sobre imóveis, heranças, empresas, registos e outros serviços. Em que posso ajudar?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const send = async (e) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", content: text }]);
    setLoading(true);
    try {
      const res = await axios.post(`${API}/chat`, { session_id: genSessionId(), message: text });
      setMessages((m) => [...m, { role: "assistant", content: res.data.reply }]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content:
            "Ocorreu um erro de ligação. Contacte-nos diretamente pelo 939 088 952 (telefone/WhatsApp) — teremos todo o gosto em ajudar.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        aria-label="Abrir assistente virtual"
        data-testid="chatbot-open-button"
        className="fixed bottom-[5.5rem] right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#8B1E2D] text-white shadow-[0_10px_30px_rgba(17,17,17,0.25)] hover:scale-105 active:scale-95 transition-transform duration-200"
      >
        {open ? <X className="h-5 w-5" strokeWidth={2} /> : <Scale className="h-5 w-5" strokeWidth={2} />}
      </button>

      {open && (
        <div
          data-testid="chatbot-panel"
          className="fixed bottom-[9rem] right-5 z-40 flex h-[440px] w-[calc(100vw-2.5rem)] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-[0_20px_60px_rgba(17,17,17,0.20)]"
        >
          <div className="bg-[#8B1E2D] px-5 py-4">
            <p className="text-sm font-semibold text-white">Assistente Virtual</p>
            <p className="text-[11px] text-white/75">Informação geral · não constitui aconselhamento jurídico</p>
          </div>
          <ScrollArea className="flex-1 px-4 py-3">
            <div className="space-y-3">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed whitespace-pre-wrap ${
                      m.role === "user" ? "bg-[#8B1E2D] text-white rounded-br-md" : "bg-[#F5F5F5] text-[#111111] rounded-bl-md"
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-md bg-[#F5F5F5] px-4 py-3">
                    <span className="flex gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#8B1E2D]/60 animate-bounce [animation-delay:0ms]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#8B1E2D]/60 animate-bounce [animation-delay:120ms]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#8B1E2D]/60 animate-bounce [animation-delay:240ms]" />
                    </span>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>
          </ScrollArea>
          <form onSubmit={send} className="flex gap-2 border-t border-border p-3">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escreva a sua pergunta..."
              data-testid="chatbot-input"
              className="rounded-xl text-sm"
            />
            <Button
              type="submit"
              size="icon"
              disabled={loading || !input.trim()}
              data-testid="chatbot-send-button"
              className="rounded-xl bg-[#8B1E2D] text-white hover:bg-[#7A1A27] shrink-0"
            >
              <Send className="h-4 w-4" strokeWidth={2} />
            </Button>
          </form>
        </div>
      )}
    </>
  );
};
