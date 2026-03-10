"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient, createServerClient } from "@/lib/supabase/server";

export async function deleteLink(linkId: string) {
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

  const { error } = await admin.from("links").delete().eq("id", linkId);
  if (error) throw new Error(error.message);

  revalidatePath("/dashboard");
}
