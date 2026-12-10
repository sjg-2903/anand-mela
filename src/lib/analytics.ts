/**
 * Lightweight GA4 event helper. Does nothing unless GA is configured
 * (NEXT_PUBLIC_GA_ID) and the gtag script has loaded. No fake data is sent.
 */

export type AnalyticsEventName =
  | "page_view"
  | "registration_cta_click"
  | "donation_cta_click"
  | "sponsorship_enquiry_submit"
  | "enquiry_submit"
  | "pdf_download"
  | "gallery_lightbox_open"
  | "club_social_click";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(name: AnalyticsEventName, params: Record<string, string | number | boolean> = {}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", name, params);
}
