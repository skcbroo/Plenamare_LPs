/**
 * Fonte única de branding e dados institucionais da Plenamare.
 * (Resolve o problema do nome hardcoded em ~80 arquivos do site antigo:
 *  aqui é o único lugar que muda.)
 *
 * ⚠️ PENDÊNCIAS a confirmar antes de ir ao ar:
 *  - WhatsApp oficial (UM só número verificado — regra do brandbook)
 *  - CNPJ, razão social e endereço (página de verificação / anti-golpe)
 *  - domínio definitivo
 */
export const SITE = {
  brand: "Plenamare",
  // Nome curto que aparece na ABA do navegador (sem tagline).
  titleTab: "Plenamare Ativos",
  // Marca completa — usada em og:site_name e no rodapé p/ a busca casar com
  // "Plenamare", "Plenamare Ativos" e "Plenamare Ativos Judiciais".
  brandFull: "Plenamare Ativos Judiciais",
  tagline: "Do aperto à vida plena.",
  // Pitch de elevador do brandbook, encurtado p/ meta description.
  description:
    "Você ganhou, mas o dinheiro demora. A Plenamare compra seu processo trabalhista e paga à vista — com segurança, sem cobrar nada e com seu advogado junto.",

  domain: "plenamare.com.br", // a confirmar

  // Contato — número oficial (mesmo da Nexos).
  whatsapp: {
    // formato internacional sem símbolos, p/ link wa.me
    number: "5561991867231",
    display: "(61) 99186-7231",
    // Mensagem pré-preenchida na conversa, no tom da marca.
    greeting:
      "Oi! Vi o site da Plenamare e quero saber como funciona a venda do meu processo.",
  },
  email: "contato@plenamare.com.br", // a confirmar

  // Dados de confiança (página "É seguro?").
  legal: {
    razaoSocial: "A DEFINIR", // razão social a confirmar
    cnpj: "64.534.322/0001-01",
    endereco: "Q SHN Quadra 1, Lote A — Asa Norte, Edifício Le Quartier, Brasília/DF",
  },

  social: {
    instagram: "https://instagram.com/", // a confirmar
    tiktok: "https://tiktok.com/", // a confirmar
  },
} as const;

/** Monta o link oficial do WhatsApp com a saudação no tom da marca. */
export function waLink(msg?: string): string {
  const text = encodeURIComponent(msg ?? SITE.whatsapp.greeting);
  return `https://wa.me/${SITE.whatsapp.number}?text=${text}`;
}

/** Navegação principal — LP de página única, âncoras root-relativas
 *  (o "/" na frente faz o link funcionar também a partir de /privacidade e /termos). */
export const NAV = [
  { href: "/#como-funciona", label: "Como funciona" },
  { href: "/#seguro", label: "É seguro?" },
  { href: "/#advogados", label: "Para advogados" },
  { href: "/blog", label: "Blog" },
  { href: "/#duvidas", label: "Dúvidas" },
] as const;
