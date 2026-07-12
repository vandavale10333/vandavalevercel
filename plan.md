# plan.md — WEBSITE PREMIUM | VANDA VALE (React + FastAPI + MongoDB)

## 1. Objectives
- Entregar um website jurídico premium, rápido e orientado à conversão para **Vanda Vale | Solicitadora** (PT-PT), com conteúdo original e SEO completo.
- Implementar **core flows** fiáveis: (1) **marcação de consultas + email real de confirmação** e (2) **chatbot IA funcional**.
- Disponibilizar **blog SEO** (9 artigos iniciais), **FAQ**, **pesquisa**, **guias PDF com lead capture**, e **contactos** com formulários e integrações (Maps/WhatsApp).
- Preparar produção: **RGPD + cookies**, placeholders GA4/Pixel, sitemap/robots, schema.org, UI premium responsiva.

---

## 2. Implementation Steps

### Phase 1 — POC do Core (Isolado) 
**User stories (POC)**
1. Como utilizador, quero submeter uma marcação e receber um email real de confirmação.
2. Como utilizador, quero ver uma mensagem clara no ecrã se o email falhar e a marcação ficar registada.
3. Como utilizador, quero fazer uma pergunta no chatbot e obter uma resposta imediata e útil.
4. Como administradora, quero logs básicos para diagnosticar falhas de envio de email/LLM.
5. Como administradora, quero configurar chaves via `.env` sem alterar código.

**Steps**
- Websearch rápida de boas práticas: Resend/SendGrid (Python), rate limits, retry, templates; e padrões de prompt + segurança para chatbot jurídico.
- Obter **integration playbooks** (Resend/SendGrid + Emergent LLM).
- Criar **script único Python** (`poc_core.py`):
  - Envio de email (Resend/SendGrid) para destinatário de teste.
  - Chamada LLM (Emergent) com prompt base “assistente jurídico informativo (sem aconselhamento vinculativo)”.
  - Saídas normalizadas + tratamento de erros.
- Executar POC com chaves reais; iterar até: email entregue + resposta LLM consistente.
- Decisão final de provider de email (recomendado: **Resend**) e formato de template (texto + HTML simples).

**Exit criteria (POC)**
- Email real enviado com sucesso (pelo menos 3 tentativas consecutivas).
- Chatbot responde em PT-PT, com disclaimers e limites (sem inventar factos, sem promessas).

---

### Phase 2 — V1 App Development (MVP Premium, sem autenticação)
**User stories (V1)**
1. Como visitante, quero perceber em 5 segundos quem é a Vanda Vale e como posso marcar consulta.
2. Como visitante, quero explorar serviços e encontrar rapidamente o que preciso (menu + pesquisa).
3. Como visitante, quero marcar consulta (tipo/data/hora/assunto) e receber confirmação por email.
4. Como visitante, quero descarregar um guia gratuito após preencher nome/email/telefone.
5. Como visitante, quero falar no WhatsApp a partir de qualquer página (botão flutuante).

