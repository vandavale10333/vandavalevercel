{
  "project": {
    "name": "Vanda Vale | Solicitadora",
    "type": "marketing_site_professional_services",
    "primary_goal": "Conversão (contactos + marcações de consulta) com confiança imediata e estética premium editorial.",
    "language": "pt-PT"
  },
  "brand_attributes": [
    "premium",
    "minimalista",
    "editorial",
    "confiável",
    "moderno",
    "muito espaço em branco",
    "jurídico claro e acessível"
  ],
  "inspiration_refs": {
    "style_notes": [
      "Websites de sociedades de advogados europeias: grelha editorial, tipografia serif para títulos, navegação discreta, CTAs claros.",
      "Header fixo com redução no scroll + leve blur (backdrop) para sensação premium.",
      "Secções com entrada suave (fade + translateY pequeno), sem exageros.",
      "Timeline elegante (4 passos) com linha vertical, nós discretos e cartões com borda fina."
    ],
    "web_refs": [
      {
        "title": "Law firm website design trends (2026)",
        "url": "https://www.paperstreet.com/blog/2026-law-firm-website-design-trends/"
      },
      {
        "title": "CSS Scroll-driven animations (Smashing Magazine)",
        "url": "https://www.smashingmagazine.com/2024/12/introduction-css-scroll-driven-animations/"
      },
      {
        "title": "shadcn timeline template reference", 
        "url": "https://shadcn.io/template/timdehof-shadcn-timeline"
      },
      {
        "title": "ReUI Timeline blocks", 
        "url": "https://reui.io/components/timeline"
      }
    ]
  },
  "identity_assets": {
    "logo": {
      "url": "https://customer-assets.emergentagent.com/job_159e9199-c406-4e3f-b7d3-92e91692b336/artifacts/6cs5quui_LOGO_Vanda.png",
      "usage": [
        "Header (altura 28–32px em mobile; 34–40px desktop)",
        "Footer (versão monocromática em preto ou vinho, conforme fundo)",
        "Favicon (monograma VV)"
      ]
    },
    "hero_photo": {
      "url": "https://customer-assets.emergentagent.com/job_159e9199-c406-4e3f-b7d3-92e91692b336/artifacts/kfor563o_fotoprofissional.jpg",
      "usage": "Hero (recorte vertical). Em desktop: coluna direita com moldura premium; em mobile: imagem acima do texto com aspect-ratio controlado."
    }
  },
  "palette": {
    "notes": [
      "Seguir paleta obrigatória do user. Sem fundos transparentes.",
      "Gradientes: evitar (marca premium). Se necessário, usar apenas overlay muito subtil (<=20% viewport) com cinza claro -> branco para separar secções."
    ],
    "colors": {
      "wine": "#8B1E2D",
      "black": "#111111",
      "white": "#FFFFFF",
      "gray_50": "#F5F5F5"
    },
    "semantic_tokens_css": {
      "location": "/app/frontend/src/index.css",
      "tokens": {
        "--background": "0 0% 100%",
        "--foreground": "0 0% 7%",
        "--card": "0 0% 100%",
        "--card-foreground": "0 0% 7%",
        "--muted": "0 0% 96%",
        "--muted-foreground": "0 0% 38%",
        "--border": "0 0% 90%",
        "--input": "0 0% 90%",
        "--primary": "350 64% 33%",
        "--primary-foreground": "0 0% 98%",
        "--secondary": "0 0% 96%",
        "--secondary-foreground": "0 0% 10%",
        "--accent": "350 64% 96%",
        "--accent-foreground": "350 64% 20%",
        "--ring": "350 64% 33%",
        "--destructive": "0 84% 60%",
        "--radius": "0.75rem"
      },
      "extra_css_custom_properties": {
        "--vv-wine": "#8B1E2D",
        "--vv-black": "#111111",
        "--vv-gray": "#F5F5F5",
        "--vv-shadow-sm": "0 1px 2px rgba(17,17,17,0.06)",
        "--vv-shadow-md": "0 10px 30px rgba(17,17,17,0.10)",
        "--vv-shadow-ring": "0 0 0 4px rgba(139,30,45,0.18)",
        "--vv-container": "72rem"
      }
    },
    "usage_rules": {
      "primary_actions": "Vinho (#8B1E2D) em botões primários e links-chave.",
      "text": "Texto principal em preto (#111111). Texto secundário em cinzas via tokens muted-foreground.",
      "surfaces": "Cards sempre em branco; secções alternam branco e cinza claro (#F5F5F5).",
      "borders": "Bordas finas (1px) em cinza claro; evitar sombras pesadas.",
      "focus": "Ring vinho com alpha (ver --vv-shadow-ring)."
    }
  },
  "typography": {
    "font_pairing": {
      "headings": "Playfair Display",
      "body": "Inter"
    },
    "google_fonts": {
      "imports": [
        "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&display=swap",
        "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap"
      ],
      "implementation": "Adicionar no public/index.html (CRA) ou via @import no index.css (preferível link no HTML para performance)."
    },
    "type_scale_tailwind": {
      "h1": "text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight",
      "h2": "text-base md:text-lg font-medium text-muted-foreground",
      "h3_section": "text-2xl sm:text-3xl font-semibold",
      "body": "text-sm sm:text-base leading-relaxed",
      "small": "text-xs sm:text-sm text-muted-foreground"
    },
    "font_classes": {
      "heading_class": "font-[\"Playfair Display\"]",
      "body_class": "font-[\"Inter\"]"
    }
  },
  "layout_grid": {
    "container": "mx-auto w-full max-w-[var(--vv-container)] px-4 sm:px-6 lg:px-8",
    "section_spacing": "py-14 sm:py-18 lg:py-24",
    "stack_spacing": "space-y-10 sm:space-y-12",
    "editorial_rule": "Usar grelha 12 colunas em desktop (Tailwind grid-cols-12) e 4 colunas em mobile (grid-cols-4). Evitar centralização global; alinhar texto à esquerda."
  },
  "components": {
    "component_path": {
      "shadcn_primary": "/app/frontend/src/components/ui/",
      "use_these": [
        "button.jsx",
        "card.jsx",
        "navigation-menu.jsx",
        "sheet.jsx",
        "breadcrumb.jsx",
        "accordion.jsx",
        "tabs.jsx",
        "dialog.jsx",
        "form.jsx",
        "input.jsx",
        "textarea.jsx",
        "select.jsx",
        "calendar.jsx",
        "popover.jsx",
        "badge.jsx",
        "separator.jsx",
        "pagination.jsx",
        "sonner.jsx"
      ]
    },
    "header_fixed": {
      "behavior": [
        "Header fixo (top-0) com transição suave de altura/padding ao fazer scroll (shrink).",
        "Aplicar backdrop-blur e fundo branco com opacidade (ex: bg-white/85) apenas quando scroll > 8px.",
        "CTA destacado no header: 'Marcar Consulta' (primário vinho).",
        "Em mobile: usar Sheet (menu hambúrguer) + CTA persistente."
      ],
      "tailwind": {
        "base": "fixed inset-x-0 top-0 z-50 border-b border-border bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60",
        "scrolled": "bg-white/92 shadow-[0_10px_30px_rgba(17,17,17,0.06)]",
        "inner": "mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8 max-w-[var(--vv-container)]",
        "inner_scrolled": "h-14"
      },
      "micro_interactions": [
        "Links: underline animado (background-size) ao hover.",
        "CTA: hover com leve elevação (shadow-sm -> shadow-md) e translateY -0.5.",
        "Scroll: reduzir altura do header com Framer Motion (useScroll + useTransform)."
      ],
      "data_testids": {
        "header": "site-header",
        "nav": "site-header-nav",
        "cta_book": "site-header-book-consultation-button",
        "cta_whatsapp": "site-header-whatsapp-link"
      }
    },
    "hero": {
      "layout": "Split-screen editorial. Em desktop: texto à esquerda (7/12) e foto à direita (5/12) com moldura e legenda discreta.",
      "content": [
        "H1: 'Solicitadoria em Leiria com rigor, clareza e foco em resultados.'",
        "Sub: promessa curta + prova (anos/áreas/atendimento nacional).",
        "CTAs: Marcar Consulta (primário) + WhatsApp (secundário outline).",
        "Trust row: 3 bullets (Resposta rápida, Transparência de honorários, Acompanhamento do início ao fim)."
      ],
      "motion": [
        "Entrada: stagger (texto -> CTAs -> trust row) com fade + y=12.",
        "Foto: fade-in + scale 0.98 -> 1.",
        "Respeitar prefers-reduced-motion."
      ],
      "tailwind": {
        "section": "pt-28 sm:pt-32",
        "grid": "grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center",
        "copy": "lg:col-span-7",
        "photo": "lg:col-span-5",
        "photo_frame": "relative overflow-hidden rounded-2xl border border-border bg-white shadow-[var(--vv-shadow-md)]",
        "photo_caption": "mt-3 text-xs text-muted-foreground"
      },
      "data_testids": {
        "primary_cta": "hero-book-consultation-button",
        "secondary_cta": "hero-whatsapp-button"
      }
    },
    "services_index_cards": {
      "section_name": "Como Posso Ajudar",
      "layout": "Cards grandes (bento editorial) com 2 colunas em tablet e 3 em desktop. Cada card com título, 1 linha de descrição e seta discreta.",
      "interaction": [
        "Card inteiro clicável (Link).",
        "Hover: borda vinho muito subtil + shadow-sm.",
        "Focus: ring vinho (acessível)."
      ],
      "tailwind": {
        "grid": "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
        "card": "group relative rounded-2xl border border-border bg-white p-6 shadow-[var(--vv-shadow-sm)] hover:shadow-[var(--vv-shadow-md)]",
        "title": "text-lg font-semibold tracking-tight",
        "desc": "mt-2 text-sm text-muted-foreground",
        "arrow": "mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--vv-wine)]"
      },
      "data_testids": {
        "services_grid": "services-index-grid",
        "service_card": "service-card"
      }
    },
    "service_detail_page": {
      "structure": [
        "Hero pequeno com breadcrumb + título + CTA lateral.",
        "Tabs (shadcn Tabs): 'Visão Geral', 'Documentação', 'Processo', 'FAQs'.",
        "Sidebar sticky (desktop): 'Marcar Consulta' + 'WhatsApp' + 'Ligar'.",
        "CTA final forte (Card grande) no fim da página."
      ],
      "components": [
        "breadcrumb.jsx",
        "tabs.jsx",
        "accordion.jsx",
        "card.jsx",
        "button.jsx",
        "separator.jsx"
      ],
      "data_testids": {
        "service_tabs": "service-detail-tabs",
        "service_faq": "service-detail-faq",
        "service_final_cta": "service-detail-final-cta"
      }
    },
    "timeline_como_funciona": {
      "note": "shadcn/ui não tem timeline nativa; criar componente local Timeline.jsx inspirado em shadcn template/ReUI (copy-paste) com Card + Badge + Separator.",
      "steps": [
        "1. Contacto inicial",
        "2. Análise do caso e proposta",
        "3. Preparação e submissão",
        "4. Acompanhamento até conclusão"
      ],
      "visual": "Linha vertical fina (border-l) com nós circulares vinho (8px) e cartões brancos alternados.",
      "tailwind": {
        "wrap": "relative",
        "line": "absolute left-4 top-0 h-full w-px bg-border",
        "item": "relative pl-12",
        "dot": "absolute left-[0.875rem] top-2 h-3 w-3 rounded-full bg-[var(--vv-wine)] ring-4 ring-[rgba(139,30,45,0.12)]",
        "card": "rounded-2xl border border-border bg-white p-6 shadow-[var(--vv-shadow-sm)]"
      },
      "motion": "Framer Motion: reveal por item com stagger; y=10; opacity 0->1.",
      "data_testids": {
        "timeline": "how-it-works-timeline",
        "timeline_step": "how-it-works-step"
      }
    },
    "porque_escolher": {
      "layout": "Secção em cinza claro com 6 itens (2 colunas mobile/tablet, 3 desktop). Ícones Lucide discretos (stroke 1.5) dentro de círculo com borda.",
      "tailwind": {
        "item": "rounded-2xl border border-border bg-white p-6",
        "icon_wrap": "flex h-10 w-10 items-center justify-center rounded-full border border-border bg-[var(--vv-gray)]",
        "title": "mt-4 text-base font-semibold",
        "desc": "mt-2 text-sm text-muted-foreground"
      },
      "data_testids": {
        "reasons-grid": "reasons-grid"
      }
    },
    "blog": {
      "list_page": [
        "Header editorial com pesquisa (Command) + categorias (Tabs ou Badge filters).",
        "Cards de artigo com imagem opcional (aspect-ratio) + categoria + data + título.",
        "Paginação (shadcn Pagination)."
      ],
      "article_page": [
        "Breadcrumb + título + meta.",
        "Conteúdo com largura de leitura (max-w-prose) e tipografia (prose).",
        "CTA final: 'Precisa de ajuda neste tema? Marque uma consulta.'"
      ],
      "components": [
        "command.jsx",
        "tabs.jsx",
        "badge.jsx",
        "card.jsx",
        "pagination.jsx",
        "breadcrumb.jsx"
      ],
      "data_testids": {
        "blog-search": "blog-search-input",
        "blog-category-filter": "blog-category-filter",
        "blog-article-card": "blog-article-card"
      }
    },
    "lead_capture_guides": {
      "pattern": "Lista de 5 guias com Card + botão 'Descarregar'. Ao clicar abre Dialog com formulário (nome/email/telefone) e consentimento RGPD.",
      "components": [
        "dialog.jsx",
        "form.jsx",
        "input.jsx",
        "checkbox.jsx",
        "button.jsx",
        "card.jsx"
      ],
      "data_testids": {
        "guides-grid": "guides-grid",
        "guide-download-button": "guide-download-button",
        "guide-lead-form": "guide-lead-form",
        "guide-lead-submit": "guide-lead-submit-button"
      }
    },
    "booking_flow": {
      "pattern": "Form multi-campo com validação (shadcn Form). Tipo (RadioGroup), data (Calendar + Popover), hora (Select), assunto (Textarea).",
      "components": [
        "form.jsx",
        "radio-group.jsx",
        "calendar.jsx",
        "popover.jsx",
        "select.jsx",
        "textarea.jsx",
        "button.jsx"
      ],
      "data_testids": {
        "booking-form": "booking-form",
        "booking-type": "booking-type-radio",
        "booking-date": "booking-date-picker",
        "booking-time": "booking-time-select",
        "booking-submit": "booking-submit-button"
      }
    },
    "contact_page": {
      "must_have": [
        "Mapa Google embed (Card) + dados (morada, horário, telefone, email).",
        "Form moderno com campos grandes e labels claras.",
        "Botões rápidos: WhatsApp e Ligar."
      ],
      "data_testids": {
        "contact-form": "contact-form",
        "contact-submit": "contact-submit-button",
        "contact-map": "contact-map-embed",
        "contact-whatsapp": "contact-whatsapp-link",
        "contact-call": "contact-call-link"
      }
    },
    "footer": {
      "layout": "Footer rico (3-4 colunas) em branco ou cinza claro, com newsletter (Input + Button), links legais, contactos e mini-CTA.",
      "components": [
        "input.jsx",
        "button.jsx",
        "separator.jsx"
      ],
      "data_testids": {
        "footer-newsletter": "footer-newsletter-form",
        "footer-newsletter-submit": "footer-newsletter-submit-button"
      }
    },
    "cookie_banner_rgpd": {
      "pattern": "Banner fixo em baixo (Card) com texto curto + botões 'Aceitar' e 'Rejeitar' com igual destaque + 'Definições'.",
      "compliance": [
        "Rejeitar visível ao lado de Aceitar (sem dark patterns).",
        "Preferências granulares (checkboxes) desmarcadas por defeito.",
        "Guardar escolha em localStorage/cookie."
      ],
      "components": [
        "card.jsx",
        "button.jsx",
        "dialog.jsx",
        "checkbox.jsx"
      ],
      "data_testids": {
        "cookie-banner": "cookie-banner",
        "cookie-accept": "cookie-accept-button",
        "cookie-reject": "cookie-reject-button",
        "cookie-settings": "cookie-settings-button"
      }
    },
    "floating_actions": {
      "whatsapp": {
        "position": "bottom-4 right-4 (mobile) / bottom-6 right-6 (desktop)",
        "style": "Botão circular vinho com ícone (Lucide MessageCircle) + tooltip 'WhatsApp'.",
        "data_testid": "floating-whatsapp-button"
      },
      "call": {
        "position": "bottom-4 left-4 (mobile) / bottom-6 left-6 (desktop)",
        "style": "Botão circular preto com ícone Phone + tooltip 'Ligar'.",
        "data_testid": "floating-call-button"
      }
    },
    "chatbot_widget": {
      "pattern": "Widget discreto no canto inferior (não competir com WhatsApp). Abrir Drawer ou Dialog com chat.",
      "components": [
        "drawer.jsx",
        "scroll-area.jsx",
        "input.jsx",
        "button.jsx"
      ],
      "data_testids": {
        "chatbot-open": "chatbot-open-button",
        "chatbot-panel": "chatbot-panel",
        "chatbot-input": "chatbot-input",
        "chatbot-send": "chatbot-send-button"
      },
      "note": "Se integração real não estiver pronta, marcar claramente como MOCKED no UI (ex: 'Assistente em fase beta')."
    }
  },
  "buttons": {
    "style": "Luxury / Elegant",
    "tokens": {
      "radius": "rounded-xl",
      "primary": "bg-[var(--vv-wine)] text-white hover:bg-[#7A1A27]",
      "secondary": "border border-[var(--vv-wine)] text-[var(--vv-wine)] hover:bg-[rgba(139,30,45,0.06)]",
      "ghost": "text-[var(--vv-wine)] hover:bg-[rgba(139,30,45,0.06)]",
      "press": "active:scale-[0.98]",
      "focus": "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[rgba(139,30,45,0.18)]"
    },
    "no_transition_all": true
  },
  "motion": {
    "library": "framer-motion",
    "principles": [
      "Movimento subtil e funcional (confiança).",
      "Usar durations 180–320ms; easing 'easeOut'.",
      "Stagger em listas (serviços, razões, artigos).",
      "Respeitar prefers-reduced-motion (desativar parallax/reveals)."
    ],
    "recommended_patterns": {
      "section_reveal": "opacity 0->1 + y 12->0 ao entrar no viewport (once).",
      "hover": "cards: shadow + border; buttons: shadow + translateY -0.5.",
      "header_scroll": "shrink + background opacity + shadow"
    }
  },
  "accessibility": {
    "requirements": [
      "Contraste WCAG AA (vinho em fundo branco ok; evitar texto vinho em cinza claro sem reforço).",
      "Focus states visíveis (ring vinho).",
      "Tamanhos touch >= 44px para botões flutuantes e CTAs.",
      "Labels explícitas em formulários (shadcn Label + Form).",
      "Breadcrumbs para orientação e SEO."
    ]
  },
  "seo_content": {
    "notes": [
      "Estrutura H1 único por página; H2 para secções.",
      "Copy em pt-PT, jurídico claro.",
      "CTAs consistentes no fim de cada página (Card CTA).",
      "Adicionar dados locais em Contactos (Leiria) e links para Google Maps."
    ]
  },
  "image_urls": [
    {
      "category": "brand",
      "description": "Logótipo VV com balança (fornecido)",
      "url": "https://customer-assets.emergentagent.com/job_159e9199-c406-4e3f-b7d3-92e91692b336/artifacts/6cs5quui_LOGO_Vanda.png"
    },
    {
      "category": "hero",
      "description": "Fotografia profissional da Vanda Vale (fornecida)",
      "url": "https://customer-assets.emergentagent.com/job_159e9199-c406-4e3f-b7d3-92e91692b336/artifacts/kfor563o_fotoprofissional.jpg"
    }
  ],
  "instructions_to_main_agent": [
    "Atualizar tokens de cor em /app/frontend/src/index.css para refletir vinho (#8B1E2D) como primary/ring e manter superfícies claras.",
    "Remover estilos default do CRA em App.css (App-header etc.) e substituir por estilos mínimos (não centralizar container).",
    "Implementar Header fixo com animação no scroll (Framer Motion) e menu mobile via Sheet.",
    "Criar componente Timeline.jsx local (não existe em shadcn) seguindo classes e motion acima.",
    "Garantir que TODOS os elementos interativos e informativos chave têm data-testid (kebab-case).",
    "Não usar fundos transparentes; cards sempre em branco; alternar secções com #F5F5F5.",
    "Cookie banner RGPD: incluir Aceitar + Rejeitar com igual destaque + Definições (Dialog).",
    "Chatbot widget: se backend/IA não estiver pronto, marcar como MOCKED explicitamente no UI."
  ],
  "general_ui_ux_design_guidelines_appendix": "<General UI UX Design Guidelines>  \n    - You must **not** apply universal transition. Eg: `transition: all`. This results in breaking transforms. Always add transitions for specific interactive elements like button, input excluding transforms\n    - You must **not** center align the app container, ie do not add `.App { text-align: center; }` in the css file. This disrupts the human natural reading flow of text\n   - NEVER: use AI assistant Emoji characters like`🤖🧠💭💡🔮🎯📚🎭🎬🎪🎉🎊🎁🎀🎂🍰🎈🎨🎰💰💵💳🏦💎🪙💸🤑📊📈📉💹🔢🏆🥇 etc for icons. Always use **FontAwesome cdn** or **lucid-react** library already installed in the package.json\n\n **GRADIENT RESTRICTION RULE**\nNEVER use dark/saturated gradient combos (e.g., purple/pink) on any UI element.  Prohibited gradients: blue-500 to purple 600, purple 500 to pink-500, green-500 to blue-500, red to pink etc\nNEVER use dark gradients for logo, testimonial, footer etc\nNEVER let gradients cover more than 20% of the viewport.\nNEVER apply gradients to text-heavy content or reading areas.\nNEVER use gradients on small UI elements (<100px width).\nNEVER stack multiple gradient layers in the same viewport.\n\n**ENFORCEMENT RULE:**\n    • Id gradient area exceeds 20% of viewport OR affects readability, **THEN** use solid colors\n\n**How and where to use:**\n   • Section backgrounds (not content backgrounds)\n   • Hero section header content. Eg: dark to light to dark color\n   • Decorative overlays and accent elements only\n   • Hero section with 2-3 mild color\n   • Gradients creation can be done for any angle say horizontal, vertical or diagonal\n\n- For AI chat, voice application, **do not use purple color. Use color like light green, ocean blue, peach orange etc**\n\n</Font Guidelines>\n\n- Every interaction needs micro-animations - hover states, transitions, parallax effects, and entrance animations. Static = dead. \n   \n- Use 2-3x more spacing than feels comfortable. Cramped designs look cheap.\n\n- Subtle grain textures, noise overlays, custom cursors, selection states, and loading animations: separates good from extraordinary.\n   \n- Before generating UI, infer the visual style from the problem statement (palette, contrast, mood, motion) and immediately instantiate it by setting global design tokens (primary, secondary/accent, background, foreground, ring, state colors), rather than relying on any library defaults. Don't make the background dark as a default step, always understand problem first and define colors accordingly\n    Eg: - if it implies playful/energetic, choose a colorful scheme\n           - if it implies monochrome/minimal, choose a black–white/neutral scheme\n\n**Component Reuse:**\n\t- Prioritize using pre-existing components from src/components/ui when applicable\n\t- Create new components that match the style and conventions of existing components when needed\n\t- Examine existing components to understand the project's component patterns before creating new ones\n\n**IMPORTANT**: Do not use HTML based component like dropdown, calendar, toast etc. You **MUST** always use `/app/frontend/src/components/ui/ ` only as a primary components as these are modern and stylish component\n\n**Best Practices:**\n\t- Use Shadcn/UI as the primary component library for consistency and accessibility\n\t- Import path: ./components/[component-name]\n\n**Export Conventions:**\n\t- Components MUST use named exports (export const ComponentName = ...)\n\t- Pages MUST use default exports (export default function PageName() {...})\n\n**Toasts:**\n  - Use `sonner` for toasts\"\n  - Sonner component are located in `/app/src/components/ui/sonner.tsx`\n\nUse 2–4 color gradients, subtle textures/noise overlays, or CSS-based noise to avoid flat visuals.\n</General UI UX Design Guidelines>"
}
