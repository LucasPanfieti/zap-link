import { NextRequest, NextResponse } from "next/server";
import { stripe, MAX_PRO_LICENSES, PRO_PRICE_CENTS } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/server";

export async function POST(_req: NextRequest) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

  // Verificar licenças disponíveis
  const admin = createAdminClient();
  const { count } = await admin
    .from("profiles")
    .select("*", { count: "exact", head: true })
    .eq("is_pro", true);

  if ((count ?? 0) >= MAX_PRO_LICENSES) {
    return NextResponse.json(
      { error: "Todas as licenças vitalícias já foram vendidas." },
      { status: 410 },
    );
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "brl",
          unit_amount: PRO_PRICE_CENTS,
          product_data: {
            name: "GeraLinkZap Pro — Vitalício",
            description:
              "Stats por dia, painel de links, slug personalizado garantido e QR code personalizado.",
          },
        },
      },
    ],
    success_url: `${baseUrl}/auth/obrigado`,
    cancel_url: `${baseUrl}/#pro`,
    payment_method_types: ["card"],
    billing_address_collection: "auto",
  });

  return NextResponse.json({ url: session.url }, { status: 201 });
}
