#!/usr/bin/env node
/**
 * apply-lead.mjs — clona a landing page para um novo lead em milissegundos.
 *
 * Uso:
 *   node scripts/apply-lead.mjs --file leads/studio-lumiere.json
 *   node scripts/apply-lead.mjs --name "Studio Lumière" --slug studio-lumiere \
 *     --city "Campo Grande, MS" --whatsapp 5567999999999 \
 *     --instagram @studiolumiere --services "Harmonização Facial,Limpeza de Pele,Laser"
 *   node scripts/apply-lead.mjs --json '{"nome_lead":"...","whatsapp":"..."}'
 *
 * Saídas:
 *   src/data/lead.ts   (configuração tipada consumida pela página)
 *   public/lead.json   (versão machine-readable, sem segredos)
 *
 * Sem dependências externas. Roda em Node 18+.
 */
import fs from "node:fs"
import path from "node:path"

const ROOT = path.resolve(import.meta.dirname, "..")

/* ------------------------------------------------------------------ args */

function parseArgs(argv) {
  const out = {}
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i]
    if (!token.startsWith("--")) continue
    const key = token.slice(2)
    const next = argv[i + 1]
    if (!next || next.startsWith("--")) {
      out[key] = true
      continue
    }
    out[key] = next
    i++
  }
  return out
}

function slugify(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " e ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
}

function normalizeWhatsApp(value) {
  let digits = String(value || "").replace(/\D/g, "")
  if (!digits) return ""
  if (!digits.startsWith("55") && (digits.length === 10 || digits.length === 11)) digits = "55" + digits
  return digits
}

