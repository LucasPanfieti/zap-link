import Header from "../components/Header";
import Footer from "../components/Footer";
import BgGlow from "../components/BgGlow";
import PricingCard from "../components/PricingCard";

export const metadata = {
  title: "Plano Pro — GeraLinkZap",
  description:
    "Acesso vitalício por apenas R$19. Painel completo, slugs personalizados, QR Code e muito mais.",
};

const COMPARISON = [
  { feature: "Gerar links WhatsApp", free: true, pro: true },
  { feature: "QR Code com logo", free: true, pro: true },
  { feature: "Slug personalizado", free: false, pro: true },
  { feature: "Painel de links", free: false, pro: true },
  { feature: "Histórico de cliques", free: false, pro: true },
  { feature: "Links sem expiração", free: false, pro: true },
  { feature: "Links ilimitados", free: false, pro: true },
  { feature: "Suporte prioritário", free: false, pro: true },
];

const FAQS = [
  {
    q: "O pagamento é único mesmo?",
    a: "Sim. Você paga R$19 uma única vez e tem acesso vitalício ao GeraLinkZap Pro. Sem assinatura, sem cobrança recorrente.",
  },
  {
    q: "Quantas licenças estão disponíveis?",
    a: "Apenas 100 licenças de lançamento. Quando esgotarem, o preço aumenta. Garanta a sua enquanto ainda há.",
  },
  {
    q: "Como funciona o slug personalizado?",
    a: "Você escolhe o nome do seu link, por exemplo GeraLinkZap.co/zap/seu-nome. Fica fácil de lembrar e de compartilhar.",
  },
  {
    q: "Posso testar antes de comprar?",
    a: "O plano Free já permite gerar links e QR Codes gratuitamente. O Pro adiciona painel, estatísticas e personalização.",
  },
  {
    q: "O pagamento é seguro?",
    a: "Sim. O pagamento é processado pela Stripe, líder mundial em pagamentos online. O GeraLinkZap nunca tem acesso ao seu cartão.",
  },
];

export default function PricingPage() {
  return (
    <div
      className="relative min-h-screen flex flex-col"
      style={{ backgroundColor: "#0A0E0B", color: "#E8F0EA" }}
    >
      <BgGlow />
      <div className="relative z-10 flex flex-col flex-1">
        <Header />

        <main className="flex-1">
          {/* ── Hero ── */}
          <section className="max-w-2xl mx-auto px-6 pt-16 pb-10 text-center">
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium font-syne mb-6"
              style={{
                background: "rgba(0,217,111,0.08)",
                border: "1px solid rgba(0,217,111,0.18)",
                color: "#00D96F",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-zap-green animate-pulse" />
              Oferta de lançamento — apenas 100 licenças
            </div>
            <h1
              className="font-syne font-extrabold text-4xl sm:text-5xl mb-4 leading-tight"
              style={{ color: "#E8F0EA" }}
            >
              Tudo que você precisa,{" "}
              <span style={{ color: "#00D96F" }}>uma vez só</span>
            </h1>
            <p className="text-base sm:text-lg" style={{ color: "#6B7D70" }}>
              Acesso vitalício ao GeraLinkZap{" "}
              <span style={{ color: "#00D96F" }}>Pro</span> por um único
              pagamento de <strong style={{ color: "#9EB3A4" }}>R$19</strong>.
              Sem surpresas, sem renovações.
            </p>
          </section>

          {/* ── Pricing Card ── */}
          <section className="max-w-lg mx-auto px-6 pb-16">
            <PricingCard />
          </section>

          {/* ── Comparação Free vs Pro ── */}
          <section className="max-w-2xl mx-auto px-6 pb-16">
            <h2
              className="font-syne font-bold text-xl text-center mb-8"
              style={{ color: "#E8F0EA" }}
            >
              Free vs <span style={{ color: "#00D96F" }}>Pro</span>
            </h2>
            <div
              className="rounded-2xl overflow-hidden"
              style={{ border: "1px solid rgba(0,217,111,0.12)" }}
            >
              {/* Cabeçalho */}
              <div
                className="grid grid-cols-3 px-6 py-3 text-xs font-syne font-semibold"
                style={{
                  background: "#111713",
                  borderBottom: "1px solid rgba(0,217,111,0.10)",
                  color: "#6B7D70",
                }}
              >
                <span>Recurso</span>
                <span className="text-center">Free</span>
                <span className="text-center" style={{ color: "#00D96F" }}>
                  Pro
                </span>
              </div>
              {COMPARISON.map((row, i) => (
                <div
                  key={row.feature}
                  className="grid grid-cols-3 px-6 py-3.5 text-sm items-center"
                  style={{
                    background: i % 2 === 0 ? "#0D110F" : "#0A0E0B",
                    borderBottom:
                      i < COMPARISON.length - 1
                        ? "1px solid rgba(0,217,111,0.06)"
                        : "none",
                  }}
                >
                  <span style={{ color: "#9EB3A4" }}>{row.feature}</span>
                  <span className="flex justify-center">
                    {row.free ? (
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <circle
                          cx="8"
                          cy="8"
                          r="7"
                          fill="rgba(0,217,111,0.10)"
                        />
                        <path
                          d="M5 8l2.5 2.5L11 5.5"
                          stroke="#00D96F"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ) : (
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <circle
                          cx="8"
                          cy="8"
                          r="7"
                          fill="rgba(107,125,112,0.08)"
                        />
                        <path
                          d="M5.5 10.5l5-5M10.5 10.5l-5-5"
                          stroke="#4D5E52"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    )}
                  </span>
                  <span className="flex justify-center">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="7" fill="rgba(0,217,111,0.12)" />
                      <path
                        d="M5 8l2.5 2.5L11 5.5"
                        stroke="#00D96F"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* ── FAQ ── */}
          <section className="max-w-2xl mx-auto px-6 pb-20">
            <h2
              className="font-syne font-bold text-xl text-center mb-8"
              style={{ color: "#E8F0EA" }}
            >
              Dúvidas frequentes
            </h2>
            <div
              className="rounded-2xl overflow-hidden"
              style={{ border: "1px solid rgba(0,217,111,0.12)" }}
            >
              {FAQS.map((faq, i) => (
                <details
                  key={i}
                  className="group"
                  style={{
                    borderBottom:
                      i < FAQS.length - 1
                        ? "1px solid rgba(0,217,111,0.08)"
                        : "none",
                    background: "#111713",
                  }}
                >
                  <summary
                    className="flex items-center justify-between px-6 py-4 cursor-pointer list-none text-sm font-syne font-semibold select-none hover:opacity-80 transition-opacity"
                    style={{ color: "#E8F0EA" }}
                  >
                    {faq.q}
                    <span
                      className="ml-4 shrink-0 text-base transition-transform duration-200 group-open:rotate-45"
                      style={{ color: "#00D96F" }}
                    >
                      +
                    </span>
                  </summary>
                  <p
                    className="px-6 pb-4 text-sm leading-relaxed"
                    style={{ color: "#6B7D70" }}
                  >
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}
