// =============================================================================
// ARQUIVO GERADO POR scripts/apply-lead.mjs — não edite à mão sem necessidade.
// Para trocar de lead: node scripts/apply-lead.mjs --file leads/<slug>.json
// Toda a copy, contato e tema da landing page vive neste arquivo.
// =============================================================================
import type { OverstoryStudioLandingProps } from "../components/overstory-studio-landing"

export type ThemeVariant = "default" | "autumn"

export interface Lead {
  nome_lead: string
  slug_repo: string
  cidade_estado: string
  whatsapp: string
  instagram: string
  endereco: string
  especialidades: string[]
  variante_tema: ThemeVariant
  email: string
  horarios: string
  anos_experiencia: number
  uf: string
}

/** Dados brutos do lead. Fonte da verdade para contato, SEO e agendamento. */
export const lead: Lead = {
  "nome_lead": "Clinica Joel Quintana",
  "slug_repo": "clinica-joel-quintana",
  "cidade_estado": "Criciuma SC",
  "whatsapp": "5567992466329",
  "instagram": "",
  "endereco": "Rua Vitor Meirelles 350",
  "especialidades": [
    "Corte",
    "Escova e Penteados",
    "Coloração",
    "Mechas e Loiros",
    "Mega Hair",
    "Manicure e Pedicure",
    "Limpeza de Pele",
    "Maquiagem"
  ],
  "variante_tema": "default",
  "email": "contato@clinicajoel.com.br",
  "horarios": "Seg a sáb, sob agendamento",
  "anos_experiencia": 12,
  "uf": ""
}

export const brand = lead.nome_lead
export const cityLabel = lead.cidade_estado
export const instagramUrl = lead.instagram
export const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Clinica%20Joel%20Quintana%20Rua%20Vitor%20Meirelles%20350%20Criciuma%20SC"

/** Monta um link de WhatsApp com mensagem pré-preenchida em PT-BR. */
export function waLink(servico = "uma avaliação"): string {
  const mensagem = `Olá, ${lead.nome_lead}! Vim pelo site e gostaria de agendar ${servico}. Podemos conversar?`
  return `https://wa.me/${lead.whatsapp}?text=${encodeURIComponent(mensagem)}`
}

/** Converte o retorno de `onBook` do componente em um serviço legível. */
export function serviceFromOrigin(origin: string): string {
  if (origin.startsWith("plan:")) return `o programa ${origin.slice(5)}`
  if (origin === "work") return "um protocolo"
  if (origin === "finale") return "uma avaliação"
  return "uma avaliação"
}