function normalizeInstagram(value) {
  if (!value) return ""
  const raw = String(value).trim()
  if (!raw) return ""
  if (/^https?:\/\//i.test(raw)) return raw.replace(/\/+$/, "")
  return "https://instagram.com/" + raw.replace(/^@/, "").replace(/\s+/g, "")
}

function normalizeServices(value) {
  if (Array.isArray(value)) return value.map((s) => String(s).trim()).filter(Boolean)
  return String(value || "")
    .split(/[,;|]/)
    .map((s) => s.trim())
    .filter(Boolean)
}

function ufTimeZone(uf) {
  const map = {
    AC: "America/Rio_Branco",
    AM: "America/Manaus",
    MS: "America/Campo_Grande",
    MT: "America/Cuiaba",
    RO: "America/Porto_Velho",
    RR: "America/Boa_Vista",
    PA: "America/Belem",
    AP: "America/Belem",
    TO: "America/Araguaina",
    MA: "America/Fortaleza",
    CE: "America/Fortaleza",
    PI: "America/Fortaleza",
    RN: "America/Fortaleza",
    PB: "America/Fortaleza",
    PE: "America/Recife",
    AL: "America/Maceio",
    SE: "America/Maceio",
    BA: "America/Bahia",
    DF: "America/Sao_Paulo",
    GO: "America/Sao_Paulo",
    MG: "America/Sao_Paulo",
    ES: "America/Sao_Paulo",
    RJ: "America/Sao_Paulo",
    SP: "America/Sao_Paulo",
    PR: "America/Sao_Paulo",
    SC: "America/Sao_Paulo",
    RS: "America/Sao_Paulo",
  }
  return map[uf] || "America/Sao_Paulo"
}

/* --------------------------------------------------------------- catalog */

const SERVICE_CATALOG = [
  {
    keys: ["harmoniza", "botox", "toxina", "preench", "bioestim", "facial"],
    title: "Harmonização Facial",
    art: "brand",
    time: "60 a 90 min",
    text: "Um olhar atento para cada traço do seu rosto, com procedimentos minimamente invasivos e resultados naturais.",
    tags: ["Avaliação personalizada", "Toxina botulínica", "Preenchimento", "Bioestimuladores"],
  },
  {
    keys: ["limpeza", "pele", "acne", "cravo", "hidrat", "peeling"],
    title: "Limpeza de Pele",
    art: "product",
    time: "50 min",
    text: "Extração cuidadosa, hidratação e protocolos calmantes para devolver viço e equilíbrio à sua pele.",
    tags: ["Diagnóstico de pele", "Extração", "Hidratação", "Máscara calmante"],
  },
  {
    keys: ["laser", "depila", "mancha", "rejuvenesc"],
    title: "Laser & Depilação",
    art: "code",
    time: "30 a 60 min",
    text: "Tecnologia para depilação definitiva e tratamento de manchas, com conforto e segurança em cada sessão.",
    tags: ["Depilação a laser", "Manchas", "Rejuvenescimento", "Pós-tratamento"],
  },
  {
    keys: ["cabel", "colora", "mega", "mecha", "corte", "loiro", "hidrata"],
    title: "Cabelos & Coloração",
    art: "site",
    time: "2 a 4 h",
    text: "Coloração, mechas, mega hair e tratamentos que respeitam a estrutura dos fios e valorizam o seu tom.",
    tags: ["Coloração", "Mechas", "Mega hair", "Cronograma capilar"],
  },
  {
    keys: ["spa", "massagem", "drenagem", "manicure", "unha", "bem-estar", "depila"],
    title: "Spa & Bem-estar",
    art: "system",
    time: "60 a 120 min",
    text: "Massagens, rituais e manicure para desacelerar o corpo, aliviar a tensão e renovar a energia.",
    tags: ["Massagem relaxante", "Drenagem", "Manicure", "Rituais de spa"],
  },
]

const GENERIC_SERVICE = {
  art: "product",
  time: "sob avaliação",
  text: "Um protocolo desenhado para você, com avaliação cuidadosa, produtos profissionais e acompanhamento próximo.",
  tags: ["Avaliação", "Plano personalizado", "Acompanhamento", "Cuidados em casa"],
}

const CASE_CATALOG = {
  facial: {
    client: "Protocolo Lumière",
    mark: "leaf",
    kind: "Harmonização facial",
    title: "Resultados naturais, sem apagar a sua expressão.",
    metric: "4,9/5",
    metricLabel: "avaliação média nos protocolos faciais",
    year: "2025",
    mock: "doc",
    tint: ["#efe4d2", "#c9a865"],
  },
  limpeza: {
    client: "Ritual de Pele",
    mark: "watch",
    kind: "Limpeza profunda",
    title: "Uma pele que respira, iluminada de dentro para fora.",
    metric: "8 sem",
    metricLabel: "de acompanhamento para renovar a textura da pele",
    year: "2025",
    mock: "dashboard",
    tint: ["#dfe8d6", "#9fbf7a"],
  },
  cabelos: {
    client: "Cronograma Capilar",
    mark: "scribe",
    kind: "Cabelos e coloração",
    title: "Fios fortes, cor viva e brilho que dura.",
    metric: "12 sem",
    metricLabel: "para recuperar maciez e devolver o movimento",
    year: "2024",
    mock: "mobile",
    tint: ["#e6d9e4", "#b48aa8"],
  },
  laser: {
    client: "Pele Livre",
    mark: "slash",
    kind: "Depilação a laser",
    title: "Liberdade para a pele, em sessões tranquilas.",
    metric: "6 sessões",
    metricLabel: "protocolo médio para uma pele lisa e sem pelos",
    year: "2024",
    mock: "chat",
    tint: ["#d4e0ee", "#7d9cc4"],
  },
  noivas: {
    client: "Noivas & Eventos",
    mark: "knot",
    kind: "Beleza para eventos",
    title: "O cuidado completo para o dia mais fotografado.",
    metric: "360°",
    metricLabel: "pele, cabelo e unhas no mesmo ritual",
    year: "2024",
    mock: "chat",
    tint: ["#d4e0ee", "#7d9cc4"],
  },
}

const STEPS = [
  { name: "Raiz", when: "Primeira semana", title: "Diagnóstico", text: "Conversamos sobre a sua rotina, seus desejos e seu histórico. Você sai com um plano claro, um orçamento transparente e nenhuma surpresa." },
  { name: "Broto", when: "Semanas 1 e 2", title: "Protocolo", text: "Escolhemos juntas os ativos, as técnicas e o ritmo do tratamento. Cada sessão é ajustada ao que a sua pele e o seu cabelo pedem." },
  { name: "Ramo", when: "Semanas 3 a 6", title: "Experiência", text: "Ambiente calmo, mãos experientes e atenção do começo ao fim. Você acompanha a evolução em fotos e sente a diferença no espelho." },
  { name: "Copa", when: "A partir da 7ª semana", title: "Acompanhamento", text: "Ajustamos o protocolo, indicamos os cuidados em casa e mantemos a sua agenda cuidada. Beleza boa é a que se sustenta na rotina." },
]

const QUOTES = [
  { quote: "Cheguei para uma limpeza de pele e saí com um plano completo para o ano. Meu rosto nunca esteve tão calmo e uniforme.", name: "Ana Clara", role: "Cliente desde 2022", mark: "leaf" },
  { quote: "A harmonização ficou exatamente como eu queria: natural, leve, ainda eu. A avaliação foi honesta e sem pressa para vender.", name: "Marina Souza", role: "Cliente desde 2023", mark: "scribe" },
  { quote: "Depois da coloração, o cronograma capilar devolveu o brilho que eu achava que tinha perdido. Hoje o cabelo é a minha assinatura.", name: "Juliana Prado", role: "Cliente desde 2021", mark: "watch" },
]

const PLANS = [
  { name: "Essencial", price: 290, unit: "sessão", text: "Uma experiência pontual para conhecer o studio e cuidar de você.", features: ["Avaliação inicial", "Protocolo de 50 minutos", "Cuidados para casa", "Agendamento flexível"], cta: "Agendar sessão" },
  { name: "Studio", price: 890, quarterly: 801, unit: "/mo", text: "Acompanhamento mensal para quem quer transformar o cuidado em rotina.", features: ["Duas sessões por mês", "Protocolo personalizado", "Prioridade na agenda", "Desconto em produtos"], cta: "Agendar avaliação", featured: true, badge: "Mais escolhido" },
  { name: "Signature", price: null, text: "Um plano completo, com protocolo exclusivo e acompanhamento próximo.", features: ["Protocolo sob medida", "Sessões ilimitadas*", "Consultoria de imagem", "Atendimento prioritário"], cta: "Falar com o studio" },
]

const FAQ = [
  { q: "Como funciona a primeira visita?", a: "A primeira visita é uma avaliação de 40 minutos. Conversamos sobre seus hábitos, analisamos pele e cabelo e montamos um protocolo com valores e prazos claros. Não há compromisso de fechar um pacote no mesmo dia." },
  { q: "Preciso de indicação médica?", a: "Para procedimentos minimamente invasivos, pedimos uma avaliação clínica prévia. Nossa equipe orienta você sobre os exames e cuidados necessários antes de qualquer aplicação." },
  { q: "Quais são as formas de pagamento?", a: "Aceitamos Pix, débito, crédito em até 6x e programas mensais recorrentes. Os valores são sempre apresentados antes do início do protocolo." },
  { q: "Posso remarcar meu horário?", a: "Sim. Pedimos apenas 24 horas de antecedência para que outra cliente possa aproveitar o horário. Remarcações feitas com mais de 24 horas não têm custo." },
  { q: "O studio atende homens?", a: "Atendemos todos os gêneros. Os protocolos faciais, corporais e capilares são adaptados à anatomia e aos objetivos de cada pessoa." },
  { q: "Como escolho o protocolo ideal?", a: "Você não precisa decidir sozinha. Na avaliação, consideramos seu tipo de pele, rotina, orçamento e o resultado que deseja alcançar. A recomendação é sempre personalizada." },
]

/* ----------------------------------------------------------------- build */

function buildContent(lead) {
  const services = []
  const used = new Set()
  const haystack = lead.especialidades.join(" ").toLowerCase()

  for (const name of lead.especialidades) {
    const needle = name.toLowerCase()
    const match = SERVICE_CATALOG.find((s) => s.keys.some((k) => needle.includes(k) || k === needle))
    if (match) {
      if (used.has(match.title)) continue
      used.add(match.title)
      const { keys, ...service } = match
      services.push(service)
    } else {
      const title = name.replace(/\s+/g, " ").trim()
      if (used.has(title)) continue
      used.add(title)
      services.push({ title, ...GENERIC_SERVICE })
    }
  }

  // categorias do letreiro do topo, derivadas dos serviços reais
  const categories = [
    { name: "Facial", mark: "leaf", type: "serif", re: /facial|pele|harmon|limpeza/ },
    { name: "Corporal", mark: "venn", type: "sans", re: /corporal|massagem|drenagem|spa/ },
    { name: "Capilar", mark: "knot", type: "heavy", re: /cabel|colora|mega|mecha/ },
    { name: "Laser", mark: "slash", type: "heavy", re: /laser|depila/ },
    { name: "Spa", mark: "watch", type: "serif", re: /spa|manicure|unha|bem-estar/ },
  ]
  const logos = categories
    .filter((c) => services.some((s) => c.re.test(s.title.toLowerCase())))
    .map(({ re, ...rest }) => rest)

  const has = (re) => re.test(haystack)
  const caseKeys = []
  if (has(/harmoniza|facial|botox|preench|bioestim/)) caseKeys.push("facial")
  if (has(/limpeza|pele|acne|peeling/)) caseKeys.push("limpeza")
  if (has(/cabel|colora|mega|mecha/)) caseKeys.push("cabelos")
  if (has(/laser|depila|mancha/)) caseKeys.push("laser")
  if (has(/noiva|evento|debutante/)) caseKeys.push("noivas")
  if (!caseKeys.length) caseKeys.push("facial")
  const cases = caseKeys.slice(0, 4).map((k) => ({ ...CASE_CATALOG[k] }))

  return { services, logos, cases }
}

/* ------------------------------------------------------------------ main */

const args = parseArgs(process.argv.slice(2))

let input = {}
if (args.file) {
  input = JSON.parse(fs.readFileSync(path.resolve(ROOT, String(args.file)), "utf8"))
}
if (args.json) {
  input = { ...input, ...JSON.parse(String(args.json)) }
}

const explicit = {
  nome_lead: args.name,
  slug_repo: args.slug,
  cidade_estado: args.city,
  whatsapp: args.whatsapp,
  instagram: args.instagram,
  endereco: args.address,
  especialidades: args.services,
  variante_tema: args.theme,
  email: args.email,
  horarios: args.hours,
  anos_experiencia: args.years,
}
for (const [k, v] of Object.entries(explicit)) if (v !== undefined) input[k] = v

const nome_lead = String(input.nome_lead || "Studio Lumière Estética e Beleza").trim()
const slug_repo = slugify(input.slug_repo || nome_lead)
const cidade_estado = String(input.cidade_estado || "Campo Grande, MS").trim()
const whatsapp = normalizeWhatsApp(input.whatsapp || "5567999999999")
const instagram = normalizeInstagram(input.instagram || "")
const endereco = String(input.endereco || "Rua Antônio Maria Coelho, 2100 — Jardim dos Estados").trim()
const especialidades = normalizeServices(
  input.especialidades || ["Harmonização Facial", "Limpeza de Pele", "Laser", "Coloração", "Mega Hair", "Manicure", "Spa"],
)
const variante_tema = String(input.variante_tema || "default").toLowerCase() === "autumn" ? "autumn" : "default"
const email = String(input.email || `contato@${slug_repo.split("-").slice(0, 2).join("")}.com.br`).trim()
const horarios = String(input.horarios || "Seg a sex, 9h às 19h · Sáb, 9h às 14h").trim()
const anos_experiencia = Number(input.anos_experiencia) || 12
const video = input.video === null ? null : String(input.video || "/media/site.mp4").trim()
const video_poster = input.video_poster === null ? null : String(input.video_poster || "/media/site-poster.jpg").trim()

if (!whatsapp || whatsapp.length < 10) {
  console.error("\n[erro] whatsapp inválido. Informe DDI+DDD+número, apenas dígitos (ex.: 5567999999999).\n")
  process.exit(1)
}
if (!especialidades.length) {
  console.error("\n[erro] informe ao menos um serviço em especialidades.\n")
  process.exit(1)
}

const [cidade, ufRaw] = cidade_estado.split(",").map((s) => s.trim())
const uf = (ufRaw || "").toUpperCase().slice(0, 2)
const timeZone = ufTimeZone(uf)
const mapsQuery = [nome_lead, endereco, cidade_estado].filter(Boolean).join(" ")
const mapsUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapsQuery)
const waBase = (servico) =>
  `https://wa.me/${whatsapp}?text=` +
  encodeURIComponent(`Olá, ${nome_lead}! Vim pelo site e gostaria de agendar ${servico}. Podemos conversar?`)

