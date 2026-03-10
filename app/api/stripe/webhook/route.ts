import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/server";
import type Stripe from "stripe";

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const signature = req.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json(
      { error: "Missing stripe-signature" },
      { status: 400 },
    );
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      rawBody,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!,
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid webhook signature" },
      { status: 400 },
    );
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const email = session.customer_details?.email;
    const stripeCustomerId = session.customer as string | null;
    const stripeSessionId = session.id;

    if (!email) {
      return NextResponse.json(
        { error: "No email in session" },
        { status: 400 },
      );
    }

    const admin = createAdminClient();

    // 1. Criar ou encontrar usuário no Supabase Auth
    let userId: string;

    const { data: newUserData, error: createError } =
      await admin.auth.admin.createUser({
        email,
        email_confirm: true,
      });

    if (!createError) {
      userId = newUserData.user.id;
    } else {
      // Usuário já existe — buscar via função SQL
      const { data: existingId, error: rpcError } = await admin.rpc(
        "get_user_id_by_email",
        { p_email: email },
      );
      if (rpcError || !existingId) {
        console.error("Webhook: could not find/create user for", email);
        return NextResponse.json(
          { error: "User lookup failed" },
          { status: 500 },
        );
      }
      userId = existingId as string;
    }

    // 2. Criar/atualizar perfil Pro
    const { error: profileError } = await admin.from("profiles").upsert({
      id: userId,
      is_pro: true,
      pro_since: new Date().toISOString(),
      stripe_customer_id: stripeCustomerId,
      stripe_session_id: stripeSessionId,
    });

    if (profileError) {
      console.error("Webhook: profile upsert failed", profileError);
      return NextResponse.json(
        { error: "Profile update failed" },
        { status: 500 },
      );
    }
  }

  return NextResponse.json({ received: true });
}
