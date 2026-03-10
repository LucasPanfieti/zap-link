import { notFound } from "next/navigation";
import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/server";
import { WhatsAppIcon } from "@/app/components/icons";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: `Stats · /zap/${slug} — GeraLinkZap` };
}

function formatPhone(phone: string) {
  // phone stored as 5511999999999 — format for display
  const local = phone.startsWith("55") ? phone.slice(2) : phone;
  if (local.length === 11)
    return local.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
  if (local.length === 10)
    return local.replace(/^(\d{2})(\d{4})(\d{4})$/, "($1) $2-$3");
  return phone;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default async function StatsPage({ params }: Props) {
  const { slug } = await params;

  if (!/^[a-z0-9_-]{1,30}$/i.test(slug)) notFound();

  const supabase = createAdminClient();

  const { data } = await supabase
    .from("links")
    .select("slug, phone, message, clicks, created_at")
    .eq("slug", slug)
    .maybeSingle();

  if (!data) notFound();

  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL ?? "https://zap-link.vercel.app";
  const shortUrl = `${baseUrl}/zap/${data.slug}`;

  const waUrl = data.message
    ? `https://wa.me/${data.phone}?text=${encodeURIComponent(data.message)}`
    : `https://wa.me/${data.phone}`;

  const border = "1px solid rgba(0,217,111,0.15)";

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "#0A0E0B", color: "#E8F0EA" }}
    >
      {/* Glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 20%, rgba(0,217,111,0.07) 0%, transparent 65%)",
        }}
      />

      <Header />

      <main className="relative z-10 flex-1 max-w-lg mx-auto w-full px-5 py-10 flex flex-col gap-5">
        {/* Breadcrumb */}
        <div
          className="flex items-center gap-1.5 text-xs"
          style={{ color: "#3A4A3F" }}
        >
          <Link href="/" className="hover:text-[#00D96F] transition-colors">
            GeraLinkZap
          </Link>
          <span>/</span>
          <span>stats</span>
          <span>/</span>
          <span style={{ color: "#00D96F" }}>{data.slug}</span>
        </div>

        {/* Page title */}
        <div className="flex items-center gap-3">
          <div
            className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
            style={{
              background: "rgba(0,217,111,0.10)",
              border: "1px solid rgba(0,217,111,0.22)",
              boxShadow: "0 0 20px rgba(0,217,111,0.08)",
            }}
          >
            <WhatsAppIcon className="w-5 h-5 fill-zap-green" />
          </div>
          <div>
            <h1
              className="font-space font-bold text-xl leading-tight"
              style={{ color: "#E8F0EA" }}
            >
              Estatísticas
            </h1>
            <p
              className="text-xs font-mono mt-0.5"
              style={{ color: "#00D96F" }}
            >
              /zap/{data.slug}
            </p>
          </div>
        </div>

        {/* Clicks — destaque */}
        <div
          className="rounded-2xl p-7 flex flex-col items-center gap-1"
          style={{
            background: "#111713",
            border,
            boxShadow: "0 0 40px rgba(0,217,111,0.05)",
          }}
        >
          <p
            className="text-xs font-medium tracking-wide uppercase"
            style={{ color: "#6B7D70" }}
          >
            Total de cliques
          </p>
          <p
            className="font-space font-bold"
            style={{
              fontSize: "clamp(3.5rem, 14vw, 5.5rem)",
              color: "#00D96F",
              lineHeight: 1,
              textShadow: "0 0 40px rgba(0,217,111,0.35)",
            }}
          >
            {data.clicks.toLocaleString("pt-BR")}
          </p>
          <p className="text-xs mt-1" style={{ color: "#3A4A3F" }}>
            desde {formatDate(data.created_at)}
          </p>
        </div>

        {/* Detalhes */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{ background: "#111713", border }}
        >
          {/* Short URL */}
          <div className="flex items-center justify-between px-5 py-4 gap-4">
            <span className="text-xs shrink-0" style={{ color: "#6B7D70" }}>
              Link curto
            </span>
            <a
              href={shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-mono hover:underline truncate"
              style={{ color: "#00D96F" }}
            >
              {shortUrl.replace(/^https?:\/\//, "")}
            </a>
          </div>

          {/* Número */}
          <div
            className="flex items-center justify-between px-5 py-4 gap-4"
            style={{ borderTop: "1px solid rgba(0,217,111,0.08)" }}
          >
            <span className="text-xs shrink-0" style={{ color: "#6B7D70" }}>
              Número
            </span>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-mono hover:text-[#00D96F] transition-colors"
              style={{ color: "#E8F0EA" }}
            >
              +55 {formatPhone(data.phone)}
            </a>
          </div>

          {/* Mensagem */}
          <div
            className="flex items-start justify-between gap-4 px-5 py-4"
            style={{ borderTop: "1px solid rgba(0,217,111,0.08)" }}
          >
            <span
              className="text-xs shrink-0 pt-0.5"
              style={{ color: "#6B7D70" }}
            >
              Mensagem
            </span>
            {data.message ? (
              <p
                className="text-sm text-right leading-relaxed"
                style={{ color: "#E8F0EA" }}
              >
                {data.message}
              </p>
            ) : (
              <span className="text-sm italic" style={{ color: "#3A4A3F" }}>
                sem mensagem
              </span>
            )}
          </div>
        </div>

        {/* Ações */}
        <div className="flex gap-3">
          <Link
            href="/"
            className="flex-1 flex items-center justify-center rounded-xl py-3 font-space font-bold text-sm transition-all active:scale-95 hover:brightness-110"
            style={{
              background: "rgba(0,217,111,0.08)",
              border,
              color: "#00D96F",
            }}
          >
            Criar novo link
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 rounded-xl py-3 font-space font-bold text-sm transition-all active:scale-95 hover:brightness-110"
            style={{ background: "#00D96F", color: "#0A0E0B" }}
          >
            <WhatsAppIcon className="w-4 h-4 fill-zap-bg" />
            Abrir WhatsApp
          </a>
        </div>

        {/* Nota premium futura */}
        <div
          className="rounded-xl px-5 py-4 text-xs text-center leading-relaxed"
          style={{
            background: "rgba(0,217,111,0.03)",
            border: "1px dashed rgba(0,217,111,0.12)",
            color: "#3A4A3F",
          }}
        >
          Em breve: histórico de cliques por dia, origem e dispositivo com o
          plano <span style={{ color: "#00D96F" }}>GeraLinkZap Pro</span>.
        </div>
      </main>
      <Footer />
    </div>
  );
}
