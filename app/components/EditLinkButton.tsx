"use client";

import { useState, useTransition, useRef, useEffect } from "react";
import { updateLink } from "@/app/actions/updateLink";

interface Props {
  linkId: string;
  phone: string;
  message: string | null;
  slug: string;
  isPro: boolean;
}

function formatPhoneDisplay(raw: string) {
  const d = raw.replace(/\D/g, "");
  const local = d.startsWith("55") && d.length > 11 ? d.slice(2) : d;
  if (local.length === 11)
    return local.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
  if (local.length === 10)
    return local.replace(/^(\d{2})(\d{4})(\d{4})$/, "($1) $2-$3");
  return local;
}

function maskPhone(value: string) {
  const d = value.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10)
    return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export default function EditLinkButton({
  linkId,
  phone,
  message,
  slug,
  isPro,
}: Props) {
  const [open, setOpen] = useState(false);
  const [phoneVal, setPhoneVal] = useState(() => formatPhoneDisplay(phone));
  const [msgVal, setMsgVal] = useState(message ?? "");
  const [slugVal, setSlugVal] = useState(slug);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setPhoneVal(formatPhoneDisplay(phone));
      setMsgVal(message ?? "");
      setSlugVal(slug);
      setError("");
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open, phone, message, slug]);

  function handleSave() {
    const clean = phoneVal.replace(/\D/g, "");
    if (clean.length < 10) {
      setError("Número inválido");
      return;
    }
    if (isPro && !/^[a-z0-9_-]{1,30}$/i.test(slugVal)) {
      setError("Slug inválido (use letras, números, - ou _)");
      return;
    }
    setError("");
    startTransition(async () => {
      try {
        await updateLink(linkId, clean, msgVal, isPro ? slugVal : undefined);
        setOpen(false);
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : "Erro ao salvar.");
      }
    });
  }

  return (
    <>
      {/* Pencil button */}
      <button
        onClick={() => setOpen(true)}
        title="Editar link"
        className="inline-flex items-center justify-center w-7 h-7 rounded-lg transition-all duration-150"
        style={{
          background: "rgba(107,125,112,0.08)",
          border: "1px solid rgba(107,125,112,0.18)",
          color: "#6B7D70",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.background =
            "rgba(0,217,111,0.10)";
          (e.currentTarget as HTMLButtonElement).style.borderColor =
            "rgba(0,217,111,0.30)";
          (e.currentTarget as HTMLButtonElement).style.color = "#00D96F";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.background =
            "rgba(107,125,112,0.08)";
          (e.currentTarget as HTMLButtonElement).style.borderColor =
            "rgba(107,125,112,0.18)";
          (e.currentTarget as HTMLButtonElement).style.color = "#6B7D70";
        }}
      >
        <svg
          className="w-3.5 h-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
        </svg>
      </button>

      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          style={{
            background: "rgba(10,14,11,0.75)",
            backdropFilter: "blur(4px)",
          }}
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl p-6 flex flex-col gap-5"
            style={{
              background: "#111713",
              border: "1px solid rgba(0,217,111,0.18)",
              boxShadow: "0 0 60px rgba(0,217,111,0.08)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2
                className="font-space font-bold text-base"
                style={{ color: "#E8F0EA" }}
              >
                Editar link
              </h2>
              <button
                onClick={() => setOpen(false)}
                className="w-7 h-7 flex items-center justify-center rounded-lg transition-colors"
                style={{ color: "#6B7D70" }}
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Slug — só Pro */}
            {isPro && (
              <div className="flex flex-col gap-1.5">
                <label
                  className="text-xs font-medium"
                  style={{ color: "#6B7D70" }}
                >
                  Slug personalizado
                </label>
                <div
                  className="flex items-center rounded-xl overflow-hidden"
                  style={{
                    border: `1px solid ${error && !/Número/.test(error) ? "rgba(239,68,68,0.4)" : "rgba(0,217,111,0.15)"}`,
                    background: "#161C18",
                  }}
                >
                  <span
                    className="px-3 text-xs font-mono shrink-0 border-r"
                    style={{
                      color: "#3A4A3F",
                      borderColor: "rgba(0,217,111,0.10)",
                      paddingTop: "0.625rem",
                      paddingBottom: "0.625rem",
                    }}
                  >
                    /zap/
                  </span>
                  <input
                    type="text"
                    value={slugVal}
                    onChange={(e) =>
                      setSlugVal(
                        e.target.value
                          .toLowerCase()
                          .replace(/[^a-z0-9_-]/g, "")
                          .slice(0, 30),
                      )
                    }
                    placeholder="meu-link"
                    className="flex-1 px-3 py-2.5 text-sm font-mono outline-none bg-transparent"
                    style={{ color: "#00D96F" }}
                  />
                </div>
              </div>
            )}

            {/* Telefone */}
            <div className="flex flex-col gap-1.5">
              <label
                className="text-xs font-medium"
                style={{ color: "#6B7D70" }}
              >
                Número de telefone
              </label>
              <input
                ref={inputRef}
                type="tel"
                value={phoneVal}
                onChange={(e) => setPhoneVal(maskPhone(e.target.value))}
                placeholder="(11) 99999-9999"
                className="w-full rounded-xl px-4 py-2.5 text-sm font-mono outline-none transition-colors"
                style={{
                  background: "#161C18",
                  border: `1px solid ${error ? "rgba(239,68,68,0.4)" : "rgba(0,217,111,0.15)"}`,
                  color: "#E8F0EA",
                }}
              />
              {error && (
                <p className="text-xs" style={{ color: "#F87171" }}>
                  {error}
                </p>
              )}
            </div>

            {/* Mensagem */}
            <div className="flex flex-col gap-1.5">
              <label
                className="text-xs font-medium"
                style={{ color: "#6B7D70" }}
              >
                Mensagem pré-definida{" "}
                <span style={{ color: "#3A4A3F" }}>(opcional)</span>
              </label>
              <textarea
                value={msgVal}
                onChange={(e) => setMsgVal(e.target.value)}
                rows={3}
                placeholder="Olá! Vim pelo seu link..."
                className="w-full rounded-xl px-4 py-2.5 text-sm outline-none resize-none transition-colors"
                style={{
                  background: "#161C18",
                  border: "1px solid rgba(0,217,111,0.15)",
                  color: "#E8F0EA",
                }}
              />
            </div>

            {/* Botões */}
            <div className="flex gap-3 pt-1">
              <button
                onClick={() => setOpen(false)}
                className="flex-1 py-2.5 rounded-xl text-sm font-space font-bold transition-colors"
                style={{
                  background: "#161C18",
                  border: "1px solid rgba(255,255,255,0.06)",
                  color: "#6B7D70",
                }}
              >
                Cancelar
              </button>
              <button
                onClick={handleSave}
                disabled={isPending}
                className="flex-1 py-2.5 rounded-xl text-sm font-space font-bold transition-all hover:brightness-110 disabled:opacity-50"
                style={{ background: "#00D96F", color: "#0A0E0B" }}
              >
                {isPending ? "Salvando…" : "Salvar"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
