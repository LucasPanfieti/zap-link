"use client";

import { useEffect, useRef } from "react";

interface Props {
  url: string;
}

export default function QRCodeDisplay({ url }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let cancelled = false;

    async function generate() {
      if (!canvasRef.current || !url) return;
      const QRCode = (await import("qrcode")).default;
      if (cancelled) return;
      await QRCode.toCanvas(canvasRef.current, url, {
        width: 220,
        margin: 2,
        color: { dark: "#0A0E0B", light: "#ffffff" },
      });
    }

    generate();
    return () => {
      cancelled = true;
    };
  }, [url]);

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const link = document.createElement("a");
    link.download = "qrcode-whatsapp.png";
    link.href = canvasRef.current.toDataURL("image/png");
    link.click();
  };

  const border = "1px solid rgba(0,217,111,0.15)";

  return (
    <div className="animate-fade-up text-center">
      <p
        className="text-xs font-medium uppercase tracking-widest mb-3"
        style={{ color: "#6B7D70" }}
      >
        QR Code
      </p>
      <div
        className="inline-block bg-white rounded-2xl p-4"
        style={{ boxShadow: "0 0 40px rgba(0,217,111,0.15)" }}
      >
        <canvas ref={canvasRef} className="rounded-lg" />
      </div>
      <p className="text-xs mt-3 mb-4" style={{ color: "#6B7D70" }}>
        Aponte a câmera para abrir o WhatsApp direto
      </p>
      <button
        onClick={handleDownload}
        className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-[family-name:var(--font-syne)] font-bold transition-all duration-200"
        style={{
          background: "rgba(0,217,111,0.10)",
          border,
          color: "#00D96F",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#00D96F";
          e.currentTarget.style.color = "#0A0E0B";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "rgba(0,217,111,0.10)";
          e.currentTarget.style.color = "#00D96F";
        }}
      >
        ↓ Baixar QR Code (PNG)
      </button>
    </div>
  );
}
