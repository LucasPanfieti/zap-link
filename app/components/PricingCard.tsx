import { createAdminClient } from "@/lib/supabase/server";
import PricingCardButton from "./PricingCardButton";
import { MAX_PRO_LICENSES } from "@/lib/stripe";

const FEATURES = [
  "Painel com todos os seus links",
  "Histórico de cliques detalhado",
  "Slug personalizado garantido",
  "QR Code com logo do WhatsApp",
  "Links sem expiração",
  "Suporte prioritário por e-mail",
];

export default async function PricingCard() {
  const admin = createAdminClient();
  const { count } = await admin
    .from("profiles")
    .select("*", { count: "exact", head: true })
    .eq("is_pro", true);

  const sold = count ?? 0;
  const remaining = Math.max(0, MAX_PRO_LICENSES - sold);
  const soldOut = remaining <= 0;
  const border = "1px solid rgba(0,217,111,0.15)";

  return (
    <div
      className="relative rounded-2xl p-8 flex flex-col gap-6 max-w-sm mx-auto"
      style={{
        background:
          "linear-gradient(160deg, rgba(0,217,111,0.06) 0%, rgba(17,23,19,0) 60%), #111713",
        border,
        boxShadow:
          "0 0 80px rgba(0,217,111,0.06), inset 0 1px 0 rgba(0,217,111,0.08)",
      }}
    >
      {/* Badge */}
      <div className="flex items-start justify-between">
        <div>
          <span
            className="text-xs font-medium font-syne px-2.5 py-1 rounded-full"
            style={{
              background: "rgba(0,217,111,0.10)",
              border: "1px solid rgba(0,217,111,0.20)",
              color: "#00D96F",
            }}
          >
            Oferta de lançamento
          </span>
          <h3
            className="font-syne font-bold text-2xl mt-3"
            style={{ color: "#E8F0EA" }}
          >
            GeraLinkZap <span style={{ color: "#00D96F" }}>Pro</span>
          </h3>
          <p className="text-sm mt-1" style={{ color: "#6B7D70" }}>
            Pagamento único — acesso vitalício
          </p>
        </div>

        {/* Licenças */}
        {!soldOut && (
          <div
            className="text-right shrink-0 ml-4"
            style={{ color: remaining <= 20 ? "#ffb347" : "#6B7D70" }}
          >
            <p
              className="text-2xl font-syne font-bold"
              style={{ color: "#E8F0EA" }}
            >
              {remaining}
            </p>
            <p className="text-xs">restantes</p>
          </div>
        )}
      </div>

      {/* Preço */}
      <div className="flex items-end gap-1">
        <span
          className="font-syne font-bold text-5xl"
          style={{ color: "#E8F0EA" }}
        >
          R$19
        </span>
        <span className="text-sm pb-1.5" style={{ color: "#6B7D70" }}>
          /único
        </span>
      </div>

      {/* Features */}
      <ul className="flex flex-col gap-2.5">
        {FEATURES.map((f) => (
          <li key={f} className="flex items-center gap-2.5 text-sm">
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="7" fill="rgba(0,217,111,0.12)" />
              <path
                d="M5 8l2.5 2.5L11 5.5"
                stroke="#00D96F"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span style={{ color: "#9EB3A4" }}>{f}</span>
          </li>
        ))}
      </ul>

      {/* Barra de progresso */}
      {!soldOut && (
        <div>
          <div
            className="w-full rounded-full overflow-hidden h-1.5"
            style={{ background: "rgba(0,217,111,0.08)" }}
          >
            <div
              className="h-full rounded-full"
              style={{
                width: `${Math.round((sold / MAX_PRO_LICENSES) * 100)}%`,
                background:
                  remaining <= 20
                    ? "linear-gradient(90deg, #ffb347, #ff8c00)"
                    : "#00D96F",
                transition: "width 0.6s ease",
              }}
            />
          </div>
          <p className="text-xs mt-1.5" style={{ color: "#6B7D70" }}>
            {sold} de {MAX_PRO_LICENSES} licenças vendidas
          </p>
        </div>
      )}

      <PricingCardButton soldOut={soldOut} />

      <p className="text-xs text-center" style={{ color: "#6B7D70" }}>
        Pagamento seguro via Stripe. Sem assinatura, sem cobrança recorrente.
      </p>
    </div>
  );
}