const build = buildContent({ especialidades })
const lead = {
  nome_lead,
  slug_repo,
  cidade_estado,
  whatsapp,
  instagram,
  endereco,
  especialidades,
  variante_tema,
  email,
  horarios,
  anos_experiencia,
  uf,
}

const servicesBlock = {
  kicker: "O que cuidamos",
  title: "Um studio para a sua pele, o seu cabelo e o seu bem-estar.",
  text: "Escolha uma sessão pontual ou um programa completo. Em ambos os casos, o cuidado é desenhado para você.",
  items: build.services,
}

const workBlock = {
  kicker: "Protocolos em destaque",
  title: "Cuidados que viram rotina.",
  next: "Seu próximo cuidado começa aqui",
  items: build.cases,
}

const contactLinks = [
  { label: "WhatsApp", href: waBase("uma avaliação") },
  ...(instagram ? [{ label: "Instagram", href: instagram }] : []),
  { label: "Como chegar", href: mapsUrl },
]

const footerBlock = {
  columns: [
    {
      title: "Studio",
      links: [
        { label: "Sobre", href: "#about" },
        { label: "Protocolos", href: "#work" },
        { label: "Experiência", href: "#process" },
        { label: "Programas", href: "#pricing" },
      ],
    },
    {
      title: "Cuidados",
      links: build.services.slice(0, 4).map((s) => ({ label: s.title, href: "#services" })),
    },
    { title: "Contato", links: contactLinks },
  ],
  city: cidade,
  timeZone,
  note: "Feito com calma, no ritmo da beleza.",
}

