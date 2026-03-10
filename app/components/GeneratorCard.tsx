"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { BoltIcon, TrashIcon, ShareIcon, QrIcon, WhatsAppIcon } from "./icons";
import Toast from "./Toast";
import QRCodeDisplay from "./QRCodeDisplay";

interface HistoryItem {
  url: string;
  phone: string;
  message: string;
  createdAt: number;
}

const STORAGE_KEY = "GeraLinkZap_history";

function loadHistory(): HistoryItem[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
  } catch {
    return [];
  }
}

function saveToHistory(item: HistoryItem) {
  const history = loadHistory();
  const filtered = history.filter((h) => h.url !== item.url);
  filtered.unshift(item);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered.slice(0, 10)));
}

function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length > 10)
    return digits.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
  if (digits.length > 6)
    return digits.replace(/^(\d{2})(\d{4})(\d+)$/, "($1) $2-$3");
  if (digits.length > 2) return digits.replace(/^(\d{2})(\d+)$/, "($1) $2");
  return digits;
}

export default function GeneratorCard() {
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [generatedUrl, setGeneratedUrl] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [copyLabel, setCopyLabel] = useState("COPIAR");
  const [toast, setToast] = useState<{
    msg: string;
    warn?: boolean;
    key: number;
  } | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  const refreshHistory = useCallback(() => {
    setHistory(loadHistory());
  }, []);

  const showToast = useCallback((msg: string, warn = false) => {
    setToast((t) => ({ msg, warn, key: (t?.key ?? 0) + 1 }));
  }, []);

  const handleGenerate = () => {
    const digits = phone.replace(/\D/g, "");
    if (!digits || digits.length < 10) {
      showToast("⚠️ Informe um número válido!", true);
      return;
    }
    const fullPhone = "55" + digits;
    const url = message.trim()
      ? `https://wa.me/${fullPhone}?text=${encodeURIComponent(message.trim())}`
      : `https://wa.me/${fullPhone}`;

    setGeneratedUrl(url);
    setShowResult(true);
    setShowQr(false);
    showToast("✦ Link criado com sucesso!");
    saveToHistory({ url, phone, message, createdAt: Date.now() });
    refreshHistory();

    setTimeout(
      () =>
        resultRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        }),
      120,
    );
  };

  const handleCopy = async () => {
    if (!generatedUrl) return;
    await navigator.clipboard.writeText(generatedUrl);
    setCopyLabel("✓ COPIADO");
    showToast("Link copiado!");
    setTimeout(() => setCopyLabel("COPIAR"), 2000);
  };

  const handleShare = async () => {
    if (!generatedUrl) {
      showToast("⚠️ Gere um link primeiro!", true);
      return;
    }
    if (navigator.share) {
      await navigator.share({
        title: "Meu link do WhatsApp",
        url: generatedUrl,
      });
    } else {
      await handleCopy();
    }
  };

  const handleClear = () => {
    setPhone("");
    setMessage("");
    setGeneratedUrl("");
    setShowResult(false);
    setShowQr(false);
  };

  const handleClearHistory = () => {
    localStorage.removeItem(STORAGE_KEY);
    setHistory([]);
    setShowHistory(false);
    showToast("Histórico apagado!");
  };

  const handleLoadFromHistory = (item: HistoryItem) => {
    setPhone(item.phone);
    setMessage(item.message);
    setGeneratedUrl(item.url);
    setShowResult(true);
    setShowQr(false);
    setShowHistory(false);
    showToast("✦ Link carregado do histórico!");
    setTimeout(
      () =>
        resultRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        }),
      120,
    );
  };

  const border = "1px solid rgba(0,217,111,0.15)";

  return (
    <div className="relative z-10 max-w-[680px] mx-auto px-6 mb-20 animate-fade-up-3">
      {/* CARD */}
      <div
        className="rounded-3xl overflow-hidden"
        style={{ background: "#111713", border }}
      >
        {/* INPUTS */}
        <div className="p-10">
          {/* Phone */}
          <div className="mb-6">
            <label
              className="block text-xs font-medium uppercase tracking-widest mb-2.5"
              style={{ color: "#6B7D70" }}
            >
              Número de telefone
            </label>
            <div className="relative">
              <span
                className="absolute left-4 top-1/2 -translate-y-1/2 text-sm pointer-events-none select-none"
                style={{ color: "#6B7D70" }}
              >
                🇧🇷 +55
              </span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(formatPhone(e.target.value))}
                onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
                placeholder="(11) 99999-9999"
                className="w-full rounded-2xl pl-[88px] pr-5 py-4 text-base outline-none transition-all duration-200 placeholder:opacity-20"
                style={{
                  background: "#161C18",
                  border: "1px solid rgba(255,255,255,0.06)",
                  color: "#E8F0EA",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#00D96F";
                  e.currentTarget.style.boxShadow =
                    "0 0 0 3px rgba(0,217,111,0.3)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              />
            </div>
          </div>

          {/* Message */}
          <div className="mb-7">
            <label
              className="block text-xs font-medium uppercase tracking-widest mb-2.5"
              style={{ color: "#6B7D70" }}
            >
              Mensagem pré-definida{" "}
              <span className="normal-case tracking-normal opacity-50">
                (opcional)
              </span>
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value.slice(0, 200))}
              placeholder="Ex: Olá! Vim pelo seu site e quero saber mais..."
              rows={3}
              className="w-full rounded-2xl px-5 py-4 text-base outline-none resize-y transition-all duration-200 leading-relaxed placeholder:opacity-20"
              style={{
                background: "#161C18",
                border: "1px solid rgba(255,255,255,0.06)",
                color: "#E8F0EA",
                minHeight: "100px",
                fontFamily: "var(--font-dm)",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "#00D96F";
                e.currentTarget.style.boxShadow =
                  "0 0 0 3px rgba(0,217,111,0.3)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                e.currentTarget.style.boxShadow = "none";
              }}
            />
            <div
              className="text-right text-xs mt-1.5"
              style={{ color: "#6B7D70" }}
            >
              {message.length} / 200
            </div>
          </div>

          {/* Buttons */}
          <div className="grid grid-cols-2 gap-3">
            {/* Generate — full width */}
            <button
              onClick={handleGenerate}
              className="col-span-2 flex items-center justify-center gap-2 rounded-2xl py-5 text-[1.05rem] font-[family-name:var(--font-syne)] font-bold transition-all duration-200 active:scale-[0.98]"
              style={{
                background: "#00D96F",
                color: "#0A0E0B",
                boxShadow: "0 8px 32px rgba(0,217,111,0.3)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#00B85C";
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 12px 40px rgba(0,217,111,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#00D96F";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 8px 32px rgba(0,217,111,0.3)";
              }}
            >
              <BoltIcon className="w-5 h-5" />
              Gerar Link
            </button>

            {/* Clear */}
            <button
              onClick={handleClear}
              className="flex items-center justify-center gap-2 rounded-2xl px-6 py-4 font-[family-name:var(--font-syne)] font-bold text-sm transition-all duration-200"
              style={{
                background: "#161C18",
                color: "#E8F0EA",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#00D96F";
                e.currentTarget.style.color = "#00D96F";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                e.currentTarget.style.color = "#E8F0EA";
              }}
            >
              <TrashIcon className="w-4 h-4" />
              Limpar
            </button>

            {/* Share */}
            <button
              onClick={handleShare}
              className="flex items-center justify-center gap-2 rounded-2xl px-6 py-4 font-[family-name:var(--font-syne)] font-bold text-sm transition-all duration-200"
              style={{
                background: "#161C18",
                color: "#E8F0EA",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#00D96F";
                e.currentTarget.style.color = "#00D96F";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                e.currentTarget.style.color = "#E8F0EA";
              }}
            >
              <ShareIcon className="w-4 h-4" />
              Compartilhar
            </button>
          </div>
        </div>

        {/* RESULT */}
        {showResult && (
          <div
            ref={resultRef}
            className="px-10 pb-10 pt-8 animate-fade-up"
            style={{ borderTop: border }}
          >
            <p
              className="text-xs font-medium uppercase tracking-widest mb-3"
              style={{ color: "#6B7D70" }}
            >
              ✦ Seu link gerado
            </p>

            {/* Link row */}
            <div
              className="flex items-center gap-3 rounded-2xl px-4 py-3.5 mb-4 overflow-hidden"
              style={{ background: "#161C18", border }}
            >
              <span
                className="flex-1 text-sm truncate"
                style={{ color: "#00D96F" }}
                title={generatedUrl}
              >
                {generatedUrl}
              </span>
              <button
                onClick={handleCopy}
                className="shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-[family-name:var(--font-syne)] font-bold transition-all duration-200"
                style={{
                  background:
                    copyLabel === "COPIAR" ? "rgba(0,217,111,0.12)" : "#00D96F",
                  border,
                  color: copyLabel === "COPIAR" ? "#00D96F" : "#0A0E0B",
                }}
              >
                {copyLabel}
              </button>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-2.5 mb-7">
              <button
                onClick={() => window.open(generatedUrl, "_blank")}
                className="flex items-center justify-center gap-2 rounded-2xl py-4 font-[family-name:var(--font-syne)] font-bold text-sm transition-all duration-200 active:scale-[0.98]"
                style={{
                  background: "#00D96F",
                  color: "#0A0E0B",
                  boxShadow: "0 4px 20px rgba(0,217,111,0.25)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#00B85C")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "#00D96F")
                }
              >
                <WhatsAppIcon className="w-4 h-4 fill-current" />
                Abrir no WhatsApp
              </button>

              <button
                onClick={() => setShowQr((v) => !v)}
                className="flex items-center justify-center gap-2 rounded-2xl py-4 font-[family-name:var(--font-syne)] font-bold text-sm transition-all duration-200"
                style={{
                  background: "#161C18",
                  color: showQr ? "#00D96F" : "#E8F0EA",
                  border: showQr
                    ? "1px solid #00D96F"
                    : "1px solid rgba(255,255,255,0.07)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#00D96F";
                  e.currentTarget.style.color = "#00D96F";
                }}
                onMouseLeave={(e) => {
                  if (!showQr) {
                    e.currentTarget.style.borderColor =
                      "rgba(255,255,255,0.07)";
                    e.currentTarget.style.color = "#E8F0EA";
                  }
                }}
              >
                <QrIcon className="w-4 h-4" />
                {showQr ? "Ocultar QR" : "Ver QR Code"}
              </button>
            </div>

            {/* QR Code */}
            {showQr && <QRCodeDisplay url={generatedUrl} />}
          </div>
        )}
      </div>

      {/* HISTÓRICO */}
      {history.length > 0 && (
        <div className="mt-4">
          <button
            onClick={() => setShowHistory((v) => !v)}
            className="w-full flex items-center justify-between rounded-2xl px-5 py-3.5 text-sm font-[family-name:var(--font-syne)] font-bold transition-all duration-200"
            style={{
              background: "#111713",
              border,
              color: "#6B7D70",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#00D96F")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#6B7D70")}
          >
            <span>🕓 Histórico ({history.length})</span>
            <span style={{ fontSize: "0.65rem" }}>
              {showHistory ? "▲ Fechar" : "▼ Ver"}
            </span>
          </button>

          {showHistory && (
            <div
              className="mt-2 rounded-2xl overflow-hidden animate-fade-up"
              style={{ background: "#111713", border }}
            >
              {history.map((item) => (
                <button
                  key={item.createdAt}
                  onClick={() => handleLoadFromHistory(item)}
                  className="w-full flex items-center gap-3 px-5 py-3.5 text-left transition-all duration-150 hover:bg-[#161C18]"
                  style={{ borderBottom: "1px solid rgba(0,217,111,0.08)" }}
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0 fill-[#00D96F]" />
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-sm truncate"
                      style={{ color: "#E8F0EA" }}
                    >
                      {item.phone}
                    </p>
                    {item.message && (
                      <p
                        className="text-xs truncate mt-0.5"
                        style={{ color: "#6B7D70" }}
                      >
                        {item.message}
                      </p>
                    )}
                  </div>
                  <span
                    className="text-xs shrink-0"
                    style={{ color: "#6B7D70" }}
                  >
                    {new Date(item.createdAt).toLocaleDateString("pt-BR")}
                  </span>
                </button>
              ))}
              <button
                onClick={handleClearHistory}
                className="w-full py-3 text-xs font-[family-name:var(--font-syne)] font-bold transition-all duration-150 hover:bg-[#161C18]"
                style={{ color: "#6B7D70" }}
              >
                Limpar histórico
              </button>
            </div>
          )}
        </div>
      )}

      {/* Toast */}
      {toast && (
        <Toast
          key={toast.key}
          message={toast.msg}
          warn={toast.warn}
          onDone={() => setToast(null)}
        />
      )}
    </div>
  );
}
