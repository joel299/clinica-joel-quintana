import type { Metadata, Viewport } from "next"
import { lead } from "../data/lead"
import "./globals.css"

const description = `${lead.especialidades.slice(0, 4).join(", ")} e muito mais em ${lead.cidade_estado}. Avaliação personalizada, ambiente acolhedor e agendamento pelo WhatsApp.`

/**
 * Domínio usado em canonical/OpenGraph/JSON-LD.
 * Em produção na Vercel, as variáveis abaixo são preenchidas automaticamente.
 * Para domínio próprio, defina NEXT_PUBLIC_SITE_URL no projeto.
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")
).replace(/\/$/, "")

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: lead.nome_lead + " | Estética e Beleza em " + lead.cidade_estado,
    template: "%s | " + lead.nome_lead,
  },
  description,
  applicationName: lead.nome_lead,
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: lead.nome_lead,
  },
  keywords: [
    ...lead.especialidades,
    "clínica de estética",
    "salão de beleza",
    lead.cidade_estado,
  ],
  authors: [{ name: lead.nome_lead }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: lead.nome_lead,
    title: lead.nome_lead + " | Estética e Beleza em " + lead.cidade_estado,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: lead.nome_lead,
    description,
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4f6f0",
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: lead.nome_lead,
  description,
  telephone: "+" + lead.whatsapp,
  email: lead.email,
  url: siteUrl,
  address: {
    "@type": "PostalAddress",
    streetAddress: lead.endereco,
    addressLocality: lead.cidade_estado.split(",")[0]?.trim(),
    addressRegion: lead.uf,
    addressCountry: "BR",
  },
  ...(lead.instagram ? { sameAs: [lead.instagram] } : {}),
  priceRange: "R$$",
  openingHours: lead.horarios,
  areaServed: lead.cidade_estado,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  )
}
