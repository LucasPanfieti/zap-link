const stats = [
  { num: "100%", desc: "Grátis para sempre" },
  { num: "0s",   desc: "Sem cadastro" },
  { num: "∞",    desc: "Links ilimitados" },
];

export default function StatsBar() {
  const border = "1px solid rgba(0,217,111,0.15)";
  return (
    <div className="relative z-10 max-w-[680px] mx-auto px-6 mb-12">
      <div className="grid grid-cols-3 gap-3">
        {stats.map((s, i) => (
          <div
            key={s.desc}
            className="rounded-2xl p-5 text-center animate-fade-up"
            style={{
              background: "#111713",
              border,
              animationDelay: `${i * 0.1}s`,
            }}
          >
            <div
              className="font-[family-name:var(--font-syne)] font-extrabold text-[1.6rem]"
              style={{ color: "#00D96F" }}
            >
              {s.num}
            </div>
            <div className="text-xs mt-1" style={{ color: "#6B7D70" }}>{s.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
