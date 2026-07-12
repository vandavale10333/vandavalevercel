import { Reveal } from "@/components/Reveal";

const STEPS = [
  { title: "Contacto", text: "Fale connosco por telefone, WhatsApp, email ou através do formulário. Respondemos com rapidez." },
  { title: "Análise da situação", text: "Estudamos o seu caso em detalhe e apresentamos as soluções possíveis com orçamento transparente." },
  { title: "Acompanhamento personalizado", text: "Tratamos de toda a documentação e diligências, mantendo-o informado em cada etapa do processo." },
  { title: "Conclusão do processo", text: "Entregamos o resultado final com todos os registos e formalidades concluídos, sem pontas soltas." },
];

export const Timeline = () => (
  <div className="relative" data-testid="how-it-works-timeline">
    <div className="absolute left-4 top-2 bottom-2 w-px bg-border" aria-hidden="true" />
    <div className="space-y-8">
      {STEPS.map((step, i) => (
        <Reveal key={step.title} delay={i * 0.08}>
          <div className="relative pl-14" data-testid="how-it-works-step">
            <span className="absolute left-[9px] top-1.5 h-3.5 w-3.5 rounded-full bg-[#8B1E2D] ring-4 ring-[rgba(139,30,45,0.12)]" aria-hidden="true" />
            <span className="absolute left-0 -top-6 font-serif text-5xl font-semibold text-[rgba(139,30,45,0.08)] select-none" aria-hidden="true">
              {i + 1}
            </span>
            <div className="rounded-2xl border border-border bg-white p-6 shadow-[0_1px_2px_rgba(17,17,17,0.06)]">
              <h3 className="font-serif text-lg font-semibold text-[#111111]">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{step.text}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  </div>
);