const landingProps = {
  brand: nome_lead,
  links: [
    { label: "Serviços", href: "#services" },
    { label: "Protocolos", href: "#work" },
    { label: "Experiência", href: "#process" },
    { label: "Programas", href: "#pricing" },
    { label: "Dúvidas", href: "#faq" },
  ],
  status: `Agenda aberta em ${cidade} · avaliação com hora marcada`,
  hero: {
    lead: "Beleza que se",
    words: ["cuida", "renova", "ilumina", "sente"],
    tail: "todos os dias.",
    trusted: "Protocolos para rosto, corpo e cabelo",
    cue: "Desça para conhecer o studio",
  },
  logos: build.logos,
  manifesto: {
    kicker: "Sobre o studio",
    text: `Nascemos em ${cidade} para cuidar da beleza com a calma que ela merece. [team] Cada protocolo começa com uma avaliação honesta e é desenhado para a sua pele, o seu cabelo e a sua rotina. [chart] O resultado aparece no espelho, mas também na forma como você se sente.`,
  },
  stats: [
    { value: anos_experiencia, label: `anos cuidando de beleza em ${cidade}` },
    { value: 2400, suffix: "+", label: "clientes atendidas desde a fundação" },
    { value: 4.9, decimals: 1, suffix: "/5", label: "avaliação média no Google" },
    { value: build.services.length * 7 + 3, label: "protocolos exclusivos no studio" },
  ],
  services: servicesBlock,
  work: workBlock,
  process: { kicker: "Como funciona", title: "Da avaliação ao seu novo ritual.", steps: STEPS },
  quotes: QUOTES,
  pricing: {
    kicker: "Programas",
    title: "Valores claros, sem surpresas no fim do mês.",
    text: "Todo programa começa com uma avaliação e um protocolo escrito.",
    plans: PLANS,
    quarterlyNote: "economize 10%",
  },
  faq: {
    kicker: "Dúvidas",
    title: "O que as clientes perguntam primeiro.",
    text: "Ficou alguma dúvida? Escreva para nós. Respondemos todos os e-mails.",
    items: FAQ,
  },
  cta: {
    title: "Vamos cuidar de você?",
    text: `Agende sua avaliação no ${nome_lead}. Em uma conversa tranquila, montamos o protocolo ideal para a sua pele, seu cabelo e sua rotina.`,
    button: "Agendar pelo WhatsApp",
  },
  footer: footerBlock,
  email,
  currency: "R$ ",
  season: variante_tema === "autumn" ? "autumn" : "summer",
  seed: variante_tema === "autumn" ? 23 : 7,
  theme: "light",
  themeToggle: true,
  photo: null,
  video,
  videoPoster: video_poster,
}

