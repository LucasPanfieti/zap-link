"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient, createServerClient } from "@/lib/supabase/server";

export async function updateLink(
  linkId: string,
  phone: string,
  message: string,
  slug?: string,
) {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Não autenticado");

  const admin = createAdminClient();

  // Garante que o link pertence ao usuário logado
  const { data: link } = await admin
    .from("links")
    .select("id")
    .eq("id", linkId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (!link) throw new Error("Link não encontrado");

  // Verifica se o novo slug já está em uso (por outro link)
  if (slug) {
    const { data: existing } = await admin
      .from("links")
      .select("id")
      .eq("slug", slug)
      .neq("id", linkId)
      .maybeSingle();
    if (existing) throw new Error("Esse slug já está em uso");
  }

  const updateData: Record<string, unknown> = {
    phone,
    message: message || null,
  };
  if (slug) updateData.slug = slug;

  const { error } = await admin
    .from("links")
    .update(updateData)
    .eq("id", linkId);

  if (error) throw new Error(error.message);

  revalidatePath("/dashboard");
}
