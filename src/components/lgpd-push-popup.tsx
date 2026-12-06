"use client"

import { useEffect, useState } from "react"
import { lead } from "../data/lead"

const STORAGE_KEY = "lgpd_push_accepted"
const TENANT_ID = process.env.NEXT_PUBLIC_TENANT_ID || lead.slug_repo
const VAPID_PUBLIC_KEY = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || ""
const PUSH_WEBHOOK_URL = process.env.NEXT_PUBLIC_PUSH_WEBHOOK_URL || ""

type UtmParams = {
  utm_source: string
  utm_medium: string
  utm_campaign: string
  lead_id: string
}

function readUtmParams(): UtmParams {
  const params = new URLSearchParams(window.location.search)
  return {
    utm_source: params.get("utm_source") || "",
    utm_medium: params.get("utm_medium") || "",
    utm_campaign: params.get("utm_campaign") || "",
    lead_id: params.get("lead_id") || "",
  }
}

function urlBase64ToUint8Array(base64String: string): Uint8Array<ArrayBuffer> {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/")
  const raw = window.atob(base64)
  const output = new Uint8Array(new ArrayBuffer(raw.length))
  for (let i = 0; i < raw.length; i++) output[i] = raw.charCodeAt(i)
  return output
}

function sendPayload(body: string) {
  if (!PUSH_WEBHOOK_URL) return
  fetch(PUSH_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      navigator.sendBeacon(PUSH_WEBHOOK_URL, new Blob([body], { type: "application/json" }))
    }
  })
}

export function LgpdPushPopup() {
  const [open, setOpen] = useState(false)
  const [utm, setUtm] = useState<UtmParams>({
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    lead_id: "",
  })

  useEffect(() => {
    setUtm(readUtmParams())
    try {
      if (!window.localStorage.getItem(STORAGE_KEY)) setOpen(true)
    } catch {
      setOpen(true)
    }
  }, [])

  if (!open) return null

  async function handleAccept() {
    let notificacaoStatus = "nao_suportado"
    let pushSubscription: PushSubscriptionJSON | null = null

    try {
      if (typeof Notification !== "undefined") {
        const permission = await Notification.requestPermission()
        notificacaoStatus = permission || "default"
        if (
          permission === "granted" &&
          window.isSecureContext &&
          "serviceWorker" in navigator &&
          "PushManager" in window &&
          VAPID_PUBLIC_KEY
        ) {
          await navigator.serviceWorker.register("/sw.js")
          const reg = await navigator.serviceWorker.ready
          const existing = await reg.pushManager.getSubscription()
          const sub =
            existing ||
            (await reg.pushManager.subscribe({
              userVisibleOnly: true,
              applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
            }))
          pushSubscription = sub.toJSON()
        }
      }
    } catch {
      notificacaoStatus = "erro_ou_local"
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, "1")
    } catch {}
    setOpen(false)

    sendPayload(
      JSON.stringify({
        tenant_id: TENANT_ID,
        domain: window.location.hostname,
        lgpd_aceito: true,
        notificacao_status: notificacaoStatus,
        data_aceite: new Date().toISOString(),
        utm,
        push_subscription: pushSubscription,
      }),
    )
  }

  return (
    <aside
      role="dialog"
      aria-live="polite"
      aria-label="Política de Privacidade e Avisos"
      style={{
        position: "fixed",
        left: "12px",
        right: "12px",
        bottom: "12px",
        margin: "0 auto",
        maxWidth: "460px",
        zIndex: 9999,
        backgroundColor: "#f4f6f0",
        color: "#10150d",
        border: "1px solid #10150d",
        borderRadius: "8px",
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        fontFamily: "inherit",
      }}
    >
      <p style={{ margin: 0, fontSize: "15px", fontWeight: 600, lineHeight: 1.3 }}>
        Privacidade e avisos
      </p>
      <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.45, color: "#2b3526" }}>
        Registramos a origem deste acesso conforme a LGPD. Ao aceitar, você também pode ativar avisos e promoções de{" "}
        {lead.nome_lead}.
      </p>
      <button
        type="button"
        onClick={handleAccept}
        style={{
          alignSelf: "flex-start",
          backgroundColor: "#152110",
          color: "#f4f6f0",
          border: "1px solid #152110",
          borderRadius: "6px",
          padding: "10px 18px",
          fontSize: "14px",
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        Aceitar e continuar
      </button>
    </aside>
  )
}
