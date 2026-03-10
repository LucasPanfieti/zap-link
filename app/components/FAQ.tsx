const faqs = [
  {
    q: "O que é o GeraLinkZap?",
    a: "É uma ferramenta para gerar links diretos para WhatsApp com mensagem pré-definida e QR Code. No plano gratuito, funciona sem cadastro. Com o plano Pro, você cria links curtos personalizados com painel de controle e estatísticas de cliques.",
  },
  {
    q: "Preciso criar uma conta para usar?",
    a: "Para gerar links wa.me e QR Codes, não — é 100% gratuito e sem cadastro. Para criar links curtos (/zap/slug) e acessar o painel com histórico, você precisa de uma conta gratuita.",
  },
  {
    q: "Qual a diferença entre o plano Free e o Pro?",
    a: "O Free permite criar 1 link curto. O Pro (R$19 único, vitalício) desbloqueia links ilimitados, slug personalizado, painel completo com estatísticas, links sem expiração e suporte prioritário.",
  },
  {
    q: "Os links curtos expiram?",
    a: "Sim, no plano Free os links expiram após 90 dias. No plano Pro, todos os links são permanentes e nunca expiram.",
  },
  {
    q: "Funciona para WhatsApp Business?",
    a: "Sim! Os links gerados funcionam tanto para números pessoais quanto para o WhatsApp Business.",
  },
  {
    q: "O pagamento do Pro é recorrente?",
    a: "Não. Você paga R$19 uma única vez e tem acesso vitalício ao GeraLinkZap Pro. Sem assinatura, sem renovação automática, sem surpresas.",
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
        className="font-space font-bold text-2xl mb-6 text-center"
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
              className="flex items-center justify-between px-7 py-5 cursor-pointer list-none text-sm font-space font-bold select-none transition-colors duration-150 hover:text-[#00D96F]"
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
