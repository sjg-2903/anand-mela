import type { ReactNode } from "react";

/** Festive flag colours used across bunting and motifs. */
const FLAG_COLOURS = ["#F4B942", "#C74632", "#254A87", "#287653", "#B96C4A"];

/** Quadratic-curve height used by both the bunting string and the garland. */
function sag(x: number, top: number, depth: number, width: number) {
  const n = (x - width / 2) / (width / 2);
  return top + depth * (1 - n * n);
}

/** Colourful triangular bunting strung across a curve. Purely decorative. */
export function Bunting({ count = 14, className = "" }: { count?: number; className?: string }) {
  const width = 1200;
  const top = 10;
  const depth = 70;
  const flags = Array.from({ length: count }, (_, i) => {
    const x = ((i + 0.5) / count) * width;
    const y = sag(x, top, depth, width);
    return { x, y, colour: FLAG_COLOURS[i % FLAG_COLOURS.length] };
  });

  return (
    <svg viewBox="0 0 1200 130" className={`h-auto w-full ${className}`} aria-hidden="true" focusable="false">
      <path d="M0,10 Q600,150 1200,10" fill="none" stroke="#392B25" strokeOpacity="0.45" strokeWidth="2" />
      {flags.map((f, i) => (
        <polygon
          key={i}
          points={`${f.x - 24},${f.y - 2} ${f.x + 24},${f.y - 2} ${f.x},${f.y + 50}`}
          fill={f.colour}
          opacity="0.95"
        />
      ))}
    </svg>
  );
}

/** Marigold garland drawn along a gentle curve. Decorative. */
export function MarigoldGarland({ className = "" }: { className?: string }) {
  const width = 600;
  const count = 18;
  const flowers = Array.from({ length: count }, (_, i) => {
    const x = ((i + 0.5) / count) * width;
    return { x, y: sag(x, 8, 36, width) };
  });

  return (
    <svg viewBox="0 0 600 70" className={`h-auto w-full ${className}`} aria-hidden="true" focusable="false">
      <path d="M0,8 Q300,80 600,8" fill="none" stroke="#287653" strokeWidth="2" />
      {flowers.map((f, i) => (
        <g key={i} transform={`translate(${f.x} ${f.y})`}>
          <ellipse cx="-9" cy="2" rx="7" ry="3.5" fill="#287653" transform="rotate(-25)" />
          <circle r="10" fill={i % 2 ? "#F4B942" : "#E9A22A"} stroke="#B96C4A" strokeWidth="1" />
          <circle r="4" fill="#C74632" />
        </g>
      ))}
    </svg>
  );
}

/** Rangoli-inspired radial motif. Decorative, use with low opacity. */
export function Rangoli({ className = "" }: { className?: string }) {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.2">
        {petals.map((a) => (
          <ellipse key={a} cx="100" cy="52" rx="13" ry="30" transform={`rotate(${a} 100 100)`} />
        ))}
        <circle cx="100" cy="100" r="34" />
        <circle cx="100" cy="100" r="62" strokeDasharray="2 4" />
        <circle cx="100" cy="100" r="90" />
      </g>
      <g fill="currentColor">
        {petals.map((a) => (
          <circle key={a} cx="100" cy="18" r="3.5" transform={`rotate(${a + 15} 100 100)`} />
        ))}
        <circle cx="100" cy="100" r="7" />
      </g>
    </svg>
  );
}

/** Subtle mandala motif with eight-fold symmetry. Decorative. */
export function Mandala({ className = "" }: { className?: string }) {
  const folds = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="100" cy="100" r="96" />
        <circle cx="100" cy="100" r="78" strokeDasharray="1 5" />
        {folds.map((a) => (
          <path key={a} d="M100,100 Q130,70 100,22 Q70,70 100,100" transform={`rotate(${a} 100 100)`} />
        ))}
        {folds.map((a) => (
          <circle key={`c-${a}`} cx="100" cy="36" r="8" transform={`rotate(${a} 100 100)`} />
        ))}
        <circle cx="100" cy="100" r="46" />
        <circle cx="100" cy="100" r="22" />
      </g>
    </svg>
  );
}

/** Horizontal ornamental divider inspired by bandhani dot patterns. */
export function BandhaniDivider({ className = "" }: { className?: string }) {
  const dots = Array.from({ length: 17 }, (_, i) => i);
  return (
    <svg
      viewBox="0 0 400 24"
      preserveAspectRatio="xMidYMid meet"
      className={`h-5 w-full text-vermilion ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <line x1="0" y1="12" x2="400" y2="12" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
      {dots.map((i) => (
        <circle
          key={i}
          cx={12 + i * 24}
          cy="12"
          r={i % 4 === 0 ? 5 : 3.5}
          fill={i % 4 === 0 ? "#F4B942" : "currentColor"}
        />
      ))}
    </svg>
  );
}

/** Festive arch frame around an image or illustration. */
export function ArchFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div aria-hidden="true" className="arch absolute inset-0 translate-x-3 translate-y-3 bg-marigold/60" />
      <div className="arch relative overflow-hidden border-[10px] border-white bg-cream-deep shadow-[0_30px_60px_-24px_rgba(57,43,37,0.45)]">
        {children}
      </div>
    </div>
  );
}
