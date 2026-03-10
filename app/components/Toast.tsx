"use client";

import { useEffect, useState } from "react";
import { CheckIcon } from "./icons";

interface Props {
  message: string;
  warn?: boolean;
}

export default function Toast({ message, warn }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setVisible(true), 10);
    const t2 = setTimeout(() => setVisible(false), 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <div
      className="fixed bottom-8 left-1/2 flex items-center gap-2 rounded-full px-7 py-3.5 font-[family-name:var(--font-syne)] font-bold text-sm z-50 transition-transform duration-300"
      style={{
        background: warn ? "#e8b400" : "#00D96F",
        color: "#0A0E0B",
        boxShadow: "0 8px 32px rgba(0,217,111,0.3)",
        transform: visible
          ? "translateX(-50%) translateY(0)"
          : "translateX(-50%) translateY(80px)",
        transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      }}
    >
      {!warn && <CheckIcon className="w-4 h-4" />}
      {message}
    </div>
  );
}
