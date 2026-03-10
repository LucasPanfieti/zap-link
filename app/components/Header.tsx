"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { WhatsAppIcon } from "./icons";
import { createBrowserClient } from "@/lib/supabase/client";

type UserInfo = { email: string; isPro: boolean } | null;

export default function Header({ minimal = false }: { minimal?: boolean }) {
  const router = useRouter();
  const [userInfo, setUserInfo] = useState<UserInfo>(
    undefined as unknown as UserInfo,
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const loadUser = async () => {
    try {
      const res = await fetch("/api/me");
      if (!res.ok) {
        setUserInfo(null);
        return;
      }
      const data = await res.json();
      if (!data.authenticated) {
        setUserInfo(null);
        return;
      }
      setUserInfo({ email: data.email, isPro: data.isPro });
    } catch {
      setUserInfo(null);
    }
  };

  useEffect(() => {
    loadUser();

    const supabase = createBrowserClient();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      loadUser();
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    const supabase = createBrowserClient();
    await supabase.auth.signOut();
    setMenuOpen(false);
    setConfirmOpen(false);
    router.push("/");
  };

  const loaded = userInfo !== (undefined as unknown as UserInfo);
  const pathname = usePathname();

  const navTabs = [
    {
      href: "/",
      label: "Gerador",
      active: pathname === "/",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="w-3.5 h-3.5"
          style={{ opacity: pathname === "/" ? 1 : 0.7 }}
        >
          <path d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      href: "/dashboard",
      label: "Painel",
      active: pathname?.startsWith("/dashboard") ?? false,
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="w-3.5 h-3.5"
          style={{
            opacity: (pathname?.startsWith("/dashboard") ?? false) ? 1 : 0.7,
          }}
        >
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="3" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
          <rect x="14" y="14" width="7" height="7" />
        </svg>
      ),
    },
  ];

  return (
    <div className="sticky top-0 z-50">
      {/* Modal de confirmação de saída */}
      {confirmOpen && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center px-6"
          style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(6px)" }}
          onClick={() => setConfirmOpen(false)}
        >
          <div
            className="w-full max-w-xs rounded-2xl p-6 flex flex-col gap-5"
            style={{
              background: "#111713",
              border: "1px solid rgba(0,217,111,0.13)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p
                className="font-syne font-bold text-base"
                style={{ color: "#E8F0EA" }}
              >
                Realmente deseja sair?
              </p>
              <p className="text-xs mt-1" style={{ color: "#6B7D70" }}>
                Você precisará fazer login novamente.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmOpen(false)}
                className="flex-1 font-syne text-sm font-bold py-2.5 rounded-xl border transition-all duration-200 bg-[#161C18] border-[rgba(255,255,255,0.08)] text-[#6B7D70] hover:bg-[#1E2820] hover:border-[rgba(255,255,255,0.15)] hover:text-[#9EB3A4]"
              >
                Não
              </button>
              <button
                onClick={handleSignOut}
                className="flex-1 font-syne text-sm font-bold py-2.5 rounded-xl border transition-all duration-200 bg-[rgba(239,68,68,0.12)] border-[rgba(239,68,68,0.3)] text-[#F87171] hover:bg-[rgba(239,68,68,0.22)] hover:border-[rgba(239,68,68,0.5)] hover:text-[#FCA5A5]"
              >
                Sim
              </button>
            </div>
          </div>
        </div>
      )}
      <header
        className="flex items-center justify-between sm:grid sm:items-center px-6 sm:px-7 py-3.5 backdrop-blur-md"
        style={{
          gridTemplateColumns: "1fr auto 1fr",
          borderBottom: "1px solid rgba(0,217,111,0.13)",
          background: "rgba(10,14,11,0.75)",
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 font-space font-bold text-[1.35rem] leading-none tracking-tight shrink-0"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="w-8.5 h-8.5 rounded-[9px] flex items-center justify-center shrink-0"
            style={{
              backgroundColor: "#00D96F",
              boxShadow: "0 0 18px rgba(0,217,111,0.25)",
            }}
          >
            <WhatsAppIcon className="w-4.5 h-4.5 fill-zap-bg" />
          </div>
          <span>
            GeraLink<span style={{ color: "#00D96F" }}>Zap</span>
          </span>
        </Link>

        {/* Centro: nav tabs — só desktop */}
        <div className="hidden sm:flex items-center gap-1">
          {navTabs.map(({ href, label, active, icon }) => (
            <Link
              key={href}
              href={href}
              className={`inline-flex items-center gap-1.75 font-syne text-[0.8rem] font-bold px-4 py-1.75 rounded-[10px] border transition-all duration-180 tracking-[0.01em] ${
                active
                  ? "bg-[#161C18] border-[rgba(0,217,111,0.13)] text-[#E8F0EA]"
                  : "bg-transparent border-transparent text-[#6B7D70] hover:bg-[#161C18] hover:border-[rgba(0,217,111,0.08)] hover:text-[#E8F0EA]"
              }`}
            >
              {icon}
              {label}
            </Link>
          ))}
        </div>

        {/* Direita desktop: sessão */}
        <div className="hidden sm:flex items-center gap-3.5 justify-end">
          {loaded && userInfo ? (
            <>
              <div className="flex items-center gap-1.5">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  width="15"
                  height="15"
                  style={{ color: "#6B7D70", flexShrink: 0 }}
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                </svg>
                <span
                  className="text-[0.8rem] truncate max-w-45"
                  style={{ color: "#6B7D70" }}
                >
                  {userInfo.email}
                </span>
              </div>
              {userInfo.isPro ? (
                <span className="inline-flex items-center gap-1 font-syne text-xs font-bold px-3 py-1.5 rounded-full border bg-[rgba(0,217,111,0.12)] border-[rgba(0,217,111,0.28)] text-zap-green shadow-[0_0_12px_rgba(0,217,111,0.10)]">
                  <span style={{ filter: "drop-shadow(0 0 4px #00D96F)" }}>
                    ⚡
                  </span>{" "}
                  Pro
                </span>
              ) : (
                <Link
                  href="/pricing"
                  className="group inline-flex items-center gap-1.5 font-syne text-xs font-bold px-3 py-1.5 rounded-full border transition-all duration-200 bg-[rgba(107,125,112,0.10)] border-[rgba(107,125,112,0.22)] text-zap-muted hover:text-zap-green hover:border-zap-green hover:shadow-[0_0_14px_rgba(0,217,111,0.15)]"
                >
                  Seja Pro{" "}
                  <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                    →
                  </span>
                </Link>
              )}
              <button
                onClick={() => setConfirmOpen(true)}
                className="font-syne text-xs font-bold px-3 py-1.5 rounded-lg border transition-all duration-200 bg-zap-surface2 border-[rgba(255,255,255,0.06)] text-[#3A4A3F] hover:text-[#F87171] hover:border-[rgba(239,68,68,0.3)] hover:bg-[rgba(239,68,68,0.08)]"
              >
                Sair
              </button>
            </>
          ) : loaded && !userInfo ? (
            <Link
              href="/auth/login"
              className="text-xs font-medium px-4 py-1.5 rounded-full tracking-wider transition-colors hover:opacity-80"
              style={{
                background: "rgba(107,125,112,0.10)",
                border: "1px solid rgba(107,125,112,0.20)",
                color: "#9EB3A4",
              }}
            >
              Fazer login
            </Link>
          ) : (
            <div
              className="w-20 h-7 rounded-full animate-pulse"
              style={{ background: "rgba(0,217,111,0.06)" }}
            />
          )}
        </div>

        {/* Direita mobile: ícones de nav + hambúrguer */}
        <div className="sm:hidden flex items-center gap-1">
          {navTabs.map(({ href, active, icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className={`flex items-center justify-center w-9 h-9 rounded-[10px] border transition-all duration-180 ${
                active
                  ? "bg-[#161C18] border-[rgba(0,217,111,0.13)] text-[#E8F0EA]"
                  : "bg-transparent border-transparent text-[#6B7D70] hover:bg-[#161C18] hover:border-[rgba(0,217,111,0.08)] hover:text-[#E8F0EA]"
              }`}
            >
              {icon}
            </Link>
          ))}
          <button
            className="flex flex-col justify-center items-center w-9 h-9 gap-1.5 shrink-0"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
          >
            <span
              className="block w-5 h-0.5 transition-all duration-200"
              style={{
                background: "#E8F0EA",
                transform: menuOpen ? "translateY(8px) rotate(45deg)" : "none",
              }}
            />
            <span
              className="block w-5 h-0.5 transition-all duration-200"
              style={{
                background: "#E8F0EA",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="block w-5 h-0.5 transition-all duration-200"
              style={{
                background: "#E8F0EA",
                transform: menuOpen
                  ? "translateY(-8px) rotate(-45deg)"
                  : "none",
              }}
            />
          </button>
        </div>
      </header>

      {/* Menu mobile retrátil */}
      {menuOpen && (
        <div
          className="sm:hidden px-6 py-4 flex flex-col gap-3"
          style={{
            background: "rgba(10,14,11,0.97)",
            borderBottom: "1px solid rgba(0,217,111,0.12)",
            backdropFilter: "blur(12px)",
          }}
        >
          {loaded && userInfo && (
            <div
              className="flex items-center gap-2 pb-3"
              style={{ borderBottom: "1px solid rgba(0,217,111,0.08)" }}
            >
              <span
                className="text-xs truncate flex-1"
                style={{ color: "#6B7D70" }}
              >
                {userInfo.email}
              </span>
              {userInfo.isPro ? (
                <span className="inline-flex items-center gap-1 font-syne text-xs font-bold px-3 py-1.5 rounded-full border bg-[rgba(0,217,111,0.12)] border-[rgba(0,217,111,0.28)] text-zap-green shadow-[0_0_12px_rgba(0,217,111,0.10)]">
                  <span style={{ filter: "drop-shadow(0 0 4px #00D96F)" }}>
                    ⚡
                  </span>{" "}
                  Pro
                </span>
              ) : (
                <Link
                  href="/pricing"
                  onClick={() => setMenuOpen(false)}
                  className="group inline-flex items-center gap-1 font-syne text-xs font-bold px-3 py-1.5 rounded-full border transition-all duration-200 bg-[rgba(107,125,112,0.10)] border-[rgba(107,125,112,0.22)] text-zap-muted hover:text-zap-green hover:border-zap-green"
                >
                  Seja Pro{" "}
                  <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                    →
                  </span>
                </Link>
              )}
            </div>
          )}

          {loaded && userInfo ? (
            <button
              onClick={() => {
                setMenuOpen(false);
                setConfirmOpen(true);
              }}
              className="font-syne text-sm font-bold py-2.5 px-4 rounded-lg border text-left transition-all duration-200 bg-zap-surface2 border-[rgba(255,255,255,0.06)] text-[#3A4A3F] hover:text-[#F87171] hover:border-[rgba(239,68,68,0.3)] hover:bg-[rgba(239,68,68,0.08)]"
            >
              Sair
            </button>
          ) : loaded && !userInfo ? (
            <Link
              href="/auth/login"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium py-2.5 px-4 rounded-xl transition-colors hover:opacity-80"
              style={{
                background: "rgba(107,125,112,0.08)",
                border: "1px solid rgba(107,125,112,0.15)",
                color: "#9EB3A4",
              }}
            >
              Fazer login
            </Link>
          ) : null}
        </div>
      )}
    </div>
  );
}
