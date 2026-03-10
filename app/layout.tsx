import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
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

export const metadata: Metadata = {
  title: "ZapLink — Gerador de Link WhatsApp",
  description:
    "Gere um link direto para conversa no WhatsApp com mensagem pré-definida e QR Code. Grátis, sem cadastro, instantâneo.",
  keywords: ["link whatsapp", "gerar link whatsapp", "criar link whatsapp", "link direto whatsapp"],
  openGraph: {
    title: "ZapLink — Gerador de Link WhatsApp",
    description: "Crie links diretos para WhatsApp com QR Code em segundos. 100% grátis.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${syne.variable} ${dmSans.variable}`}>
      <body
        className="font-[family-name:var(--font-dm)] bg-zap-bg text-zap-text min-h-screen overflow-x-hidden"
        style={{ backgroundColor: "#0A0E0B", color: "#E8F0EA" }}
      >
        {children}
      </body>
    </html>
  );
}
