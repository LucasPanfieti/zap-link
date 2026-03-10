"use client";

import { useState, useTransition } from "react";
import { deleteLink } from "@/app/actions/deleteLink";

export default function DeleteLinkButton({ linkId }: { linkId: string }) {
  const [confirm, setConfirm] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    startTransition(async () => {
      await deleteLink(linkId);
    });
  };

  if (confirm) {
    return (
      <div className="flex items-center gap-1.5">
        <span className="text-xs" style={{ color: "#6B7D70" }}>
          Remover?
        </span>
        <button
          onClick={() => setConfirm(false)}
          className="text-xs px-2 py-1 rounded-lg border transition-colors"
          style={{
            background: "rgba(107,125,112,0.08)",
            border: "1px solid rgba(107,125,112,0.15)",
            color: "#6B7D70",
          }}
        >
          Não
        </button>
        <button
          onClick={handleDelete}
          disabled={isPending}
          className="text-xs px-2 py-1 rounded-lg border transition-colors disabled:opacity-50"
          style={{
            background: "rgba(239,68,68,0.12)",
            border: "1px solid rgba(239,68,68,0.3)",
            color: "#F87171",
          }}
        >
          {isPending ? "..." : "Sim"}
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => setConfirm(true)}
      className="text-xs px-2.5 py-1 rounded-lg border transition-all duration-200 bg-[rgba(239,68,68,0.08)] border-[rgba(239,68,68,0.2)] text-[#F87171] hover:bg-[rgba(239,68,68,0.18)] hover:border-[rgba(239,68,68,0.45)] hover:text-[#FCA5A5]"
      title="Remover link"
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
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
        <path d="M10 11v6" />
        <path d="M14 11v6" />
        <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
      </svg>
    </button>
  );
}
