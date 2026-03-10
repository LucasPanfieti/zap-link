import Link from "next/link";
import { WhatsAppIcon } from "@/app/components/icons";

export default function ZapNotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      style={{ backgroundColor: "#0A0E0B", color: "#E8F0EA" }}
    >
      {/* Glow de fundo */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(0,217,111,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-md flex flex-col items-center gap-6">
        {/* Ícone */}
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center"
          style={{
            background: "rgba(0,217,111,0.08)",
            border: "1px solid rgba(0,217,111,0.2)",
            boxShadow: "0 0 40px rgba(0,217,111,0.1)",
          }}
        >
          <WhatsAppIcon className="w-10 h-10 fill-zap-green opacity-50" />
        </div>

        {/* Código */}
        <p
          className="font-syne font-extrabold"
          style={{
            fontSize: "clamp(4rem, 15vw, 6rem)",
            color: "#00D96F",
            lineHeight: 1,
          }}
        >
          404
        </p>

        {/* Mensagem */}
        <h1
          className="font-syne font-bold text-2xl leading-tight"
          style={{ color: "#E8F0EA" }}
        >
          Link não encontrado
        </h1>
        <p style={{ color: "#6B7D70" }} className="text-sm leading-relaxed">
          Este link GeraLinkZap não existe ou pode ter expirado.
          <br />
          Verifique se o endereço está correto.
        </p>

        {/* CTA */}
        <Link
          href="/"
          className="mt-2 inline-flex items-center gap-2 rounded-full px-8 py-3 font-syne font-bold text-sm transition-transform active:scale-95"
          style={{
            background: "#00D96F",
            color: "#0A0E0B",
            boxShadow: "0 0 24px rgba(0,217,111,0.35)",
          }}
        >
          <WhatsAppIcon className="w-4 h-4 fill-zap-bg" />
          Criar novo link
        </Link>
      </div>
    </div>
  );
}
