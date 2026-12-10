import { CtaLink } from "@/components/Tracking";

export default function NotFound() {
  return (
    <section className="bandhani-bg relative grid min-h-[70vh] place-items-center overflow-hidden px-5 py-24 text-center">
      <div className="relative max-w-xl">
        <p className="eyebrow">Page not found</p>
        <h1 className="mt-4 text-[clamp(3rem,8vw,6rem)] font-bold text-vermilion">404</h1>
        <p className="mt-4 text-lg leading-relaxed text-brown-soft">
          This page has wandered off like a balloon at the mela. Let&apos;s guide you back to the main lane.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <CtaLink href="/" label="Back to home" />
          <CtaLink href="/games-activities" label="Games & activities" variant="ghost" />
        </div>
      </div>
    </section>
  );
}