**Frontend (React + Tailwind + shadcn/ui + Framer Motion)**
- Setup UI premium: Playfair/Inter, paleta (#8B1E2D/#111/#FFF/#F5F5F5), componentes base, animações suaves.
- Layout: **header fixo** (Início/Sobre/Serviços/Blog/FAQ/Contactos + CTA “Marcar Consulta”), breadcrumbs.
- Páginas principais:
  - Início (Hero com foto + CTAs, Como posso ajudar, Como funciona, Porquê escolher, destaques SEO).
  - Sobre (bio real + credenciais + idiomas + presença online/presencial).
  - Serviços (listagem + 15 páginas individuais com CTA, FAQs por serviço).
  - Blog (categorias + 9 artigos iniciais, página artigo com schema).
  - Guias (landing + modal/form lead capture + download).
  - FAQ (acordeão).
  - Contactos (form + mapa + horários + links + WhatsApp).
  - Marcar Consulta (flow dedicado).
  - RGPD: Política de Privacidade + Cookies/Consentimento.
- Componentes conversão: CTA final em todas as páginas, botão ligar, WhatsApp flutuante, newsletter.
- SEO no React: `react-helmet-async` (meta/OG), JSON-LD por página.

**Backend (FastAPI + MongoDB)**
- Modelos/coleções: `bookings`, `contacts`, `newsletter`, `guides_leads`, `blog_posts` (seed), `faq` (seed).
- Endpoints:
  - `POST /api/bookings` (validações + grava + dispara email)
  - `POST /api/contact` 
  - `POST /api/newsletter`
  - `POST /api/guides/lead` + `GET /api/guides/{slug}/download`
  - `GET /api/search?q=` (serviços + blog + FAQs)
  - `POST /api/chat` (LLM)
- Integração email (Resend/SendGrid) com templates + retries leves.
- PDFs (reportlab): gerar 5 guias originais e servir ficheiros.
- Config `.env`: email provider keys, GA/Pixel placeholders, base URL.

**Data/content**
- Escrever conteúdo original PT-PT para: home, sobre, 15 serviços, FAQs, CTAs, 9 artigos, 5 guias PDF.
- Garantir linguagem jurídica clara + disclaimers (informativo, não substitui consulta).

**Testing (fim da Phase 2)**
- 1 ronda E2E: navegação, formulários, marcação+email, chatbot, download guias, pesquisa, responsivo.

---

### Phase 3 — Hardening + SEO/Compliance + Conteúdo final
**User stories (Hardening)**
1. Como visitante, quero o site rápido e estável no mobile.
2. Como visitante, quero consentir/rejeitar cookies e ver isso respeitado.
3. Como visitante, quero ver snippets ricos (FAQ/Articles) bem formatados.
4. Como administradora, quero conseguir editar conteúdos (seed/DB) sem quebrar o site.
5. Como administradora, quero métricas preparadas para GA4/Pixel.

**Steps**
- SEO técnico: sitemap/robots, canonical, schema (LegalService/Person/FAQ/Article/BreadcrumbList), URLs amigáveis.
- Performance: compressão imagens, lazy loading, code-splitting, caching simples.
- RGPD: textos finais, consent mode básico (guardado em localStorage) + bloqueio scripts de tracking sem consentimento.
- Robustez: validações, mensagens de erro, logs, rate-limit leve no chat.
- Testes E2E adicionais (regressão): marcação, email, chatbot, guias, pesquisa.

---

### Phase 4 — Produção/Deploy + Polimento
**User stories (Deploy)**
1. Como administradora, quero configurar variáveis de ambiente sem tocar no código.
2. Como administradora, quero ter um domínio pronto e HTTPS.
3. Como administradora, quero receber leads com fiabilidade (sem perdas).
4. Como visitante, quero uma experiência visual premium consistente.
5. Como administradora, quero uma checklist final antes de publicar.

**Steps**
- Deploy backend + frontend (configurar base URLs), configurar SMTP/provider (Resend/SendGrid).
- Checklist final: links, SEO, formulários, emails, PDFs, 404/redirects, mobile.

---

## 3. Next Actions
- Escolher provider de email (Resend recomendado) e **fornecer API key** + email remetente autorizado.
- Confirmar emails de teste para POC (destinatário) e assunto/template preferido.
- Confirmar se o “Marcar Consulta” deve bloquear horas indisponíveis (agenda simples) ou apenas aceitar pedidos.
- Autorizar geração dos **5 PDFs** com conteúdos (posso avançar com texto informativo + checklist).

---

## 4. Success Criteria
- Core: marcação grava em MongoDB + email real enviado; chatbot responde em PT-PT com qualidade e segurança.
- Conversão: CTAs presentes, WhatsApp/ligações funcionais, formulários com feedback claro.
- Conteúdo: zero lorem ipsum, textos originais e otimizados, 15 serviços + 9 artigos + 5 guias.
- SEO: meta/OG + schema por tipo, sitemap/robots, breadcrumbs, URLs amigáveis.
- Produção: responsivo, rápido, RGPD/cookies, placeholders GA/Pixel prontos, sem erros críticos em testes E2E.
---
## STATUS (atualizado)
- Phase 1 (POC): CONCLUÍDA — email Resend validado; chatbot LLM (gpt-5.4) agora funcional após carregamento de saldo.
- Phase 2 (V1 App): CONCLUÍDA — todas as páginas, formulários, marcações+email, guias PDF, blog, FAQ, pesquisa, cookie banner RGPD, chatbot IA, SEO (meta/OG/schema/sitemap/robots).
- Testes E2E (iteration_1): 100% backend (14/14), 100% frontend/integração. Zero bugs.
- Próximos passos possíveis (Phase 3/4): domínio final no sitemap/robots, verificação de domínio no Resend para envio a qualquer cliente, IDs GA4/Meta Pixel reais, deploy.
