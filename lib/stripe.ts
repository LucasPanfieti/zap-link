import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-02-25.clover",
});

export const MAX_PRO_LICENSES = 100;
export const PRO_PRICE_CENTS = 1900; // R$19,00
