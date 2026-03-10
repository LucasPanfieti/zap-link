import { notFound, redirect } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/server";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ZapRedirectPage({ params }: Props) {
  const { slug } = await params;

  // Slug básico sanitizado (evita injeção)
  if (!/^[a-z0-9_-]{1,30}$/i.test(slug)) notFound();

  const supabase = createAdminClient();

  const { data } = await supabase
    .from("links")
    .select("phone, message, expires_at")
    .eq("slug", slug)
    .maybeSingle();

  if (!data) notFound();

  // Verificar expiração
  if (data.expires_at && new Date(data.expires_at) <= new Date()) {
    return (
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "#0A0E0B",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
          color: "#E8F0EA",
          padding: "2rem",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>⏳</div>
        <h1
          style={{
            fontSize: "1.5rem",
            fontWeight: 700,
            marginBottom: "0.5rem",
          }}
        >
          Este link expirou
        </h1>
        <p
          style={{
            color: "#6B7D70",
            marginBottom: "1.5rem",
            maxWidth: "360px",
          }}
        >
          Links do plano Free são válidos por 90 dias. Peça ao dono do link que
          crie um novo, ou faça upgrade para o{" "}
          <span style={{ color: "#00D96F" }}>Pro</span> e tenha links
          permanentes.
        </p>
        <a
          href="/"
          style={{
            background: "#00D96F",
            color: "#0A0E0B",
            fontWeight: 700,
            padding: "0.6rem 1.4rem",
            borderRadius: "0.5rem",
            textDecoration: "none",
          }}
        >
          Criar novo link
        </a>
      </div>
    );
  }

  // Incrementar cliques de forma atômica antes do redirect
  await supabase.rpc("increment_link_clicks", { link_slug: slug });

  const waUrl = data.message
    ? `https://wa.me/${data.phone}?text=${encodeURIComponent(data.message)}`
    : `https://wa.me/${data.phone}`;

  redirect(waUrl);
}
