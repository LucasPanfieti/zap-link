import Link from "next/link";

export default function StatsNotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      style={{ backgroundColor: "#0A0E0B", color: "#E8F0EA" }}
    >
      <div className="max-w-sm flex flex-col items-center gap-5">
        <p
          className="font-syne font-extrabold"
          style={{ fontSize: "5rem", color: "#00D96F", lineHeight: 1 }}
        >
          404
        </p>
        <h1 className="font-syne font-bold text-xl">Link não encontrado</h1>
        <p className="text-sm" style={{ color: "#6B7D70" }}>
          Não existe nenhum link encurtado com esse slug.
        </p>
        <Link
          href="/"
          className="mt-2 rounded-full px-8 py-3 font-syne font-bold text-sm transition-transform active:scale-95"
          style={{ background: "#00D96F", color: "#0A0E0B" }}
        >
          Criar um link
        </Link>
      </div>
    </div>
  );
}
