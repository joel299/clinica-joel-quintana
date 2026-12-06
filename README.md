# Clinica Joel Quintana — Landing page para estética e beleza

Template de landing page em **PT-BR**, adaptado do componente
[`overstory-studio-landing`](https://kedhar-components.pages.dev/#overstory-studio-landing)
(React + TypeScript + GSAP), para **clínicas de estética, salões de beleza e studios
de bem-estar**. A página mantém a direção de arte original — copa de árvores,
parallax, scroll cinematográfico, tipografia editorial e animações de entrada —
com 100% dos textos, CTAs, metadados e exemplos reescritos para o nicho.

O projeto já vem aplicado ao lead **Clinica Joel Quintana** (Criciuma SC)
e pode ser clonado para outro lead com um comando.

> **Template aprovado (fonte única de verdade).** Esta pasta é o site de referência.
> Novos sites **devem** ser gerados por `../scripts/make-lead-site.mjs`, que copia
> esta pasta e troca apenas os dados do lead. **Regra obrigatória para qualquer agente:**
> copie o site aprovado e mantenha o corpo, a estrutura, o layout, os estilos, as imagens,
> os textos e a ordem das seções iguais. Altere somente valores que identificam ou
> permitem contatar/localizar o lead, por exemplo nome, telefone/WhatsApp, Instagram,
> endereço e cidade/UF. Só preencha um campo quando houver dado confirmado; quando não
> houver, deixe-o ausente/vazio e registre a pendência em `LEAD.md`. Nunca invente dados,
> substitua por dados fictícios, nem reescreva ou adapte a copy para o ramo do lead.
> O clone deve diferir do Studio somente nos dados permitidos e nos arquivos necessários
> para identificar/documentar o lead. O gerador confere os arquivos de estrutura e falha
> se qualquer um deles divergir.

---

## Stack

| Item | Versão |
| --- | --- |
| Next.js (App Router) | 15 |
| React | 19 |
| TypeScript | 5.9 (fixado) |
| GSAP + ScrollTrigger | 3.x |
| Estilo | CSS próprio embutido no componente (sem Tailwind) |
| Deploy | Vercel (Node/Next) |

> O Typescript está fixado em `5.9.3` porque o Next 15 ainda não suporta o compilador
> nativo do TypeScript 7. Não atualize para `typescript@7` sem migrar o Next.

---

## Estrutura

```text
.
├─ assets/
│  └─ Site.mp4                     # vídeo-fonte: copiado em todo clone
├─ leads/
│  └─ studio-lumiere.json          # lead de exemplo (entrada do script)
├─ scripts/
│  └─ apply-lead.mjs               # clonagem: JSON/args -> src/data/lead.ts
├─ public/
│  ├─ lead.json                    # cópia machine-readable (gerada)
│  └─ media/
│     ├─ site.mp4                  # vídeo do Hero + finale (versionado)
│     └─ site-poster.jpg           # poster do vídeo
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx                # <title>, OpenGraph, JSON-LD BeautySalon
│  │  ├─ page.tsx                  # renderiza a landing
│  │  ├─ globals.css               # reset + base
│  │  └─ icon.svg                  # favicon
│  ├─ components/
│  │  ├─ overstory-studio-landing.tsx  # componente visual (PT-BR + player de vídeo)
│  │  └─ lead-landing.tsx          # liga props do lead + CTAs de WhatsApp
│  ├─ data/
│  │  └─ lead.ts                   # ⭐ configuração única do lead (gerada)
│  └─ types/
│     └─ globals.d.ts
├─ next.config.mjs
├─ tsconfig.json
└─ package.json
```

### Onde mexer

- **Conteúdo, contato, serviços, preços, FAQ, depoimentos:** `src/data/lead.ts`.
- **Layout, animações, CSS, componentes internos:** `src/components/overstory-studio-landing.tsx`.
- **Mensagem do WhatsApp / origem do clique:** `src/data/lead.ts` (`waLink`, `serviceFromOrigin`).
- **SEO:** `src/app/layout.tsx` (lê tudo de `lead.ts`).

---

## Adaptação do template original

| Original (agência de design) | Adaptado (estética e beleza) |
| --- | --- |
| “Design and Eng For SAAS/AI Startups” | “Beleza que se cuida/renova/ilumina todos os dias” |
| Cases de produto SaaS | Protocolos: harmonização, limpeza de pele, laser, cabelos |
| “Book a call” | “Agendar avaliação” → WhatsApp com mensagem pronta |
| Pricing mensal/trimestral de agência | Programas Essencial / Studio / Signature (R$) |
| Manifesto sobre produto | História do studio + avaliação honesta |
| Processo Seed → Canopy | Raiz → Broto → Ramo → Copa |
| Logos de startups | Categorias reais: Facial, Corporal, Capilar, Laser, Spa |
| Footer “Field notes” | “Novidades do studio” |
| Metadados em inglês | `<title>`/OG/JSON-LD em PT-BR, `lang="pt-BR"` |

Também foram localizados textos internos que não são props: skip link, aria-labels,
menu mobile, alternador de tema, navegação de depoimentos, rótulos do switch de
preços, mensagens do formulário, placeholders e textos dos mockups (agenda,
conversa de WhatsApp, plano de cuidados e painel de atendimentos).

**Imagem e vídeo:** o componente original embutia uma foto de copa licenciada (Adobe Stock).
Aqui a mídia das duas cenas principais (Hero e finale, antes do rodapé) vem de
`public/media/site.mp4` (fonte também mantida em `assets/Site.mp4`),
com `public/media/site-poster.jpg` como poster. O vídeo reutiliza a mesma estrutura
de camadas da foto, então a chegada com desfoque, o parallax, o "rise" no scroll
e o recorte/zoom do finale continuam funcionando. Configure em `src/data/lead.ts`:

- `video` — mesmo filme nas duas cenas (ou `null` para desligar);
- `heroVideo` / `finaleVideo` — filmes diferentes por cena (opcional);
- `videoPoster` — frame exibido antes do primeiro frame;
- `photo` — fallback caso o vídeo não carregue; `null` usa a copa gerada em canvas
  e permite alternar a estação (`default` → verão, `autumn` → outono).

---

## Dados do lead

`leads/studio-lumiere.json`:

```json
{
  "nome_lead": "Clinica Joel Quintana",
  "slug_repo": "clinica-joel-quintana",
  "cidade_estado": "Criciuma SC",
  "whatsapp": "5567999999999",
  "instagram": "@studiolumiere.estetica",
  "endereco": "Rua Antônio Maria Coelho, 2100 — Jardim dos Estados",
  "especialidades": ["Harmonização Facial", "Limpeza de Pele", "Laser", "Coloração", "Mega Hair", "Manicure", "Spa"],
  "variante_tema": "default",
  "email": "contato@clinicajoel.com.br",
  "horarios": "Seg a sex, 9h às 19h · Sáb, 9h às 14h",
  "anos_experiencia": 12
}
```

| Campo | Obrigatório | Regra |
| --- | --- | --- |
| `nome_lead` | sim | Nome exibido na marca, SEO e mensagem do WhatsApp |
| `slug_repo` | sim | kebab-case, sem acentos; usado no repositório e no JSON-LD |
| `cidade_estado` | sim | `"Cidade, UF"`; define fuso horário e texto local |
| `whatsapp` | sim | DDI+DDD+número, só dígitos (ex.: `5567999999999`) |
| `especialidades` | sim | Lista; gera serviços e protocolos automaticamente |
| `variante_tema` | não | `"default"` (verão) ou `"autumn"` (outono); define `season` e o seed |
| `instagram` | não | `@handle` ou URL completa |
| `endereco` | não | Endereço/bairro; alimenta o link “Como chegar” |
| `email` | não | Padrão: `contato@<2 primeiras palavras>.com.br` |
| `horarios` | não | Exibido no JSON-LD e no material de apoio |
| `anos_experiencia` | não | Alimenta o contador do manifesto (padrão 12) |

O script preenche qualquer campo opcional ausente com um padrão coerente para o
nicho. O `whatsapp` de exemplo é um **placeholder** — troque pelo número real
antes de publicar.

---

## Clonagem ultra rápida

```bash
# a partir de um JSON
node scripts/apply-lead.mjs --file leads/studio-lumiere.json

# a partir de argumentos
node scripts/apply-lead.mjs \
  --name "Clinica Joel Quintana" \
  --slug clinica-joel-quintana \
  --city "Criciuma SC" \
  --whatsapp 5567999999999 \
  --instagram @studiolumiere.estetica \
  --services "Harmonização Facial,Limpeza de Pele,Laser,Coloração,Mega Hair,Manicure,Spa" \
  --theme default

# a partir de JSON inline
node scripts/apply-lead.mjs --json '{"nome_lead":"Clínica Bella","whatsapp":"5511999999999"}'
```

O script roda em milissegundos, sem dependências, e regrava:

1. `src/data/lead.ts` — lead tipado + `landingProps` completo + `waLink()`.
2. `public/lead.json` — cópia pública para integrações/CRM.

Regras aplicadas automaticamente:

- slug sem acentos, minúsculo e em kebab-case;
- WhatsApp normalizado para DDI 55 quando necessário;
- Instagram convertido para URL;
- serviços deduplicados e mapeados para copy do nicho;
- casos de destaque e categorias do letreiro derivados das especialidades;
- fuso horário a partir da UF (`America/Campo_Grande`, `America/Sao_Paulo`, etc.);
- tema `autumn` → `season="autumn"` + seed próprio.

---

## Gerar um novo site a partir deste template

O gerador fica na pasta-mãe do projeto e usa **esta pasta como template aprovado**:

```bash
cd ..   # C:\Users\Usuario\Documents\Propspecto

# busca o lead nas APIs e gera site/<slug>
node scripts/make-lead-site.mjs --phone 5567992429489

# refaz um site já gerado a partir do lead-source.json salvo (offline)
node scripts/make-lead-site.mjs --from-json site/<slug>/lead-source.json --force

# opcional: publica no GitHub + Vercel
node scripts/make-lead-site.mjs --phone 5567992429489 --publish
```

O que o gerador faz:

1. copia 100% desta pasta (layout, CSS, componente, vídeo/poster, `scripts/apply-lead.mjs`);
2. grava `leads/<slug>.json` e roda o `apply-lead.mjs` local;
3. altera somente dados permitidos do lead (nome, telefone/WhatsApp, Instagram,
   endereço e cidade/UF), mais os arquivos de identificação/documentação: `src/data/lead.ts`,
   `public/lead.json`, `README.md`, `package.json`/`package-lock.json`, `LEAD.md`,
   `lead-source.json` e `leads/<slug>.json`;
4. **verifica a paridade** com este template: se qualquer outro arquivo estiver
   diferente, o comando falha listando o que divergiu.

Arquivos que o gerador **nunca** deve alterar: `src/components/overstory-studio-landing.tsx`,
`src/components/lead-landing.tsx`, qualquer CSS, `src/app/*`, scripts, `next.config.mjs`,
`tsconfig.json`, `assets/Site.mp4`, `public/media/site.mp4`,
`public/media/site-poster.jpg`, `LICENSE` e `.gitignore`. A marca, os textos, as métricas
e todo o conteúdo aprovado permanecem iguais. Não adapte serviços, depoimentos, preços,
FAQ, estatísticas ou chamadas para ação ao lead. Não edite componentes para personalizar
um clone. Se um dado permitido não estiver disponível, deixe-o vazio/pendente e registre
isso em `LEAD.md`; nunca use um valor de exemplo como se fosse real. A checagem de paridade
é obrigatória também ao usar `--force`.

---

## Vídeo no Hero e no finale

O gerador deve copiar e conferir os três arquivos de mídia em todo clone:
`assets/Site.mp4` (fonte), `public/media/site.mp4` (arquivo servido pelo Next) e
`public/media/site-poster.jpg` (poster). Não remova `assets` da cópia nem do versionamento.
O site carrega o vídeo de `public/media/site.mp4`; ter apenas `assets/Site.mp4` não basta.
Copie a mídia aprovada sem alterações para cada novo lead. Não a personalize por salão:
isso só pode ocorrer mediante solicitação específica do usuário, atualizando a fonte,
o arquivo público e o poster juntos.
Se o lead não tiver vídeo, defina `video: null` — a página cai na foto (`photo`)
ou na copa gerada em canvas, sem quebrar o layout.

---

## Desenvolvimento

```bash
npm install
npm run dev          # http://localhost:3000
npm run typecheck    # tsc --noEmit
npm run build        # build de produção (Next + type check)
npm start            # serve o build
```

Build validado: rotas estáticas `/` e `/_not-found`, sem erros de TypeScript.

---

## Deploy

### Vercel (recomendado)

1. Suba o repositório privado no GitHub.
2. Em Vercel → **Add New → Project → Import Git Repository**.
3. Framework detectado: **Next.js**. Build: `npm run build`. Output: `.next`.
4. Se o repositório for privado, autorize o **Vercel GitHub App** na conta/org
   dona do repo (Settings → Git → GitHub App → *Grant access*).
5. Deploy de produção na branch `main`.

Via CLI (com token):

```bash
npm i -g vercel
vercel login
vercel link
vercel --prod
```

### GitHub

```bash
git init -b main
git add .
git commit -m "feat: landing Clinica Joel Quintana (PT-BR)"
gh repo create clinica-joel-quintana --private --source=. --remote=origin --push
```

---

## Antes de publicar

- [ ] Trocar `whatsapp` pelo número real (o do exemplo é fictício).
- [ ] Revisar `instagram`, `endereco`, `email` e `horarios`.
- [ ] Substituir os **depoimentos fictícios** por avaliações reais e autorizadas.
- [ ] Revisar preços e nomes dos programas com o cliente.
- [ ] Substituir `public/media/site.mp4` e `site-poster.jpg` pelas imagens reais do
      salão (ou `video: null` em `lead.ts` para usar a copa gerada).
- [ ] Ajustar textos de procedimentos com o responsável técnico (CFM/CRO/Anvisa).
- [ ] Definir `NEXT_PUBLIC_SITE_URL` (domínio próprio) no projeto da Vercel, se houver.
      Sem essa variável, canonical/OpenGraph usam a URL de produção da própria Vercel.

> Os depoimentos e métricas deste template são ilustrativos. Para clínicas de
> estética, alegações de resultado e antes/depois exigem respaldo do responsável
> técnico e respeito às normas do conselho profissional.

---

## Créditos e licença

Componente visual original: **Overstory Studio Landing**, por Kedhareswer Naidu
(MIT). Adaptação PT-BR, arquitetura de configuração de lead, script de clonagem e
integração de WhatsApp: este projeto, também MIT. Veja `LICENSE`.
