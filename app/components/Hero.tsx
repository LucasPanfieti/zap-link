export default function Hero() {
  return (
    <section className="relative z-10 text-center px-6 pt-[72px] pb-14 max-w-2xl mx-auto">
      <div
        className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium mb-7 animate-fade-up"
        style={{
          background: "rgba(0,217,111,0.08)",
          border: "1px solid rgba(0,217,111,0.15)",
          color: "#00D96F",
        }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full animate-pulse-dot"
          style={{ backgroundColor: "#00D96F" }}
        />
        Gere seu link em segundos
      </div>

      <h1
        className="font-[family-name:var(--font-syne)] font-extrabold leading-[1.08] tracking-tight animate-fade-up-1"
        style={{ fontSize: "clamp(2.4rem, 6vw, 3.8rem)" }}
      >
        Crie seu link do{" "}
        <em
          className="not-italic relative inline-block"
          style={{ color: "#00D96F" }}
        >
          WhatsApp
          <span
            className="absolute bottom-0.5 left-0 right-0 h-0.5 rounded-sm opacity-40"
            style={{ backgroundColor: "#00D96F" }}
          />
        </em>{" "}
        agora
      </h1>

      <p
        className="mt-5 text-[1.05rem] leading-relaxed animate-fade-up-2"
        style={{ color: "#6B7D70" }}
      >
        Gere um link direto para conversa no WhatsApp com mensagem
        <br className="hidden sm:block" /> pré-definida e QR Code — sem instalar nada.
      </p>
    </section>
  );
}
