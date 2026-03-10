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
        width: 200,
        margin: 2,
        color: { dark: "#0A0E0B", light: "#ffffff" },
      });
    }

    generate();
    return () => { cancelled = true; };
  }, [url]);

  return (
    <div className="animate-fade-up text-center">
      <p
        className="text-xs font-medium uppercase tracking-widest mb-3"
        style={{ color: "#6B7D70" }}
      >
        QR Code
      </p>
      <div className="inline-block bg-white rounded-2xl p-4" style={{ boxShadow: "0 0 40px rgba(0,217,111,0.15)" }}>
        <canvas ref={canvasRef} className="rounded-lg" />
      </div>
      <p className="text-xs mt-3" style={{ color: "#6B7D70" }}>
        Aponte a câmera para abrir o WhatsApp direto
      </p>
    </div>
  );
}
