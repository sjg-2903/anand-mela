"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { eventConfig, navigation, type NavGroup, type NavItem } from "@/config/siteConfig";
import { cn } from "@/components/ui";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function groupIsActive(pathname: string, group: NavGroup) {
  return group.items.some((item) => !item.external && isActive(pathname, item.href));
}

const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function NavItemLink({ item, active, onNavigate }: { item: NavItem; active: boolean; onNavigate?: () => void }) {
  const classes = cn(
    "block rounded-2xl px-4 py-3 transition hover:bg-marigold-soft/70 focus-visible:bg-marigold-soft/70",
    active && "bg-marigold-soft/70",
  );
  const content = (
    <>
      <span className="block text-sm font-semibold text-brown">{item.label}</span>
      {item.description ? <span className="mt-0.5 block text-xs leading-snug text-brown-soft">{item.description}</span> : null}
    </>
  );

  if (item.external) {
    return (
      <a href={item.href} className={classes} download onClick={onNavigate}>
        {content}
      </a>
    );
  }

  return (
    <Link href={item.href} className={classes} aria-current={active ? "page" : undefined} onClick={onNavigate}>
      {content}
    </Link>
  );
}

/**
 * Premium responsive navigation.
 * Desktop: logo left, dropdown groups centre, "Get Involved" CTA right.
 * Mobile: hamburger opening an accordion drawer with a prominent CTA.
 */
export default function Navbar() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [openDesktop, setOpenDesktop] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus whenever the route changes.
  useEffect(() => {
    setMobileOpen(false);
    setOpenDesktop(null);
  }, [pathname]);

  // Close dropdowns on outside click or Escape.
  useEffect(() => {
    const onDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) setOpenDesktop(null);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDesktop(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Prevent background scrolling while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      ref={navRef}
      className={cn(
        "sticky top-0 z-50 border-b border-brown/10 bg-cream/95 backdrop-blur-md transition-shadow duration-300",
        scrolled && "shadow-[0_12px_30px_-20px_rgba(57,43,37,0.45)]",
      )}
    >
      <div className="hidden bg-royal text-cream md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-8 py-1.5 text-xs tracking-wide">
          <p>
            {eventConfig.date} · {eventConfig.venue}
          </p>
          <p>
            {eventConfig.timings} · Organised by {eventConfig.organiser}
          </p>
        </div>
      </div>

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-3 rounded-xl" aria-label="Anandmela 2027 — home">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-vermilion font-accent text-xl text-cream shadow-md ring-4 ring-marigold/40 transition group-hover:rotate-12">
            A
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-bold tracking-wide text-brown">ANANDMELA</span>
            <span className="block text-[0.68rem] tracking-[0.2em] text-terracotta uppercase">
              {eventConfig.year} · {eventConfig.primaryTagline}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((group) => {
              const slug = slugify(group.label);
              const open = openDesktop === group.label;
              const active = groupIsActive(pathname, group);
              return (
                <li
                  key={group.label}
                  className="relative"
                  onMouseEnter={() => setOpenDesktop(group.label)}
                  onMouseLeave={() => setOpenDesktop((current) => (current === group.label ? null : current))}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`desktop-${slug}`}
                    onClick={() => setOpenDesktop(open ? null : group.label)}
                    className={cn(
                      "inline-flex min-h-11 items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition hover:text-vermilion",
                      active || open ? "text-vermilion" : "text-brown",
                    )}
                  >
                    {group.label}
                    <ChevronDown className={cn("h-4 w-4 transition-transform duration-300", open && "rotate-180")} aria-hidden="true" />
                  </button>
                  <div id={`desktop-${slug}`} hidden={!open} className="absolute top-full left-1/2 z-50 w-[22rem] -translate-x-1/2 pt-3">
                    <ul className="rounded-3xl border border-brown/10 bg-white p-2.5 shadow-[0_30px_60px_-24px_rgba(57,43,37,0.4)]">
                      {group.items.map((item) => (
                        <li key={item.href}>
                          <NavItemLink item={item} active={!item.external && isActive(pathname, item.href)} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/get-involved" className="btn btn-primary hidden min-h-11 px-5 py-2.5 lg:inline-flex">
            Get Involved
          </Link>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((value) => !value)}
            className="grid h-11 w-11 place-items-center rounded-full border border-brown/20 bg-white/70 text-brown transition hover:border-vermilion hover:text-vermilion lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!mobileOpen} className="border-t border-brown/10 bg-cream lg:hidden">
        <nav aria-label="Mobile" className="mx-auto max-h-[calc(100vh-5rem)] max-w-7xl overflow-y-auto px-5 pt-2 pb-8 sm:px-8">
          {navigation.map((group) => {
            const slug = slugify(group.label);
            const open = mobileGroup === group.label;
            return (
              <div key={group.label} className="border-b border-brown/10">
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`mobile-${slug}`}
                  onClick={() => setMobileGroup(open ? null : group.label)}
                  className="flex min-h-14 w-full items-center justify-between text-left font-display text-lg font-semibold text-brown"
                >
                  {group.label}
                  <ChevronDown className={cn("h-5 w-5 text-vermilion transition-transform duration-300", open && "rotate-180")} aria-hidden="true" />
                </button>
                <ul id={`mobile-${slug}`} hidden={!open} className="space-y-1 pb-4">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <NavItemLink
                        item={item}
                        active={!item.external && isActive(pathname, item.href)}
                        onNavigate={() => setMobileOpen(false)}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
          <div className="mt-6 grid gap-3">
            <Link href="/get-involved" className="btn btn-primary w-full" onClick={() => setMobileOpen(false)}>
              Get Involved
            </Link>
            <Link href="/volunteer" className="btn btn-ghost w-full" onClick={() => setMobileOpen(false)}>
              Volunteer
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
