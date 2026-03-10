"use client";

import { useEffect, useState } from "react";
import { CheckIcon } from "./icons";

interface Props {
  message: string;
  warn?: boolean;
  onDone?: () => void;
}

export default function Toast({ message, warn, onDone }: Props) {
  const [phase, setPhase] = useState<"enter" | "visible" | "exit">("enter");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("visible"), 10);
    const t2 = setTimeout(() => setPhase("exit"), 2500);
    const t3 = setTimeout(() => onDone?.(), 2800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onDone]);

  const show = phase === "visible";

  return (
    <div
      className="fixed bottom-8 left-1/2 flex items-center gap-2 rounded-full px-7 py-3.5 font-space font-bold text-sm z-50"
      style={{
        background: warn ? "#e8b400" : "#00D96F",
        color: "#0A0E0B",
        boxShadow: "0 8px 32px rgba(0,217,111,0.3)",
        transform: show
          ? "translateX(-50%) translateY(0)"
          : "translateX(-50%) translateY(80px)",
        opacity: show ? 1 : 0,
        transition:
          "transform 300ms cubic-bezier(0.34, 1.56, 0.64, 1), opacity 300ms ease",
        pointerEvents: "none",
      }}
    >
      {!warn && <CheckIcon className="w-4 h-4" />}
      {message}
    </div>
  );
}
