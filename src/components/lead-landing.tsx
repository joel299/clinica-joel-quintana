"use client"

import OverstoryStudioLanding from "./overstory-studio-landing"
import { landingProps, serviceFromOrigin, waLink } from "../data/lead"

/**
 * Camada de integração entre a landing page e o lead.
 * Todos os CTAs de agendamento abrem o WhatsApp com mensagem pronta em PT-BR,
 * mencionando o nome do estabelecimento e o serviço de interesse.
 */
export default function LeadLanding() {
  return (
    <OverstoryStudioLanding
      {...landingProps}
      onBook={(origin) => {
        const url = waLink(serviceFromOrigin(origin))
        window.open(url, "_blank", "noopener,noreferrer")
      }}
    />
  )
}