/** Props completas da landing page. */
export const landingProps: OverstoryStudioLandingProps = {
  "brand": "Clinica Joel Quintana",
  "links": [
    {
      "label": "Serviços",
      "href": "#services"
    },
    {
      "label": "Protocolos",
      "href": "#work"
    },
    {
      "label": "Experiência",
      "href": "#process"
    },
    {
      "label": "Programas",
      "href": "#pricing"
    },
    {
      "label": "Dúvidas",
      "href": "#faq"
    }
  ],
  "status": "Agenda aberta em Criciuma SC · avaliação com hora marcada",
  "hero": {
    "lead": "Beleza que se",
    "words": [
      "cuida",
      "renova",
      "ilumina",
      "sente"
    ],
    "tail": "todos os dias.",
    "trusted": "Protocolos para rosto, corpo e cabelo",
    "cue": "Desça para conhecer o studio"
  },
  "logos": [
    {
      "name": "Facial",
      "mark": "leaf",
      "type": "serif"
    },
    {
      "name": "Corporal",
      "mark": "venn",
      "type": "sans"
    },
    {
      "name": "Capilar",
      "mark": "knot",
      "type": "heavy"
    },
    {
      "name": "Spa",
      "mark": "watch",
      "type": "serif"
    }
  ],
  "manifesto": {
    "kicker": "Sobre o studio",
    "text": "Nascemos em Criciuma SC para cuidar da beleza com a calma que ela merece. [team] Cada protocolo começa com uma avaliação honesta e é desenhado para a sua pele, o seu cabelo e a sua rotina. [chart] O resultado aparece no espelho, mas também na forma como você se sente."
  },
  "stats": [
    {
      "value": 12,
      "label": "anos cuidando de beleza em Criciuma SC"
    },
    {
      "value": 18,
      "label": "avaliações reais no Google"
    },
    {
      "value": 4.9,
      "decimals": 1,
      "suffix": "/5",
      "label": "avaliação média no Google"
    },
    {
      "value": 38,
      "label": "protocolos exclusivos no studio"
    }
  ],
  "services": {
    "kicker": "O que cuidamos",
    "title": "Um studio para a sua pele, o seu cabelo e o seu bem-estar.",
    "text": "Escolha uma sessão pontual ou um programa completo. Em ambos os casos, o cuidado é desenhado para você.",
    "items": [
      {
        "title": "Cabelos & Coloração",
        "art": "site",
        "time": "2 a 4 h",
        "text": "Coloração, mechas, mega hair e tratamentos que respeitam a estrutura dos fios e valorizam o seu tom.",
        "tags": [
          "Coloração",
          "Mechas",
          "Mega hair",
          "Cronograma capilar"
        ]
      },
      {
        "title": "Escova e Penteados",
        "art": "product",
        "time": "sob avaliação",
        "text": "Um protocolo desenhado para você, com avaliação cuidadosa, produtos profissionais e acompanhamento próximo.",
        "tags": [
          "Avaliação",
          "Plano personalizado",
          "Acompanhamento",
          "Cuidados em casa"
        ]
      },
      {
        "title": "Spa & Bem-estar",
        "art": "system",
        "time": "60 a 120 min",
        "text": "Massagens, rituais e manicure para desacelerar o corpo, aliviar a tensão e renovar a energia.",
        "tags": [
          "Massagem relaxante",
          "Drenagem",
          "Manicure",
          "Rituais de spa"
        ]
      },
      {
        "title": "Limpeza de Pele",
        "art": "product",
        "time": "50 min",
        "text": "Extração cuidadosa, hidratação e protocolos calmantes para devolver viço e equilíbrio à sua pele.",
        "tags": [
          "Diagnóstico de pele",
          "Extração",
          "Hidratação",
          "Máscara calmante"
        ]
      },
      {
        "title": "Maquiagem",
        "art": "product",
        "time": "sob avaliação",
        "text": "Um protocolo desenhado para você, com avaliação cuidadosa, produtos profissionais e acompanhamento próximo.",
        "tags": [
          "Avaliação",
          "Plano personalizado",
          "Acompanhamento",
          "Cuidados em casa"
        ]
      }
    ]
  },
  "work": {
    "kicker": "Protocolos em destaque",
    "title": "Cuidados que viram rotina.",
    "next": "Seu próximo cuidado começa aqui",
    "items": [
      {
        "client": "Ritual de Pele",
        "mark": "watch",
        "kind": "Limpeza profunda",
        "title": "Uma pele que respira, iluminada de dentro para fora.",
        "metric": "8 sem",
        "metricLabel": "de acompanhamento para renovar a textura da pele",
        "year": "2025",
        "mock": "dashboard",
        "tint": [
          "#dfe8d6",
          "#9fbf7a"
        ]
      },
      {
        "client": "Cronograma Capilar",
        "mark": "scribe",
        "kind": "Cabelos e coloração",
        "title": "Fios fortes, cor viva e brilho que dura.",
        "metric": "12 sem",
        "metricLabel": "para recuperar maciez e devolver o movimento",
        "year": "2024",
        "mock": "mobile",
        "tint": [
          "#e6d9e4",
          "#b48aa8"
        ]
      }
    ]
  },
  "process": {
    "kicker": "Como funciona",
    "title": "Da avaliação ao seu novo ritual.",
    "steps": [
      {
        "name": "Raiz",
        "when": "Primeira semana",
        "title": "Diagnóstico",
        "text": "Conversamos sobre a sua rotina, seus desejos e seu histórico. Você sai com um plano claro, um orçamento transparente e nenhuma surpresa."
      },
      {
        "name": "Broto",
        "when": "Semanas 1 e 2",
        "title": "Protocolo",
        "text": "Escolhemos juntas os ativos, as técnicas e o ritmo do tratamento. Cada sessão é ajustada ao que a sua pele e o seu cabelo pedem."
      },
      {
        "name": "Ramo",
        "when": "Semanas 3 a 6",
        "title": "Experiência",
        "text": "Ambiente calmo, mãos experientes e atenção do começo ao fim. Você acompanha a evolução em fotos e sente a diferença no espelho."
      },
      {
        "name": "Copa",
        "when": "A partir da 7ª semana",
        "title": "Acompanhamento",
        "text": "Ajustamos o protocolo, indicamos os cuidados em casa e mantemos a sua agenda cuidada. Beleza boa é a que se sustenta na rotina."
      }
    ]
  },
  "quotes": [
    {
      "quote": "Cheguei para uma limpeza de pele e saí com um plano completo para o ano. Meu rosto nunca esteve tão calmo e uniforme.",
      "name": "Ana Clara",
      "role": "Cliente desde 2022",
      "mark": "leaf"
    },
    {
      "quote": "A harmonização ficou exatamente como eu queria: natural, leve, ainda eu. A avaliação foi honesta e sem pressa para vender.",
      "name": "Marina Souza",
      "role": "Cliente desde 2023",
      "mark": "scribe"
    },
    {
      "quote": "Depois da coloração, o cronograma capilar devolveu o brilho que eu achava que tinha perdido. Hoje o cabelo é a minha assinatura.",
      "name": "Juliana Prado",
      "role": "Cliente desde 2021",
      "mark": "watch"
    }
  ],
  "pricing": {
    "kicker": "Programas",
    "title": "Valores claros, sem surpresas no fim do mês.",
    "text": "Todo programa começa com uma avaliação e um protocolo escrito.",
    "plans": [
      {
        "name": "Essencial",
        "price": 290,
        "unit": "sessão",
        "text": "Uma experiência pontual para conhecer o studio e cuidar de você.",
        "features": [
          "Avaliação inicial",
          "Protocolo de 50 minutos",
          "Cuidados para casa",
          "Agendamento flexível"
        ],
        "cta": "Agendar sessão"
      },
      {
        "name": "Studio",
        "price": 890,
        "quarterly": 801,
        "unit": "/mo",
        "text": "Acompanhamento mensal para quem quer transformar o cuidado em rotina.",
        "features": [
          "Duas sessões por mês",
          "Protocolo personalizado",
          "Prioridade na agenda",
          "Desconto em produtos"
        ],
        "cta": "Agendar avaliação",
        "featured": true,
        "badge": "Mais escolhido"
      },
      {
        "name": "Signature",
        "price": null,
        "text": "Um plano completo, com protocolo exclusivo e acompanhamento próximo.",
        "features": [
          "Protocolo sob medida",
          "Sessões ilimitadas*",
          "Consultoria de imagem",
          "Atendimento prioritário"
        ],
        "cta": "Falar com o studio"
      }
    ],
    "quarterlyNote": "economize 10%"
  },
  "faq": {
    "kicker": "Dúvidas",
    "title": "O que as clientes perguntam primeiro.",
    "text": "Ficou alguma dúvida? Escreva para nós. Respondemos todos os e-mails.",
    "items": [
      {
        "q": "Como funciona a primeira visita?",
        "a": "A primeira visita é uma avaliação de 40 minutos. Conversamos sobre seus hábitos, analisamos pele e cabelo e montamos um protocolo com valores e prazos claros. Não há compromisso de fechar um pacote no mesmo dia."
      },
      {
        "q": "Preciso de indicação médica?",
        "a": "Para procedimentos minimamente invasivos, pedimos uma avaliação clínica prévia. Nossa equipe orienta você sobre os exames e cuidados necessários antes de qualquer aplicação."
      },
      {
        "q": "Quais são as formas de pagamento?",
        "a": "Aceitamos Pix, débito, crédito em até 6x e programas mensais recorrentes. Os valores são sempre apresentados antes do início do protocolo."
      },
      {
        "q": "Posso remarcar meu horário?",
        "a": "Sim. Pedimos apenas 24 horas de antecedência para que outra cliente possa aproveitar o horário. Remarcações feitas com mais de 24 horas não têm custo."
      },
      {
        "q": "O studio atende homens?",
        "a": "Atendemos todos os gêneros. Os protocolos faciais, corporais e capilares são adaptados à anatomia e aos objetivos de cada pessoa."
      },
      {
        "q": "Como escolho o protocolo ideal?",
        "a": "Você não precisa decidir sozinha. Na avaliação, consideramos seu tipo de pele, rotina, orçamento e o resultado que deseja alcançar. A recomendação é sempre personalizada."
      }
    ]
  },
  "cta": {
    "title": "Vamos cuidar de você?",
    "text": "Agende sua avaliação no Clinica Joel Quintana. Em uma conversa tranquila, montamos o protocolo ideal para a sua pele, seu cabelo e sua rotina.",
    "button": "Agendar pelo WhatsApp"
  },
  "footer": {
    "columns": [
      {
        "title": "Studio",
        "links": [
          {
            "label": "Sobre",
            "href": "#about"
          },
          {
            "label": "Protocolos",
            "href": "#work"
          },
          {
            "label": "Experiência",
            "href": "#process"
          },
          {
            "label": "Programas",
            "href": "#pricing"
          }
        ]
      },
      {
        "title": "Cuidados",
        "links": [
          {
            "label": "Cabelos & Coloração",
            "href": "#services"
          },
          {
            "label": "Escova e Penteados",
            "href": "#services"
          },
          {
            "label": "Spa & Bem-estar",
            "href": "#services"
          },
          {
            "label": "Limpeza de Pele",
            "href": "#services"
          }
        ]
      },
      {
        "title": "Contato",
        "links": [
          {
            "label": "WhatsApp",
            "href": "https://wa.me/5567992466329?text=Ol%C3%A1%2C%20Clinica%20Joel%20Quintana!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.%20Podemos%20conversar%3F"
          },
          {
            "label": "Como chegar",
            "href": "https://www.google.com/maps/search/?api=1&query=Clinica%20Joel%20Quintana%20Rua%20Vitor%20Meirelles%20350%20Criciuma%20SC"
          }
        ]
      }
    ],
    "city": "Criciuma SC",
    "timeZone": "America/Sao_Paulo",
    "note": "Feito com calma, no ritmo da beleza."
  },
  "email": "contato@clinicajoel.com.br",
  "currency": "R$ ",
  "season": "summer",
  "seed": 7,
  "theme": "light",
  "themeToggle": true,
  "photo": null,
  "video": "/media/site.mp4",
  "videoPoster": "/media/site-poster.jpg"
}