/* ----------------------------------------------------------------- write */

const j = (value, indent = 2) => JSON.stringify(value, null, indent).replace(/\n/g, "\n")

const file = `// =============================================================================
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
export const lead: Lead = ${j(lead)}

export const brand = lead.nome_lead
export const cityLabel = lead.cidade_estado
export const instagramUrl = lead.instagram
export const mapsUrl = ${JSON.stringify(mapsUrl)}

/** Monta um link de WhatsApp com mensagem pré-preenchida em PT-BR. */
export function waLink(servico = "uma avaliação"): string {
  const mensagem = \`Olá, \${lead.nome_lead}! Vim pelo site e gostaria de agendar \${servico}. Podemos conversar?\`
  return \`https://wa.me/\${lead.whatsapp}?text=\${encodeURIComponent(mensagem)}\`
}

/** Converte o retorno de \`onBook\` do componente em um serviço legível. */
export function serviceFromOrigin(origin: string): string {
  if (origin.startsWith("plan:")) return \`o programa \${origin.slice(5)}\`
  if (origin === "work") return "um protocolo"
  if (origin === "finale") return "uma avaliação"
  return "uma avaliação"
}

/** Props completas da landing page. */
export const landingProps: OverstoryStudioLandingProps = ${j(landingProps)}
`

const outLead = path.join(ROOT, "src", "data", "lead.ts")
fs.mkdirSync(path.dirname(outLead), { recursive: true })
fs.writeFileSync(outLead, file, "utf8")

const publicData = {
  ...lead,
  links: {
    whatsapp: waBase("uma avaliação"),
    instagram: instagram || null,
    mapa: mapsUrl,
  },
}
const outJson = path.join(ROOT, "public", "lead.json")
fs.mkdirSync(path.dirname(outJson), { recursive: true })
fs.writeFileSync(outJson, JSON.stringify(publicData, null, 2) + "\n", "utf8")

console.log(`\n✓ Lead aplicado: ${nome_lead}`)
console.log(`  repositório : ${slug_repo}`)
console.log(`  cidade      : ${cidade_estado} (${timeZone})`)
console.log(`  tema        : ${variante_tema} → season "${landingProps.season}"`)
console.log(`  serviços    : ${build.services.map((s) => s.title).join(", ")}`)
console.log(`  whatsapp    : ${waBase("uma avaliação")}`)
console.log(`  arquivos    : src/data/lead.ts, public/lead.json\n`)
