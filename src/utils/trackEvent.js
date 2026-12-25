/**
 * Safely logs WhatsApp lead-intent clicks to GA4 (window.gtag)
 * and Meta Pixel (window.fbq) if present.
 */
export function trackWhatsAppClick(segment = "general", pagePath = "/") {
  if (typeof window === "undefined") return;

  const resolvedPath = pagePath || window.location.pathname || "/";
  const payload = {
    segment,
    page_path: resolvedPath,
    channel: "whatsapp",
  };

  if (typeof window.gtag === "function") {
    window.gtag("event", "whatsapp_click", payload);
  }

  if (typeof window.fbq === "function") {
    window.fbq("trackCustom", "WhatsAppClick", payload);
  }
}
