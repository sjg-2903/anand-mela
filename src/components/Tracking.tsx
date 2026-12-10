"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { trackEvent, type AnalyticsEventName } from "@/lib/analytics";
import { isConfigured } from "@/config/siteConfig";
import { cn } from "@/components/ui";

/** Sends a page_view event on every client-side route change (no-op without GA). */
export function PageViewTracker() {
  const pathname = usePathname();

  useEffect(() => {
    trackEvent("page_view", {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [pathname]);

  return null;
}

type Variant = "primary" | "royal" | "marigold" | "ghost";

const variantClass: Record<Variant, string> = {
  primary: "btn-primary",
  royal: "btn-royal",
  marigold: "btn-marigold",
  ghost: "btn-ghost",
};

/**
 * Button-styled link for every outbound or internal CTA.
 * - Internal paths use the Next.js router.
 * - External URLs open in a new tab with safe rel attributes.
 * - Empty / unconfigured URLs render a disabled, clearly labelled placeholder (no fake links).
 * - Optional GA4 event is fired on click.
 */
export function CtaLink({
  href,
  label,
  variant = "primary",
  icon,
  event,
  eventParams,
  download = false,
  className = "",
  pendingLabel = "Link pending",
}: {
  href: string | null | undefined;
  label: string;
  variant?: Variant;
  icon?: ReactNode;
  event?: AnalyticsEventName;
  eventParams?: Record<string, string | number | boolean>;
  download?: boolean;
  className?: string;
  pendingLabel?: string;
}) {
  const classes = cn("btn", variantClass[variant], className);

  if (!isConfigured(href)) {
    return (
      <span aria-disabled="true" title={pendingLabel} className={cn(classes, "pointer-events-none")}>
        {icon}
        {label}
        <span className="sr-only"> ({pendingLabel.toLowerCase()})</span>
      </span>
    );
  }

  const onClick = () => {
    if (event) trackEvent(event, eventParams ?? {});
  };

  const isInternal = href.startsWith("/") && !href.startsWith("/api/");

  if (isInternal) {
    return (
      <Link href={href} onClick={onClick} className={classes}>
        {icon}
        {label}
      </Link>
    );
  }

  const isExternal = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      onClick={onClick}
      className={classes}
      download={download || undefined}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {icon}
      {label}
      {isExternal ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
}
