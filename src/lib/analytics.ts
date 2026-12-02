"use client";

export type ConversionEventType = "call_click" | "whatsapp_click" | "form_submit";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackConversionEvent(eventType: ConversionEventType, pagePath?: string) {
  try {
    const path = pagePath || (typeof window !== "undefined" ? window.location.pathname : "/");
    const payload = JSON.stringify({ event_type: eventType, page_path: path });

    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([payload], { type: "application/json" });
      navigator.sendBeacon("/api/analytics", blob);
    } else if (typeof fetch === "function") {
      fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    }

    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", eventType, { page_path: path });
    }
  } catch {
    // Analytics must never break user interactions
  }
}
