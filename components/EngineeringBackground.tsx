export function EngineeringBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <svg className="engineering-grid h-full w-full" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="eng-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="currentColor" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="1200" height="720" fill="url(#eng-grid)" />
        <g fill="none" stroke="rgba(45, 184, 184, 0.28)" strokeWidth="1">
          <path className="signal-path" d="M80 140 H280 L360 220 H520 L610 130 H790" />
          <path className="signal-path" d="M140 520 H340 L430 430 H620 L710 510 H980" />
          <path className="signal-path" d="M900 80 V210 L820 290 V420 L940 520" />
        </g>
        <g fill="rgba(43, 124, 181, 0.55)">
          <circle className="node-pulse" cx="280" cy="140" r="4" />
          <circle className="node-pulse" cx="520" cy="220" r="4" />
          <circle className="node-pulse" cx="790" cy="130" r="4" />
          <circle className="node-pulse" cx="430" cy="430" r="4" />
          <circle className="node-pulse" cx="710" cy="510" r="4" />
          <circle className="node-pulse" cx="820" cy="290" r="4" />
        </g>
      </svg>
      <div className="absolute inset-0 bg-gradient-to-b from-navy/40 via-navy/75 to-navy" />
    </div>
  );
}
