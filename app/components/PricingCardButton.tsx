"use client";

import { useState } from "react";

export default function PricingCardButton({ soldOut }: { soldOut: boolean }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleClick = async () => {
    if (soldOut) return;
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/stripe/checkout", { method: "POST" });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Erro ao iniciar pagamento.");
        setLoading(false);
        return;
      }

      window.location.href = data.url;
    } catch {
      setError("Erro de conexão. Tente novamente.");
      setLoading(false);
    }
  };

  if (soldOut) {
    return (
      <div
        className="w-full text-center text-sm font-medium py-3.5 rounded-xl"
        style={{
          background: "rgba(107,125,112,0.08)",
          border: "1px solid rgba(107,125,112,0.15)",
          color: "#6B7D70",
        }}
      >
        Licenças esgotadas
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        onClick={handleClick}
        disabled={loading}
        className="w-full font-syne font-semibold text-sm py-3.5 rounded-xl transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
        style={{
          background: "linear-gradient(135deg, #00D96F 0%, #00b85a 100%)",
          color: "#0A0E0B",
          boxShadow: "0 0 24px rgba(0,217,111,0.25)",
        }}
      >
        {loading ? "Abrindo checkout…" : "Comprar Pro — R$19"}
      </button>
      {error && (
        <p className="text-xs text-center" style={{ color: "#ff6b6b" }}>
          {error}
        </p>
      )}
    </div>
  );
}
