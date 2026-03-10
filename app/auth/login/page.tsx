"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createBrowserClient } from "@/lib/supabase/client";
import Link from "next/link";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [signedUp, setSignedUp] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createBrowserClient();

    if (mode === "login") {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        setError(
          error.message === "Invalid login credentials"
            ? "E-mail ou senha incorretos."
            : error.message,
        );
      } else {
        router.push("/dashboard");
      }
    } else {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) {
        setError(error.message);
      } else {
        setSignedUp(true);
      }
    }

    setLoading(false);
  };

  const border = "1px solid rgba(0,217,111,0.15)";

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "#0A0E0B", color: "#E8F0EA" }}
    >
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 40%, rgba(0,217,111,0.06) 0%, transparent 70%)",
        }}
      />

      <Header minimal />

      <div className="relative z-10 flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm flex flex-col gap-6">
          {signedUp ? (
            <div
              className="rounded-2xl p-8 flex flex-col items-center gap-4 text-center"
              style={{ background: "#111713", border }}
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center"
                style={{
                  background: "rgba(0,217,111,0.10)",
                  border: "1px solid rgba(0,217,111,0.2)",
                }}
              >
                <svg
                  className="w-7 h-7"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#00D96F"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h2
                className="font-syne font-bold text-xl"
                style={{ color: "#E8F0EA" }}
              >
                Conta criada!
              </h2>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#6B7D70" }}
              >
                Sua conta foi criada com sucesso. Agora faça login para acessar
                o painel.
              </p>
              <button
                onClick={() => {
                  setSignedUp(false);
                  setMode("login");
                  setPassword("");
                }}
                className="w-full rounded-xl py-3 font-syne font-bold text-sm"
                style={{ background: "#00D96F", color: "#0A0E0B" }}
              >
                Fazer login
              </button>
            </div>
          ) : (
            <div
              className="rounded-2xl p-8 flex flex-col gap-5"
              style={{ background: "#111713", border }}
            >
              {/* Toggle */}
              <div
                className="flex rounded-xl overflow-hidden"
                style={{ border: "1px solid rgba(0,217,111,0.12)" }}
              >
                {(["login", "signup"] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => {
                      setMode(m);
                      setError("");
                    }}
                    className="flex-1 py-2.5 text-sm font-syne font-bold transition-colors"
                    style={{
                      background:
                        mode === m ? "rgba(0,217,111,0.12)" : "transparent",
                      color: mode === m ? "#00D96F" : "#4D5E52",
                    }}
                  >
                    {m === "login" ? "Entrar" : "Criar conta"}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="login-email"
                    className="text-xs font-medium"
                    style={{ color: "#6B7D70" }}
                  >
                    E-mail
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    placeholder="seuemail@exemplo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full rounded-xl px-4 py-3 text-sm outline-none"
                    style={{
                      background: "#161C18",
                      border: "1px solid rgba(0,217,111,0.15)",
                      color: "#E8F0EA",
                    }}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="login-password"
                    className="text-xs font-medium"
                    style={{ color: "#6B7D70" }}
                  >
                    Senha
                  </label>
                  <input
                    id="login-password"
                    type="password"
                    placeholder={
                      mode === "signup" ? "Mínimo 6 caracteres" : "Sua senha"
                    }
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    className="w-full rounded-xl px-4 py-3 text-sm outline-none"
                    style={{
                      background: "#161C18",
                      border: "1px solid rgba(0,217,111,0.15)",
                      color: "#E8F0EA",
                    }}
                  />
                </div>

                {error && (
                  <p className="text-xs" style={{ color: "#e8b400" }}>
                    ⚠️ {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl py-3 font-syne font-bold text-sm transition-transform active:scale-95 disabled:opacity-60"
                  style={{ background: "#00D96F", color: "#0A0E0B" }}
                >
                  {loading
                    ? "Aguarde…"
                    : mode === "login"
                      ? "Entrar"
                      : "Criar conta"}
                </button>
              </form>
            </div>
          )}

          <p className="text-center text-xs" style={{ color: "#4D5E52" }}>
            Ainda não é Pro?{" "}
            <Link
              href="/#pro"
              className="hover:text-[#00D96F] transition-colors"
              style={{ color: "#6B7D70" }}
            >
              Ver planos
            </Link>
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
