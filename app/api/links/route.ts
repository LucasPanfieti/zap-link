import { NextRequest, NextResponse } from "next/server";
import { createAdminClient, createServerClient } from "@/lib/supabase/server";

const SLUG_CHARS = "abcdefghijklmnopqrstuvwxyz0123456789";
const SLUG_REGEX = /^[a-z0-9_-]{3,30}$/;

function generateSlug(length = 6): string {
  return Array.from(
    { length },
    () => SLUG_CHARS[Math.floor(Math.random() * SLUG_CHARS.length)],
  ).join("");
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Corpo da requisição inválido." },
      { status: 400 },
    );
  }

  const {
    phone,
    message,
    slug: customSlug,
  } = body as {
    phone?: string;
    message?: string;
    slug?: string;
  };

  // Validar telefone
  const digits = phone?.replace(/\D/g, "") ?? "";
  if (digits.length < 10 || digits.length > 11) {
    return NextResponse.json(
      {
        error:
          "Número de telefone inválido. Use DDD + número (10 ou 11 dígitos).",
      },
      { status: 400 },
    );
  }

  // Validar slug personalizado
  if (customSlug !== undefined && customSlug !== "") {
    if (!SLUG_REGEX.test(customSlug)) {
      return NextResponse.json(
        {
          error:
            "Slug inválido. Use 3–30 caracteres: letras minúsculas, números, - ou _.",
        },
        { status: 400 },
      );
    }
  }

  const supabase = createAdminClient();

  // Auth obrigatório
  const authClient = await createServerClient();
  const {
    data: { user },
  } = await authClient.auth.getUser();

  if (!user) {
    return NextResponse.json(
      { error: "Faça login para criar links curtos." },
      { status: 401 },
    );
  }

  const userId = user.id;

  // Verificar plano
  const { data: profile } = await supabase
    .from("profiles")
    .select("is_pro")
    .eq("id", userId)
    .maybeSingle();
  const isPro = profile?.is_pro ?? false;

  // Slug personalizado só para Pro
  if (customSlug && customSlug !== "" && !isPro) {
    return NextResponse.json(
      { error: "Slug personalizado é exclusivo do plano Pro." },
      { status: 403 },
    );
  }

  // Limite de 2 links para free
  if (!isPro) {
    const { count } = await supabase
      .from("links")
      .select("id", { count: "exact", head: true })
      .eq("user_id", userId);

    if ((count ?? 0) >= 1) {
      return NextResponse.json(
        {
          error:
            "Você atingiu o limite de 1 link do plano Gratuito. Faça upgrade para o Pro.",
          limitReached: true,
        },
        { status: 403 },
      );
    }
  }

  let slug =
    customSlug && customSlug !== "" ? customSlug.toLowerCase().trim() : "";

  if (slug) {
    // Verificar se slug personalizado já existe
    const { data: existing } = await supabase
      .from("links")
      .select("id")
      .eq("slug", slug)
      .maybeSingle();

    if (existing) {
      return NextResponse.json(
        { error: "Este slug já está em uso. Escolha outro." },
        { status: 409 },
      );
    }
  } else {
    // Gerar slug único automaticamente
    let attempts = 0;
    while (attempts < 10) {
      const candidate = generateSlug();
      const { data: existing } = await supabase
        .from("links")
        .select("id")
        .eq("slug", candidate)
        .maybeSingle();

      if (!existing) {
        slug = candidate;
        break;
      }
      attempts++;
    }

    if (!slug) {
      return NextResponse.json(
        { error: "Não foi possível gerar um slug único. Tente novamente." },
        { status: 500 },
      );
    }
  }

  const fullPhone = "55" + digits;
  const cleanMessage = (message ?? "").trim() || null;

  // Links do plano Free expiram em 90 dias
  const expiresAt = isPro
    ? undefined
    : new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString();

  const { data, error } = await supabase
    .from("links")
    .insert({
      slug,
      phone: fullPhone,
      message: cleanMessage,
      user_id: userId,
      ...(expiresAt ? { expires_at: expiresAt } : {}),
    })
    .select("slug")
    .single();

  if (error) {
    // slug duplicado por race condition
    if (error.code === "23505") {
      return NextResponse.json(
        { error: "Este slug já está em uso. Tente novamente." },
        { status: 409 },
      );
    }
    return NextResponse.json(
      { error: "Erro ao salvar o link." },
      { status: 500 },
    );
  }

  const host = req.headers.get("host") ?? "";
  const proto = host.startsWith("localhost") ? "http" : "https";
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? `${proto}://${host}`;

  return NextResponse.json(
    { slug: data.slug, shortUrl: `${baseUrl}/zap/${data.slug}` },
    { status: 201 },
  );
}

export async function GET() {
  const authClient = await createServerClient();
  const {
    data: { user },
  } = await authClient.auth.getUser();

  if (!user) {
    return NextResponse.json({ authenticated: false });
  }

  const admin = createAdminClient();
  const [{ data: profile }, { count }] = await Promise.all([
    admin.from("profiles").select("is_pro").eq("id", user.id).maybeSingle(),
    admin
      .from("links")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id),
  ]);

  return NextResponse.json({
    authenticated: true,
    isPro: profile?.is_pro ?? false,
    linksCount: count ?? 0,
  });
}
