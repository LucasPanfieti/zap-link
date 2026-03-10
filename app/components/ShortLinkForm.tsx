"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import { BoltIcon, ShareIcon } from "./icons";
import Toast from "./Toast";

interface SuccessData {
  slug: string;
  shortUrl: string;
}

type UserStatus =
  | { ready: false }
  | { ready: true; authenticated: false }
  | { ready: true; authenticated: true; isPro: boolean; linksCount: number };

function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length > 10)
    return digits.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
  if (digits.length > 6)
    return digits.replace(/^(\d{2})(\d{4})(\d+)$/, "($1) $2-$3");
  if (digits.length > 2) return digits.replace(/^(\d{2})(\d+)$/, "($1) $2");
  return digits;
}

export default function ShortLinkForm() {
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [customSlug, setCustomSlug] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<SuccessData | null>(null);
  const [copyLabel, setCopyLabel] = useState("COPIAR");
  const [toast, setToast] = useState<{
    msg: string;
    warn?: boolean;
    key: number;
  } | null>(null);
  const [userStatus, setUserStatus] = useState<UserStatus>({ ready: false });

  useEffect(() => {
    fetch("/api/links")
      .then((r) => r.json())
      .then((data) => {
        if (!data.authenticated) {
          setUserStatus({ ready: true, authenticated: false });
        } else {
          setUserStatus({
            ready: true,
            authenticated: true,
            isPro: data.isPro,
            linksCount: data.linksCount,
          });
        }
      })
      .catch(() => setUserStatus({ ready: true, authenticated: false }));
  }, []);

  const showToast = useCallback((msg: string, warn = false) => {
    setToast((t) => ({ msg, warn, key: (t?.key ?? 0) + 1 }));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const digits = phone.replace(/\D/g, "");
    if (!digits || digits.length < 10) {
      showToast("⚠️ Informe um número válido com DDD!", true);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: digits,
          message,
          slug: customSlug || undefined,
        }),
      });

      const json = await res.json();

      if (!res.ok) {
        showToast(`⚠️ ${json.error ?? "Erro desconhecido."}`, true);
        return;
      }

      setSuccess(json as SuccessData);
      // Atualizar contador de links
      setUserStatus((prev) =>
        prev.ready && prev.authenticated
          ? { ...prev, linksCount: prev.linksCount + 1 }
          : prev,
      );
    } catch {
      showToast("⚠️ Falha de conexão. Tente novamente.", true);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!success) return;
    try {
      await navigator.clipboard.writeText(success.shortUrl);
      setCopyLabel("COPIADO!");
      showToast("✓ Link copiado!");
      setTimeout(() => setCopyLabel("COPIAR"), 2000);
    } catch {
      showToast("⚠️ Não foi possível copiar.", true);
    }
  };

  const handleReset = () => {
    setSuccess(null);
    setPhone("");
    setMessage("");
    setCustomSlug("");
    setCopyLabel("COPIAR");
  };

  const border = "1px solid rgba(0,217,111,0.18)";
  const isPro =
    userStatus.ready && userStatus.authenticated ? userStatus.isPro : false;
  const linksCount =
    userStatus.ready && userStatus.authenticated ? userStatus.linksCount : 0;

  // ── Carregando ──────────────────────────────────────────────
  if (!userStatus.ready) {
    return (
      <div
        className="w-full max-w-lg mx-auto rounded-2xl p-8 flex items-center justify-center h-40"
        style={{ background: "#111713", border }}
      >
        <span
          className="w-5 h-5 rounded-full border-2 border-t-transparent animate-spin"
          style={{ borderColor: "#00D96F", borderTopColor: "transparent" }}
        />
      </div>
    );
  }

  // ── Não autenticado ──────────────────────────────────────────
  if (!userStatus.authenticated) {
    return (
      <div
        className="w-full max-w-lg mx-auto rounded-2xl p-8 flex flex-col items-center gap-5 text-center"
        style={{ background: "#111713", border }}
      >
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{
            background: "rgba(0,217,111,0.08)",
            border: "1px solid rgba(0,217,111,0.18)",
          }}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#00D96F"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </div>
        <div>
          <h3
            className="font-syne font-bold text-base mb-1"
            style={{ color: "#E8F0EA" }}
          >
            Faça login para encurtar links
          </h3>
          <p className="text-sm" style={{ color: "#6B7D70" }}>
            Crie uma conta grátis e ganhe 1 link curto. Upgrade para <span style={{ color: "#00D96F" }}>Pro</span> e tenha
            links ilimitados.
          </p>
        </div>
        <Link
          href="/auth/login"
          className="w-full flex items-center justify-center gap-2 rounded-xl py-3 font-syne font-bold text-sm"
          style={{ background: "#00D96F", color: "#0A0E0B" }}
        >
          Entrar / Criar conta →
        </Link>
      </div>
    );
  }

  // ── Limite free atingido ─────────────────────────────────────
  if (!isPro && linksCount >= 1) {
    return (
      <div
        className="w-full max-w-lg mx-auto rounded-2xl p-8 flex flex-col items-center gap-5 text-center"
        style={{ background: "#111713", border }}
      >
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{
            background: "rgba(0,217,111,0.08)",
            border: "1px solid rgba(0,217,111,0.18)",
          }}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#00D96F"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        </div>
        <div>
          <h3
            className="font-syne font-bold text-base mb-1"
            style={{ color: "#E8F0EA" }}
          >
            Limite de 1 link atingido
          </h3>
          <p className="text-sm" style={{ color: "#6B7D70" }}>
            No plano Gratuito você pode criar 1 link curto. Faça upgrade para
            <span style={{ color: "#00D96F" }}>Pro</span> e tenha links ilimitados + slug personalizado.
          </p>
        </div>
        <Link
          href="/#pro"
          className="w-full flex items-center justify-center gap-2 rounded-xl py-3 font-syne font-bold text-sm"
          style={{ background: "#00D96F", color: "#0A0E0B" }}
        >
          Ver plano Pro — R$19 vitalício →
        </Link>
        <Link
          href="/dashboard"
          className="text-xs"
          style={{ color: "#6B7D70" }}
        >
          Ver meus links →
        </Link>
      </div>
    );
  }

  // ── Estado de sucesso ─────────────────────────────────────────
  if (success) {
    return (
      <div
        className="w-full max-w-lg mx-auto rounded-2xl p-8 flex flex-col gap-6"
        style={{
          background: "#111713",
          border,
          boxShadow: "0 0 40px rgba(0,217,111,0.06)",
        }}
      >
        {/* Header de sucesso */}
        <div className="flex flex-col items-center gap-3 text-center">
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center"
            style={{
              background: "rgba(0,217,111,0.12)",
              border: "1px solid rgba(0,217,111,0.25)",
            }}
          >
            <svg
              className="w-7 h-7"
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
          <h2
            className="font-syne font-bold text-xl"
            style={{ color: "#E8F0EA" }}
          >
            Link criado com sucesso!
          </h2>
          <p className="text-sm" style={{ color: "#6B7D70" }}>
            Compartilhe o link abaixo. Quem acessá-lo será redirecionado direto
            para o seu WhatsApp.
          </p>
        </div>

        {/* URL curta */}
        <div
          className="flex items-center gap-2 rounded-xl px-4 py-3"
          style={{
            background: "#161C18",
            border: "1px solid rgba(0,217,111,0.12)",
          }}
        >
          <span
            className="flex-1 truncate text-sm font-mono"
            style={{ color: "#00D96F" }}
          >
            {success.shortUrl}
          </span>
          <button
            onClick={handleCopy}
            className="shrink-0 rounded-lg px-4 py-1.5 font-syne font-bold text-xs transition-transform active:scale-95"
            style={{ background: "#00D96F", color: "#0A0E0B" }}
          >
            {copyLabel}
          </button>
        </div>

        {/* Slug badge */}
        <p className="text-xs text-center" style={{ color: "#4D5E52" }}>
          Slug:{" "}
          <span
            className="font-mono px-2 py-0.5 rounded-full"
            style={{ background: "rgba(0,217,111,0.08)", color: "#00D96F" }}
          >
            {success.slug}
          </span>
        </p>

        {/* Ações */}
        <div className="flex flex-col gap-2">
          <div className="flex gap-3">
            <button
              onClick={handleReset}
              className="flex-1 rounded-xl py-3 font-syne font-bold text-sm transition-transform active:scale-95"
              style={{
                background: "rgba(0,217,111,0.08)",
                border: "1px solid rgba(0,217,111,0.15)",
                color: "#00D96F",
              }}
            >
              Criar outro
            </button>
            <a
              href={success.shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 rounded-xl py-3 font-syne font-bold text-sm transition-transform active:scale-95"
              style={{ background: "#00D96F", color: "#0A0E0B" }}
            >
              <ShareIcon className="w-4 h-4" />
              Testar link
            </a>
          </div>
          <Link
            href={`/stats/${success.slug}`}
            className="w-full flex items-center justify-center gap-2 rounded-xl py-2.5 font-syne font-bold text-xs transition-transform active:scale-95"
            style={{
              background: "rgba(0,217,111,0.04)",
              border: "1px dashed rgba(0,217,111,0.2)",
              color: "#6B7D70",
            }}
          >
            📊 Ver estatísticas de cliques
          </Link>
        </div>

        {toast && (
          <Toast key={toast.key} message={toast.msg} warn={toast.warn} />
        )}
      </div>
    );
  }

  // ── Formulário ───────────────────────────────────────────────
  return (
    <div
      className="w-full max-w-lg mx-auto rounded-2xl p-8"
      style={{
        background: "#111713",
        border,
        boxShadow: "0 0 40px rgba(0,217,111,0.06)",
      }}
    >
      <div className="flex items-center justify-between mb-6">
        <h2
          className="font-syne font-bold text-lg"
          style={{ color: "#E8F0EA" }}
        >
          Encurtar link do WhatsApp
        </h2>
        {!isPro && (
          <span
            className="text-xs font-medium px-2.5 py-1 rounded-full"
            style={{
              background: "rgba(107,125,112,0.10)",
              border: "1px solid rgba(107,125,112,0.20)",
              color: "#6B7D70",
            }}
          >
            {linksCount}/1 links
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {/* Telefone */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="slf-phone"
            className="text-xs font-medium"
            style={{ color: "#6B7D70" }}
          >
            Número do WhatsApp *
          </label>
          <input
            id="slf-phone"
            type="tel"
            inputMode="numeric"
            placeholder="(11) 99999-9999"
            value={phone}
            onChange={(e) => setPhone(formatPhone(e.target.value))}
            className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-colors"
            style={{
              background: "#161C18",
              border: "1px solid rgba(0,217,111,0.15)",
              color: "#E8F0EA",
            }}
            required
          />
        </div>

        {/* Mensagem */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="slf-message"
            className="text-xs font-medium"
            style={{ color: "#6B7D70" }}
          >
            Mensagem pré-definida{" "}
            <span style={{ color: "#4D5E52" }}>(opcional)</span>
          </label>
          <textarea
            id="slf-message"
            placeholder="Ex.: Olá! Vim pelo site e quero saber mais."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            className="w-full rounded-xl px-4 py-3 text-sm outline-none resize-none transition-colors"
            style={{
              background: "#161C18",
              border: "1px solid rgba(0,217,111,0.15)",
              color: "#E8F0EA",
            }}
          />
        </div>

        {/* Slug personalizado — só Pro */}
        {isPro && (
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="slf-slug"
              className="text-xs font-medium"
              style={{ color: "#6B7D70" }}
            >
              Slug personalizado{" "}
              <span style={{ color: "#4D5E52" }}>(opcional)</span>
            </label>
            <div
              className="flex items-center rounded-xl overflow-hidden"
              style={{
                background: "#161C18",
                border: "1px solid rgba(0,217,111,0.15)",
              }}
            >
              <span
                className="px-3 text-xs font-mono shrink-0 select-none"
                style={{
                  color: "#4D5E52",
                  borderRight: "1px solid rgba(0,217,111,0.1)",
                }}
              >
                /zap/
              </span>
              <input
                id="slf-slug"
                type="text"
                placeholder="meu-link"
                value={customSlug}
                onChange={(e) =>
                  setCustomSlug(
                    e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ""),
                  )
                }
                className="flex-1 px-3 py-3 text-sm outline-none bg-transparent"
                style={{ color: "#E8F0EA" }}
                maxLength={30}
              />
            </div>
            <p className="text-[11px]" style={{ color: "#4D5E52" }}>
              Letras minúsculas, números, - e _ · 3–30 caracteres · gerado
              automaticamente se vazio
            </p>
          </div>
        )}

        {/* Botão */}
        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 rounded-xl py-3.5 font-syne font-bold text-sm transition-transform active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
          style={{ background: "#00D96F", color: "#0A0E0B" }}
        >
          {loading ? (
            <>
              <span className="w-4 h-4 rounded-full border-2 border-zap-bg border-t-transparent animate-spin" />
              Salvando…
            </>
          ) : (
            <>
              <BoltIcon className="w-4 h-4 fill-zap-bg" />
              Gerar link curto
            </>
          )}
        </button>
      </form>

      {toast && <Toast key={toast.key} message={toast.msg} warn={toast.warn} />}
    </div>
  );
}
