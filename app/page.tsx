import Header from "./components/Header";
import Hero from "./components/Hero";
import GeneratorCard from "./components/GeneratorCard";
import ShortLinkForm from "./components/ShortLinkForm";
import StatsBar from "./components/StatsBar";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import BgGlow from "./components/BgGlow";
import PricingCard from "./components/PricingCard";

export default function Home() {
  return (
    <div className="relative">
      <BgGlow />
      <div className="relative z-10">
        <Header />
        <Hero />
        <GeneratorCard />

        {/* ── Seção: Encurtador de Links ── */}
        <section className="relative z-10 max-w-[680px] mx-auto px-6 mb-16">
          {/* Divider com badge */}
          <div className="flex items-center gap-4 mb-8">
            <div
              className="flex-1 h-px"
              style={{ background: "rgba(0,217,111,0.12)" }}
            />
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium font-syne shrink-0"
              style={{
                background: "rgba(0,217,111,0.08)",
                border: "1px solid rgba(0,217,111,0.18)",
                color: "#00D96F",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#00D96F] animate-pulse" />
              Encurtador de links
            </div>
            <div
              className="flex-1 h-px"
              style={{ background: "rgba(0,217,111,0.12)" }}
            />
          </div>

          <p className="text-center text-sm mb-8" style={{ color: "#6B7D70" }}>
            Transforme qualquer link do WhatsApp num endereço curto e memorável.
            <br className="hidden sm:block" />
            Acompanhe os cliques em tempo real.
          </p>

          <ShortLinkForm />
        </section>

        <StatsBar />

        {/* ── Seção: Pro ── */}
        <section
          id="pro"
          className="relative z-10 max-w-[680px] mx-auto px-6 mb-20"
        >
          {/* Divider com badge */}
          <div className="flex items-center gap-4 mb-10">
            <div
              className="flex-1 h-px"
              style={{ background: "rgba(0,217,111,0.12)" }}
            />
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium font-syne shrink-0"
              style={{
                background: "rgba(0,217,111,0.08)",
                border: "1px solid rgba(0,217,111,0.18)",
                color: "#00D96F",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#00D96F] animate-pulse" />
              Plano Pro
            </div>
            <div
              className="flex-1 h-px"
              style={{ background: "rgba(0,217,111,0.12)" }}
            />
          </div>

          <p className="text-center text-sm mb-10" style={{ color: "#6B7D70" }}>
            Acesso vitalício por um único pagamento.{" "}
            <strong style={{ color: "#9EB3A4" }}>Apenas 100 licenças</strong>{" "}
            disponíveis.
          </p>

          <PricingCard />
        </section>

        <FAQ />
        <Footer />
      </div>
    </div>
  );
}
