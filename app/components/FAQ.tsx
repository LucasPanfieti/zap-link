const faqs = [
  {
    q: "O que é um link direto para WhatsApp?",
    a: "É um link no formato wa.me/número que abre uma conversa direto no WhatsApp, sem precisar salvar o contato. Ideal para negócios, atendimento e marketing.",
  },
  {
    q: "Como gerar um link para WhatsApp com mensagem?",
    a: "Preencha o número e a mensagem desejada no formulário acima e clique em Gerar Link. O link vai incluir sua mensagem pré-definida automaticamente.",
  },
  {
    q: "Precisa pagar ou criar conta?",
    a: "Não. O ZapLink é 100% gratuito e não exige cadastro. Gere links ilimitados sem nenhuma restrição.",
  },
  {
    q: "Funciona para WhatsApp Business?",
    a: "Sim! O link gerado funciona tanto para números pessoais quanto para o WhatsApp Business.",
  },
  {
    q: "Para que serve o QR Code gerado?",
    a: "O QR Code permite que qualquer pessoa aponte a câmera do celular e abra a conversa no WhatsApp direto — sem digitar nada. Ótimo para cartões de visita, flyers e redes sociais.",
  },
  {
    q: "O link gerado expira?",
    a: "Não. Os links wa.me são permanentes e não expiram. Você pode usar o mesmo link pelo tempo que quiser.",
  },
];

export default function FAQ() {
  const border = "1px solid rgba(0,217,111,0.15)";
  return (
    <section
      className="relative z-10 max-w-[680px] mx-auto px-6 mb-20"
      aria-label="Perguntas frequentes"
    >
      <h2
        className="font-[family-name:var(--font-syne)] font-extrabold text-2xl mb-6 text-center"
        style={{ color: "#E8F0EA" }}
      >
        Perguntas Frequentes
      </h2>
      <div
        className="rounded-3xl overflow-hidden"
        style={{ background: "#111713", border }}
      >
        {faqs.map((faq, i) => (
          <details
            key={i}
            className="group"
            style={{ borderBottom: i < faqs.length - 1 ? border : "none" }}
          >
            <summary
              className="flex items-center justify-between px-7 py-5 cursor-pointer list-none text-sm font-[family-name:var(--font-syne)] font-bold select-none transition-colors duration-150 hover:text-[#00D96F]"
              style={{ color: "#E8F0EA" }}
            >
              {faq.q}
              <span
                className="ml-4 shrink-0 text-base transition-transform duration-200 group-open:rotate-45"
                style={{ color: "#00D96F" }}
              >
                +
              </span>
            </summary>
            <p
              className="px-7 pb-5 text-sm leading-relaxed"
              style={{ color: "#6B7D70" }}
            >
              {faq.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
