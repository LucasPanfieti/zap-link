import type { Metadata } from "next";
import { Syne, DM_Sans, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const siteUrl = "https://zap-link.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "GeraLinkZap — Gerador de Link WhatsApp Grátis",
  description:
    "Gere um link direto para conversa no WhatsApp com mensagem pré-definida e QR Code. 100% grátis, sem cadastro, sem instalar nada. Crie agora em segundos!",
  keywords: [
    "link whatsapp",
    "gerar link whatsapp",
    "criar link whatsapp",
    "link direto whatsapp",
    "whatsapp link gerador",
    "qr code whatsapp",
    "link wa.me",
    "encurtador whatsapp",
  ],
  alternates: { canonical: siteUrl },
  openGraph: {
    title: "GeraLinkZap — Gerador de Link WhatsApp Grátis",
    description:
      "Crie links diretos para WhatsApp com QR Code em segundos. 100% grátis, sem cadastro.",
    type: "website",
    url: siteUrl,
    siteName: "GeraLinkZap",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "GeraLinkZap — Gerador de Link WhatsApp Grátis",
    description:
      "Crie links diretos para WhatsApp com QR Code em segundos. 100% grátis.",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "GeraLinkZap",
  url: siteUrl,
  description:
    "Gerador gratuito de link direto para WhatsApp com mensagem pré-definida e QR Code.",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "All",
  offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "O que é o GeraLinkZap?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "É uma ferramenta para gerar links diretos para WhatsApp com mensagem pré-definida e QR Code. No plano gratuito, funciona sem cadastro. Com o plano Pro, você cria links curtos personalizados com painel e estatísticas.",
      },
    },
    {
      "@type": "Question",
      name: "Preciso criar uma conta para usar?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Para gerar links wa.me e QR Codes, não. Para criar links curtos e acessar o painel, você precisa de uma conta gratuita.",
      },
    },
    {
      "@type": "Question",
      name: "Qual a diferença entre o plano Free e o Pro?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "O Free permite criar 1 link curto. O Pro (R$19 único, vitalício) desbloqueia links ilimitados, slug personalizado, painel com estatísticas, links sem expiração e suporte prioritário.",
      },
    },
    {
      "@type": "Question",
      name: "Os links curtos expiram?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sim, no plano Free os links expiram após 90 dias. No plano Pro, todos os links são permanentes e nunca expiram.",
      },
    },
    {
      "@type": "Question",
      name: "O pagamento do Pro é recorrente?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Não. Você paga R$19 uma única vez e tem acesso vitalício ao GeraLinkZap Pro. Sem assinatura, sem renovação automática.",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${syne.variable} ${dmSans.variable}`}>
      <head>
        <Script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Script
          id="faq-json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </head>
      <body
        className={`${spaceGrotesk.variable} font-[family-name:var(--font-dm)] bg-zap-bg text-zap-text min-h-screen overflow-x-hidden`}
        style={{ backgroundColor: "#0A0E0B", color: "#E8F0EA" }}
      >
        {children}
      </body>
    </html>
  );
}
