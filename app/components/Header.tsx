import { WhatsAppIcon } from "./icons";

export default function Header() {
  return (
    <header
      className="flex items-center justify-between px-10 py-6"
      style={{ borderBottom: "1px solid rgba(0,217,111,0.15)" }}
    >
      <div className="flex items-center gap-3 font-[family-name:var(--font-syne)] font-extrabold text-2xl">
        <div
          className="w-9 h-9 rounded-[10px] flex items-center justify-center"
          style={{
            backgroundColor: "#00D96F",
            boxShadow: "0 0 20px rgba(0,217,111,0.3)",
          }}
        >
          <WhatsAppIcon className="w-5 h-5 fill-[#0A0E0B]" />
        </div>
        <span>
          Zap<span style={{ color: "#00D96F" }}>Link</span>
        </span>
      </div>

      <div
        className="text-xs font-medium px-4 py-1.5 rounded-full tracking-wider"
        style={{
          background: "rgba(0,217,111,0.10)",
          border: "1px solid rgba(0,217,111,0.15)",
          color: "#00D96F",
        }}
      >
        ✦ 100% Gratuito
      </div>
    </header>
  );
}
