# ZapLink — Gerador de Link WhatsApp

Next.js 15 + Tailwind CSS v4 + TypeScript

## Setup

```bash
npm install
npm run dev
```

Acesse http://localhost:3000

## Deploy na Vercel

```bash
npm i -g vercel
vercel
```

Ou arrasta a pasta no https://vercel.com/new — zero config.

## Stack

- **Next.js 15** (App Router + Turbopack)
- **Tailwind CSS v4** (com `@theme` tokens customizados)
- **TypeScript**
- **qrcode** (geração de QR Code no canvas, lazy-loaded)
- `next/font/google` para Syne + DM Sans (sem layout shift)

## Estrutura

```
app/
  layout.tsx          # Root layout com fontes e metadata SEO
  page.tsx            # Server component (composição)
  globals.css         # Tailwind v4 + tokens + keyframes
  components/
    Header.tsx
    Hero.tsx
    GeneratorCard.tsx  # Client component principal
    QRCodeDisplay.tsx  # Lazy-load do qrcode
    Toast.tsx
    StatsBar.tsx
    Footer.tsx
    BgGlow.tsx
    icons.tsx
```

## Fase 2 (próximos passos)

- [ ] Supabase para encurtamento de links (`/zap/seu-nome`)
- [ ] Dashboard de cliques e estatísticas
- [ ] Autenticação com Next Auth
- [ ] Plano premium com Stripe
