"use client";

import { Phone, MessageSquare } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { trackConversionEvent } from "@/lib/analytics";

export function MobileStickyBar({ phoneDisplay }: { phoneDisplay?: string }) {
  const displayPhone = phoneDisplay || siteConfig.contact.phoneDisplay;
  const phoneHref = `tel:${displayPhone.replace(/[^\d+]/g, "")}`;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/15 bg-[#111315]/95 p-2 backdrop-blur-md md:hidden"
      role="region"
      aria-label="Quick contact actions"
    >
      <div className="grid grid-cols-2 gap-2">
        <a
          href={phoneHref}
          onClick={() => trackConversionEvent("call_click")}
          className="flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-amber-500 px-3 text-sm font-bold text-[#111315] active:bg-amber-600"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call Now
        </a>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversionEvent("whatsapp_click")}
          className="flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-3 text-sm font-bold text-white active:bg-[#15803D]"
        >
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
