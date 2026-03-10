import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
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

const siteUrl = "https://zap-link.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "ZapLink — Gerador de Link WhatsApp Grátis",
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
    title: "ZapLink — Gerador de Link WhatsApp Grátis",
    description:
      "Crie links diretos para WhatsApp com QR Code em segundos. 100% grátis, sem cadastro.",
    type: "website",
    url: siteUrl,
    siteName: "ZapLink",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZapLink — Gerador de Link WhatsApp Grátis",
    description:
      "Crie links diretos para WhatsApp com QR Code em segundos. 100% grátis.",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "ZapLink",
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
      name: "O que é um link direto para WhatsApp?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "É um link no formato wa.me/número que abre uma conversa direto no WhatsApp, sem precisar salvar o contato.",
      },
    },
    {
      "@type": "Question",
      name: "Como gerar um link para WhatsApp com mensagem?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Preencha o número e a mensagem desejada no formulário e clique em Gerar Link. O link vai incluir sua mensagem pré-definida automaticamente.",
      },
    },
    {
      "@type": "Question",
      name: "Precisa pagar ou criar conta?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Não. O ZapLink é 100% gratuito e não exige cadastro.",
      },
    },
    {
      "@type": "Question",
      name: "Funciona para WhatsApp Business?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sim! O link gerado funciona tanto para números pessoais quanto para o WhatsApp Business.",
      },
    },
    {
      "@type": "Question",
      name: "O link gerado expira?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Não. Os links wa.me são permanentes e não expiram.",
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
        className="font-[family-name:var(--font-dm)] bg-zap-bg text-zap-text min-h-screen overflow-x-hidden"
        style={{ backgroundColor: "#0A0E0B", color: "#E8F0EA" }}
      >
        {children}
      </body>
    </html>
  );
}
