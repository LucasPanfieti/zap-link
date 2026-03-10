import Link from "next/link";
import { WhatsAppIcon } from "@/app/components/icons";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";

export default function ObrigadoPage() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "#0A0E0B", color: "#E8F0EA" }}
    >
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 40%, rgba(0,217,111,0.08) 0%, transparent 70%)",
        }}
      />

      <Header minimal />

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12 text-center">
        <div className="max-w-sm flex flex-col items-center gap-6">
          {/* Ícone de sucesso */}
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center"
            style={{
              background: "rgba(0,217,111,0.10)",
              border: "1px solid rgba(0,217,111,0.25)",
              boxShadow: "0 0 48px rgba(0,217,111,0.12)",
            }}
          >
            <svg
              className="w-10 h-10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#00D96F"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          <div>
            <h1
              className="font-syne font-extrabold text-2xl mb-2"
              style={{ color: "#E8F0EA" }}
            >
              Pagamento confirmado!
            </h1>
            <p className="text-sm leading-relaxed" style={{ color: "#6B7D70" }}>
              Sua conta <span style={{ color: "#00D96F" }}>Pro</span> foi
              criada. Acesse seu painel com o e-mail que você usou no checkout —
              enviamos um link de acesso.
            </p>
          </div>

          {/* Instruções */}
          <div
            className="w-full rounded-2xl p-5 flex flex-col gap-3 text-left"
            style={{
              background: "#111713",
              border: "1px solid rgba(0,217,111,0.15)",
            }}
          >
            {[
              "Verifique sua caixa de entrada (ou spam).",
              "Clique no link enviado pelo GeraLinkZap.",
              "Você será redirecionado direto para o painel.",
            ].map((step, i) => (
              <div key={i} className="flex items-start gap-3 text-sm">
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-syne font-bold shrink-0 mt-0.5"
                  style={{
                    background: "rgba(0,217,111,0.12)",
                    color: "#00D96F",
                  }}
                >
                  {i + 1}
                </span>
                <span style={{ color: "#6B7D70" }}>{step}</span>
              </div>
            ))}
          </div>

          <Link
            href="/auth/login"
            className="w-full flex items-center justify-center gap-2 rounded-xl py-3.5 font-syne font-bold text-sm transition-transform active:scale-95"
            style={{ background: "#00D96F", color: "#0A0E0B" }}
          >
            <WhatsAppIcon className="w-4 h-4 fill-zap-bg" />
            Ir para o login
          </Link>

          <Link href="/" className="text-xs" style={{ color: "#4D5E52" }}>
            Voltar para a home
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
