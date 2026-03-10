export default function Footer() {
  return (
    <footer
      className="relative z-10 text-center py-8 text-xs"
      style={{ borderTop: "1px solid rgba(0,217,111,0.15)", color: "#6B7D70" }}
    >
      Feito com ♥ — ZapLink © {new Date().getFullYear()} · Todos os direitos reservados
    </footer>
  );
}
