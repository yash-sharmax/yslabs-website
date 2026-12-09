/**
 * Lightweight static fallback for the hero 3D core.
 * Used on mobile / touch devices, prefers-reduced-motion, or when WebGL
 * is unavailable. Pure SVG + CSS — no canvas, no JavaScript animation loop.
 */
export default function CoreFallback() {
  return (
    <div
      className="relative mx-auto flex aspect-square w-full max-w-[520px] items-center justify-center"
      role="img"
      aria-label="Abstract digital core illustration"
    >
      <div className="glow-blue absolute inset-0" aria-hidden="true" />
      <div className="glow-cyan absolute inset-8" aria-hidden="true" />
      <svg viewBox="0 0 480 480" className="relative h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="coreGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
          <linearGradient id="coreGradSoft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.25" />
          </linearGradient>
        </defs>

        {/* outer dashed orbit ring */}
        <g className="animate-spin-slower" style={{ transformOrigin: "240px 240px" }}>
          <circle cx="240" cy="240" r="205" fill="none" stroke="#2563eb" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="3 9" />
          <circle cx="240" cy="35" r="5" fill="#2563eb" />
          <circle cx="445" cy="240" r="4" fill="#06b6d4" />
        </g>
        <circle cx="240" cy="240" r="168" fill="none" stroke="#2563eb" strokeOpacity="0.18" strokeWidth="1" />

        {/* connecting lines to nodes */}
        <g stroke="#2563eb" strokeOpacity="0.45" strokeWidth="1.25" strokeDasharray="6 6" className="animate-dash-flow">
          <line x1="240" y1="240" x2="96" y2="120" />
          <line x1="240" y1="240" x2="392" y2="140" />
          <line x1="240" y1="240" x2="408" y2="330" />
          <line x1="240" y1="240" x2="120" y2="356" />
          <line x1="240" y1="240" x2="240" y2="66" />
        </g>

        {/* nodes */}
        <g fill="#2563eb">
          <circle cx="96" cy="120" r="7" className="animate-pulse-node" />
          <circle cx="392" cy="140" r="7" className="animate-pulse-node" style={{ animationDelay: "-0.9s" }} />
          <circle cx="408" cy="330" r="7" className="animate-pulse-node" style={{ animationDelay: "-1.7s" }} />
          <circle cx="120" cy="356" r="7" className="animate-pulse-node" style={{ animationDelay: "-0.4s" }} />
          <circle cx="240" cy="66" r="6" fill="#06b6d4" className="animate-pulse-node" style={{ animationDelay: "-2.1s" }} />
        </g>

        {/* glass panels */}
        <g className="animate-float-slow">
          <rect x="52" y="196" width="86" height="58" rx="8" fill="#93c5fd" fillOpacity="0.18" stroke="#2563eb" strokeOpacity="0.35" />
        </g>
        <g className="animate-float-slower">
          <rect x="348" y="228" width="86" height="58" rx="8" fill="#93c5fd" fillOpacity="0.18" stroke="#06b6d4" strokeOpacity="0.35" />
        </g>

        {/* core: hexagon + inner diamond */}
        <g className="animate-float-slow" style={{ animationDuration: "9s" }}>
          <polygon
            points="240,150 318,195 318,285 240,330 162,285 162,195"
            fill="url(#coreGradSoft)"
            stroke="url(#coreGrad)"
            strokeWidth="2"
          />
          <polygon points="240,196 284,240 240,284 196,240" fill="url(#coreGrad)" />
          <circle cx="240" cy="240" r="10" fill="#ffffff" />
        </g>
      </svg>
    </div>
  );
}
