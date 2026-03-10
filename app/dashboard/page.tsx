import { redirect } from "next/navigation";
import Link from "next/link";
import { createAdminClient, createServerClient } from "@/lib/supabase/server";
import Header from "../components/Header";
import Footer from "../components/Footer";
import DeleteLinkButton from "../components/DeleteLinkButton";
import CopyLinkButton from "../components/CopyLinkButton";
import EditLinkButton from "../components/EditLinkButton";

function formatPhone(phone: string) {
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
    month: "short",
    year: "numeric",
  });
}

export const metadata = { title: "Painel — GeraLinkZap" };

export default async function DashboardPage() {
  const admin = createAdminClient();

  // 1. Verificar sessão
  const supabase = await createServerClient();
  const {
    data: { user: sessionUser },
  } = await supabase.auth.getUser();
  if (!sessionUser) redirect("/auth/login");
  const user = { id: sessionUser.id, email: sessionUser.email ?? "" };

  // 2. Verificar se é Pro
  const { data: profileData } = await admin
    .from("profiles")
    .select("is_pro, pro_since")
    .eq("id", user.id)
    .maybeSingle();
  const isPro = profileData?.is_pro ?? false;
  const proSince = profileData?.pro_since ?? null;

  // 3. Buscar links do usuário
  const { data: links } = await admin
    .from("links")
    .select("id, slug, phone, message, clicks, created_at, expires_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const totalClicks = links?.reduce((acc, l) => acc + (l.clicks ?? 0), 0) ?? 0;
  const totalLinks = links?.length ?? 0;

  const border = "1px solid rgba(0,217,111,0.12)";
  const surface = "#111713";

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
            "radial-gradient(ellipse 80% 40% at 50% 0%, rgba(0,217,111,0.05) 0%, transparent 60%)",
        }}
      />

      <Header />

      {/* Conteúdo */}
      <main className="relative z-10 flex-1 max-w-4xl mx-auto w-full px-6 py-10">
        {/* Banner upgrade — só free */}
        {!isPro && (
          <div
            className="flex items-center justify-between gap-4 rounded-xl px-5 py-4 mb-8"
            style={{
              background: "rgba(0,217,111,0.05)",
              border: "1px solid rgba(0,217,111,0.15)",
            }}
          >
            <div className="flex items-center gap-3">
              <svg
                className="w-4 h-4 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#00D96F"
                strokeWidth="2"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <p className="text-sm" style={{ color: "#9EB3A4" }}>
                Você está no plano{" "}
                <span style={{ color: "#E8F0EA" }} className="font-semibold">
                  Free
                </span>
                . Algumas funcionalidades estão bloqueadas.
              </p>
            </div>
            <Link
              href="/pricing"
              className="font-syne font-bold text-xs px-4 py-2 rounded-lg shrink-0 transition-all hover:brightness-110"
              style={{ background: "#00D96F", color: "#0A0E0B" }}
            >
              Seja Pro →
            </Link>
          </div>
        )}

        <div className="flex items-start justify-between gap-4 mb-8">
          <div>
            <h1
              className="font-syne font-bold text-2xl mb-1"
              style={{ color: "#E8F0EA" }}
            >
              Meu painel
            </h1>
            <p className="text-sm" style={{ color: "#6B7D70" }}>
              {isPro ? (
                <>
                  <span style={{ color: "#00D96F" }}>Pro</span> desde{" "}
                  {proSince
                    ? new Date(proSince).toLocaleDateString("pt-BR", {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                      })
                    : "sempre"}
                </>
              ) : (
                "Plano gratuito"
              )}
            </p>
          </div>
        </div>

        {/* Stats resumidas */}
        <div className="grid grid-cols-2 gap-4 mb-10">
          {/* Links criados — visível para todos */}
          <div
            className="rounded-xl p-5"
            style={{ background: surface, border }}
          >
            <p
              className="text-3xl font-syne font-bold"
              style={{ color: "#00D96F" }}
            >
              {totalLinks.toLocaleString("pt-BR")}
            </p>
            <p className="text-xs mt-1" style={{ color: "#6B7D70" }}>
              Links criados
            </p>
          </div>

          {/* Cliques totais — bloqueado para free */}
          <div
            className="rounded-xl p-5 relative overflow-hidden"
            style={{ background: surface, border }}
          >
            <p
              className="text-3xl font-syne font-bold"
              style={{
                color: "#00D96F",
                filter: isPro ? "none" : "blur(8px)",
                userSelect: "none",
              }}
            >
              {totalClicks.toLocaleString("pt-BR")}
            </p>
            <p className="text-xs mt-1" style={{ color: "#6B7D70" }}>
              Cliques totais
            </p>
            {!isPro && (
              <Link
                href="/pricing"
                className="absolute inset-0 flex flex-col items-center justify-center gap-1 transition-opacity hover:opacity-90"
                style={{
                  background: "rgba(10,14,11,0.55)",
                  backdropFilter: "blur(2px)",
                }}
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#00D96F"
                  strokeWidth="2"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <span
                  className="font-syne font-bold text-xs"
                  style={{ color: "#00D96F" }}
                >
                  Pro
                </span>
              </Link>
            )}
          </div>
        </div>

        {/* Tabela de links */}
        <div className="rounded-2xl overflow-hidden" style={{ border }}>
          <div
            className="px-5 py-4 flex items-center justify-between border-b"
            style={{
              borderColor: "rgba(0,217,111,0.10)",
              backgroundColor: surface,
            }}
          >
            <h2
              className="font-syne font-semibold text-sm"
              style={{ color: "#E8F0EA" }}
            >
              Meus links encurtados
            </h2>
            <Link
              href="/"
              className="text-xs font-medium rounded-lg px-3 py-1.5 transition-colors hover:opacity-80"
              style={{
                background: "rgba(0,217,111,0.10)",
                border: "1px solid rgba(0,217,111,0.20)",
                color: "#00D96F",
              }}
            >
              + Criar link
            </Link>
          </div>

          {!links || links.length === 0 ? (
            <div
              className="px-5 py-12 text-center text-sm"
              style={{ backgroundColor: "#0D110F", color: "#6B7D70" }}
            >
              Você ainda não criou nenhum link enquanto estava logado.
              <br />
              <Link
                href="/"
                className="underline mt-2 inline-block"
                style={{ color: "#00D96F" }}
              >
                Criar meu primeiro link
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table
                className="w-full text-sm"
                style={{ backgroundColor: "#0D110F" }}
              >
                <thead>
                  <tr
                    style={{ borderBottom: "1px solid rgba(0,217,111,0.08)" }}
                  >
                    {["Slug", "Telefone", "Cliques", "Criado em", ""].map(
                      (h) => (
                        <th
                          key={h}
                          className="px-5 py-3 text-left font-medium text-xs"
                          style={{ color: "#6B7D70" }}
                        >
                          {h}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {links.map((link, i) => (
                    <tr
                      key={link.id}
                      style={{
                        borderBottom:
                          i < links.length - 1
                            ? "1px solid rgba(0,217,111,0.06)"
                            : "none",
                      }}
                    >
                      <td className="px-5 py-3">
                        <span
                          className="font-mono text-xs px-2 py-0.5 rounded"
                          style={{
                            background: "rgba(0,217,111,0.08)",
                            color: "#00D96F",
                          }}
                        >
                          /zap/{link.slug}
                        </span>
                      </td>
                      <td
                        className="px-5 py-3 font-mono text-xs"
                        style={{ color: "#9EB3A4" }}
                      >
                        {formatPhone(link.phone)}
                      </td>
                      <td
                        className="px-5 py-3 font-semibold"
                        style={{ color: "#E8F0EA" }}
                      >
                        {(link.clicks ?? 0).toLocaleString("pt-BR")}
                      </td>
                      <td
                        className="px-5 py-3 text-xs"
                        style={{ color: "#6B7D70" }}
                      >
                        {formatDate(link.created_at)}
                        {link.expires_at &&
                          (() => {
                            const exp = new Date(link.expires_at);
                            const now = new Date();
                            const expired = exp <= now;
                            const soonMs = 14 * 24 * 60 * 60 * 1000;
                            const soon =
                              !expired &&
                              exp.getTime() - now.getTime() < soonMs;
                            return (
                              <div
                                className="mt-0.5"
                                style={{
                                  color: expired
                                    ? "#ef4444"
                                    : soon
                                      ? "#f59e0b"
                                      : "#3A4A3F",
                                }}
                              >
                                {expired
                                  ? "Expirado"
                                  : `Expira ${formatDate(link.expires_at)}`}
                              </div>
                            );
                          })()}
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <CopyLinkButton slug={link.slug} />
                          <EditLinkButton
                            linkId={link.id}
                            phone={link.phone}
                            message={link.message ?? null}
                            slug={link.slug}
                            isPro={isPro}
                          />
                          {isPro ? (
                            <Link
                              href={`/stats/${link.slug}`}
                              className="text-xs px-2.5 py-1 rounded-lg transition-colors hover:opacity-80"
                              style={{
                                background: "rgba(0,217,111,0.08)",
                                border: "1px solid rgba(0,217,111,0.15)",
                                color: "#00D96F",
                              }}
                            >
                              Stats
                            </Link>
                          ) : (
                            <Link
                              href="/pricing"
                              className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg transition-colors hover:opacity-80"
                              title="Disponível no plano Pro"
                              style={{
                                background: "rgba(107,125,112,0.08)",
                                border: "1px solid rgba(107,125,112,0.15)",
                                color: "#3A4A3F",
                              }}
                            >
                              <svg
                                className="w-3 h-3"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                              >
                                <rect
                                  x="3"
                                  y="11"
                                  width="18"
                                  height="11"
                                  rx="2"
                                  ry="2"
                                />
                                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                              </svg>
                              Stats
                            </Link>
                          )}
                          <a
                            href={`https://wa.me/${link.phone}${link.message ? `?text=${encodeURIComponent(link.message)}` : ""}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs px-2.5 py-1 rounded-lg transition-colors hover:opacity-80"
                            style={{
                              background: "rgba(107,125,112,0.10)",
                              border: "1px solid rgba(107,125,112,0.20)",
                              color: "#9EB3A4",
                            }}
                          >
                            Testar
                          </a>
                          <DeleteLinkButton linkId={link.id} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
