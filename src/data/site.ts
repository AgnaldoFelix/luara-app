/**
 * ============================================================
 *  CONTEÚDO DO SITE — EDITE TUDO AQUI
 * ============================================================
 *  Todos os textos, links e listas do site ficam neste arquivo.
 *  Substitua os valores marcados com [INSERIR ...] quando a
 *  Luara enviar as informações e fotos reais.
 * ============================================================
 */

import luaraPhoto from "@/assets/luara-enfermeira.png.asset.json";

export const site = {
  name: "Luara",
  photoUrl: new URL(
    luaraPhoto.url,
    "https://id-preview--7efcf692-7f94-481a-bc61-aff35e0d0a95.lovable.app",
  ).href,
  tagline: "Amamentação com acolhimento, informação e cuidado.",

  whatsappNumber: "5579981413894",
  whatsappMessage: "Olá, Luara! Vim pelo seu Instagram e gostaria de conhecer um pouco mais sobre o seu trabalho.",
  instagramUrl: "https://www.instagram.com/luara.amamentacao/",

  hero: {
    eyebrow: "Amamentação com acolhimento e informação",
    title: "Você não precisa passar pela amamentação sozinha.",
    subtitle:
      "Informação, acolhimento e orientação individualizada para tornar a sua experiência com a amamentação mais segura e leve.",
    primaryCta: "Quero falar com a Luara",
    secondaryCta: "Conheça meu trabalho",
  },

  about: {
    title: "Prazer, eu sou a Luara.",
    paragraphs: [
      "Sou enfermeira pela Universidade Estácio de Sergipe e consultora em amamentação pela Liga Maternar. Sou também a criadora da Conexão Amamentar, com foco na saúde materno-infantil, na amamentação e nos cuidados no pós-parto.",
      "Tenho mais de 5 anos de experiência na área de pediatria e experiência profissional na Rede D’Or – Hospital São Lucas, nas áreas de oncologia e hematologia.",
      "Atendo gestantes e mães em domicílio, em Aracaju e na Grande Aracaju, e por videochamada para diferentes regiões do Brasil. Cada atendimento considera as necessidades de cada mãe e bebê.",
    ],
    credentials: [
      "Enfermeira — Universidade Estácio de Sergipe · Aracaju/SE · 2025",
      "Consultora em Amamentação — Liga Maternar · 2025",
      "Criadora da Conexão Amamentar",
      "Habilitação em Furo Humanizado",
      "Capacitação em cuidados com o pós-parto",
      "Capacitação em Fotobiomodulação (Laserterapia)",
      "Capacitação em Kinesio Taping como terapia complementar",
    ],
  },

  // ⚠️ Confirmar com a Luara quais serviços ela realmente oferece.
  // Para remover um item, basta apagar a linha correspondente.
  services: [
    {
      icon: "sprout",
      title: "Preparação para amamentar",
      description:
        "Orientação ainda durante a gestação, para você chegar ao nascimento do bebê com mais segurança e informação.",
    },
    {
      icon: "hand-heart",
      title: "Pega e posicionamento",
      description:
        "Ajustes práticos de pega e posição para que as mamadas sejam mais confortáveis para você e para o bebê.",
    },
    {
      icon: "message-circle-heart",
      title: "Dificuldades na amamentação",
      description:
        "Apoio para atravessar os desafios que podem aparecer no caminho, com escuta e orientação individualizada.",
    },
    {
      icon: "heart-handshake",
      title: "Dor durante as mamadas",
      description:
        "Investigação cuidadosa das possíveis causas da dor e orientação para tornar o momento mais leve.",
    },
    {
      icon: "milk",
      title: "Ordenha e armazenamento",
      description:
        "Orientações sobre ordenha, armazenamento e oferta do leite de forma segura.",
    },
    {
      icon: "flower",
      title: "Apoio no pós-parto",
      description:
        "Acolhimento em um dos períodos mais intensos da maternidade, respeitando o seu tempo e as suas escolhas.",
    },
  ],

  identification: {
    title: "Talvez você tenha chegado até aqui porque...",
    items: [
      "está cheia de dúvidas sobre a amamentação;",
      "sente dor durante as mamadas;",
      "não sabe se a pega está correta;",
      "está insegura com a quantidade de leite;",
      "está vivendo um pós-parto mais difícil do que imaginava;",
      "gostaria de ter orientação antes mesmo do bebê nascer.",
    ],
    closing: "Você não precisa descobrir tudo sozinha.",
    cta: "Conversar com a Luara",
  },

  // ⚠️ Adaptar ao processo real de atendimento da Luara.
  howItWorks: {
    title: "Como funciona",
    steps: [
      {
        number: "01",
        title: "Primeiro contato",
        description:
          "Você entra em contato pelo WhatsApp e conta um pouco sobre o que está vivendo.",
      },
      {
        number: "02",
        title: "Conversa inicial",
        description:
          "Entendemos suas necessidades e identificamos como posso te orientar.",
      },
      {
        number: "03",
        title: "Atendimento",
        description:
          "Realizamos o atendimento de acordo com a sua necessidade.",
      },
      {
        number: "04",
        title: "Acompanhamento",
        description:
          "Você recebe orientações individualizadas para seguir com mais segurança.",
      },
    ],
  },

  // ✅ Depoimentos REAIS, autorizados pelas clientes (extraídos de conversas no WhatsApp/stories).
  testimonials: {
    title: "Histórias de quem já passou por aqui",
    items: [
      {
        text: "A consultoria mudou em 100% minha amamentação e me livrou de não poder amamentar por causa de uma mastite. Toda dor que eu achava que era normal foi embora, minha neném começou a dormir ainda melhor porque começou a mamar a quantidade que realmente precisava. Em 5 dias eu vi um resultado que eu levei meses para ver na primeira gestação. Não tenho palavras para agradecer, não somente pelos serviços, mas pela excelência com a qual você presta esses serviços.",
        author: "Rosânny Souza",
      },
      {
        text: "Sobre amamentação não tenho nem palavras, de verdade: você salvou o início da minha maternidade, e muito rápido. Hoje eu tenho a praticidade de só colocar ela no peito — antes eu tinha que ordenhar, colocar na mamadeira e ofertar pra ela ou dar a fórmula. Dou o peito dela em qualquer lugar, sem estresse, e as madrugadas estão menos exaustivas também. É só gratidão.",
        author: "Clara",
      },
      {
        text: "O taping fez uma diferença enorme pra mim: ajudou demais no inchaço e na retenção e, principalmente, naquela sensação de que os órgãos estão 'soltos', que eu sofri muito na minha outra cesárea. Dessa vez me senti muito mais segura e sustentada, e isso trouxe um alívio enorme. Esse acompanhamento faz a gente se sentir acolhida num momento tão sensível. Hoje em dia é raro encontrar profissionais tão humanos como você!",
        author: "Jéssica Bispo",
      },
      {
        text: "Que resultado incrível pós aplicação de taping! Além de ter me dado segurança e autonomia para conseguir executar minhas atividades pós cesárea, ainda devolveu autoestima. Seu cuidado, atenção e profissionalismo foram ímpares! Sem dúvida fez toda a diferença em minha recuperação!",
        author: "Rafaela",
      },
      {
        text: "Meu bebê engordou 2,5kg em um mês e já está com 5,450kg, só com aleitamento materno exclusivo. Estou muito feliz! Apresentar dificuldades no início da amamentação não é o desfecho final — confiem no processo e acreditem em vocês!",
        author: "Mayara Rodrigues",
      },
      {
        text: "Todo mundo me pergunta se não tenho medo de dar banho no Pedro. Mas, graças à consultoria que fiz com você, consigo dar o banho super tranquila. Foi fundamental!",
        author: "Mamãe do Pedro",
      },
      {
        text: "Passando só pra dar notícias: o Matheus tá ganhando peso direitinho e crescendo bem — na marca de 36g por dia nos últimos 15 dias!",
        author: "Jéssica Brenda",
      },
    ],
  },

  // ⚠️ Respostas editáveis — revisar com a Luara antes de publicar.
  faq: {
    title: "Dúvidas frequentes",
    items: [
      {
        question: "Quando devo procurar ajuda com a amamentação?",
        answer:
          "Sempre que você sentir que precisa. Pode ser por dor, dúvidas, insegurança ou simplesmente pela vontade de se preparar melhor. Não existe momento errado para buscar orientação.",
      },
      {
        question: "Preciso estar com dificuldades para buscar orientação?",
        answer:
          "Não. Muitas mães procuram orientação de forma preventiva, para se sentirem mais seguras e informadas — mesmo sem nenhuma dificuldade aparente.",
      },
      {
        question: "Posso procurar ajuda ainda durante a gestação?",
        answer:
          "Sim, e é um ótimo momento. A preparação durante a gestação pode fazer muita diferença nos primeiros dias com o bebê.",
      },
      {
        question: "Como funciona o atendimento?",
        answer:
          "Realizo atendimentos presenciais domiciliares e online, com foco na saúde materno-infantil, amamentação e cuidados no pós-parto. Os atendimentos são realizados mediante agendamento, e a duração varia conforme o serviço contratado e as necessidades de cada mãe e bebê. Pelo WhatsApp, conversamos sobre o que você precisa e combinamos o atendimento.",
      },
      {
        question: "O atendimento é presencial ou online?",
        answer:
          "Ofereço as duas modalidades. O atendimento presencial é realizado em domicílio, em Aracaju-SE e na região da Grande Aracaju, mediante agendamento. O atendimento online acontece por videochamada, para acompanhar e orientar gestantes e mães de diferentes regiões do Brasil.",
      },
      {
        question: "Como faço para agendar?",
        answer:
          "É só me chamar pelo WhatsApp. Conversamos sobre o que você está precisando e combinamos o melhor dia e horário.",
      },
    ],
  },

  finalCta: {
    title: "Amamentar também pode ser um processo de aprendizado.",
    text: "Se você sente que precisa de informação, orientação ou simplesmente de alguém para caminhar com você nesse processo, entre em contato.",
    primaryCta: "Quero falar com a Luara",
    secondaryCta: "Instagram",
  },

  // Crédito discreto de quem criou o site (aparece no rodapé).
  credit: {
    name: "Agnaldo Felix",
    linkedinUrl: "https://www.linkedin.com/in/agnaldofelix/",
  },
} as const;

/** Gera link genérico do WhatsApp (wa.me) com mensagem pronta. */
export function waLink(message: string = site.whatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Atendimento", href: "#atendimento" },
  { label: "Dúvidas", href: "#duvidas" },
] as const;
