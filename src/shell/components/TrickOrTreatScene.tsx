import type { CSSProperties } from "react";

/**
 * The Trick or Treat night: a cartoon scene drawn for Skeleton Home. A haunted house on a dark red
 * night, with a neon "Trick or Treat" sign, bats across the moon, and a flashlight that follows the
 * pointer.
 *
 * It is all original inline SVG plus CSS, so it works offline and adds no image requests. It is
 * decorative (`aria-hidden`); the real "Trick or Treat" control is `TrickOrTreatButton`. Every
 * animation sits behind `prefers-reduced-motion: no-preference`, so reduced motion shows the
 * still scene.
 *
 * Sign and house significantly smaller so the full scene fits the home page.
 */
export const TOT_CSS = `
.tot-sign-text { font-family: "Creepster", "Chiller", "Impact", fantasy; letter-spacing: 0.06em; }
.tot-btn { font-family: "Creepster", "Chiller", "Impact", fantasy; letter-spacing: 0.08em; }
.tot-flash { background: radial-gradient(circle 260px at var(--mx, 50%) var(--my, 60%), transparent 0, rgba(4, 2, 10, 0.12) 55%, rgba(4, 2, 10, 0.62) 100%); }
@media (prefers-reduced-motion: no-preference) {
  @keyframes tot-bat-a { from { transform: translate(-140px, 140px); } 50% { transform: translate(760px, -40px); } to { transform: translate(1640px, 120px); } }
  @keyframes tot-bat-b { from { transform: translate(1640px, 60px); } 50% { transform: translate(700px, 150px); } to { transform: translate(-140px, 10px); } }
  @keyframes tot-flap { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(0.3); } }
  @keyframes tot-flicker { 0%, 100% { opacity: 1; } 8% { opacity: 0.55; } 12% { opacity: 1; } 52% { opacity: 0.8; } 56% { opacity: 1; } 78% { opacity: 0.65; } 82% { opacity: 1; } }
  @keyframes tot-neon { 0%, 100% { opacity: 1; } 3% { opacity: 0.3; } 6% { opacity: 1; } 47% { opacity: 1; } 49% { opacity: 0.4; } 51% { opacity: 1; } }
  @keyframes tot-peek { 0%, 50% { transform: translateY(14px) scale(0.96); } 60%, 86% { transform: translateY(0) scale(1.05); } 100% { transform: translateY(14px) scale(0.96); } }
  @keyframes tot-blink { 0%, 90%, 100% { transform: scaleY(1); } 94% { transform: scaleY(0.08); } }
  @keyframes tot-moon { from { transform: scale(1); opacity: 0.55; } to { transform: scale(1.06); opacity: 0.9; } }
  @keyframes tot-sway { from { transform: rotate(-1.4deg); } to { transform: rotate(1.4deg); } }
  @keyframes tot-glitch {
    0%, 92%, 100% { text-shadow: 2px 0 0 rgba(255, 255, 255, 0); translate: 0 0; clip-path: inset(0 0 0 0); }
    93% { text-shadow: -3px 0 0 #ef4444, 3px 0 0 #67e8f9; translate: 2px 0; clip-path: inset(10% 0 55% 0); }
    95% { text-shadow: 3px 0 0 #ef4444, -3px 0 0 #67e8f9; translate: -2px 0; clip-path: inset(55% 0 8% 0); }
    97% { text-shadow: -2px 0 0 #ef4444, 2px 0 0 #67e8f9; translate: 1px 0; clip-path: inset(0 0 0 0); }
  }
  .tot-bat-a { animation: tot-bat-a 19s linear infinite; }
  .tot-bat-b { animation: tot-bat-b 14s linear 3s infinite; }
  .tot-bat-c { animation: tot-bat-a 27s linear 8s infinite; }
  .tot-wings { transform-box: fill-box; transform-origin: 50% 100%; animation: tot-flap 0.42s ease-in-out infinite; }
  .tot-window { animation: tot-flicker 5s steps(1, end) infinite; animation-delay: var(--d, 0s); }
  .tot-neon { animation: tot-neon 6s steps(1, end) infinite; }
  .tot-creature { transform-box: fill-box; transform-origin: 50% 100%; animation: tot-peek 11s ease-in-out infinite; }
  .tot-eye { transform-box: fill-box; transform-origin: 50% 50%; animation: tot-blink 5.5s ease-in-out infinite; }
  .tot-moon-halo { transform-box: fill-box; transform-origin: 50% 50%; animation: tot-moon 4.5s ease-in-out infinite alternate; }
  .tot-lantern { transform-box: fill-box; transform-origin: 50% 0%; animation: tot-sway 3.2s ease-in-out infinite alternate; }
  .tot-btn:hover .tot-btn-text, .tot-btn:focus-visible .tot-btn-text { animation: tot-glitch 1.1s steps(1, end) infinite; display: inline-block; }
}
`;

/** One cartoon bat, centred on 0,0. The wings flap together; the body stays still. */
function Bat() {
  return (
    <g>
      <g className="tot-wings">
        <path d="M0 0C-8-14-26-16-42-4C-34-5-28 1-24 7C-18 2-9 3 0 9Z" fill="#05030a" />
        <path d="M0 0C8-14 26-16 42-4C34-5 28 1 24 7C18 2 9 3 0 9Z" fill="#05030a" />
      </g>
      <ellipse cx="0" cy="4" rx="5" ry="8" fill="#05030a" />
      <path d="M-4-3L-6-11L-1-5ZM4-3L6-11L1-5Z" fill="#05030a" />
      <circle cx="-2" cy="1" r="1.1" fill="#fde047" />
      <circle cx="2" cy="1" r="1.1" fill="#fde047" />
    </g>
  );
}

/** A leaning gravestone, with a cross on top as an option. */
function Grave({ x, y, h = 46, cross = false }: { x: number; y: number; h?: number; cross?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M-14 0V${-h + 12}C-14 ${-h} 14 ${-h} 14 ${-h + 12}V0Z`} fill="#1a0d17" stroke="#3a1a2a" strokeWidth="2" />
      {cross && <path d={`M0 ${-h + 8}V${-h + 26}M-6 ${-h + 14}H6`} stroke="#4a2236" strokeWidth="3" strokeLinecap="round" />}
    </g>
  );
}

/** A jack-o'-lantern with a lit face. */
function Jack({ x, y, s = 1, delay = "0s" }: { x: number; y: number; s?: number; delay?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="-16" rx="22" ry="17" fill="#ea580c" />
      <path d="M-8-32C-8-38-3-40 3-41" stroke="#4d7c0f" strokeWidth="4" fill="none" strokeLinecap="round" />
      <g className="tot-window" style={{ "--d": delay } as CSSProperties}>
        <path d="M-12-22L-6-28L-2-21ZM12-22L6-28L2-21ZM-11-10L-6-6L-2-10L2-6L6-10L11-6" fill="#fde047" stroke="#fde047" strokeWidth="1.6" strokeLinejoin="round" />
      </g>
    </g>
  );
}

/** The scene. Place it as the first child of a `relative overflow-hidden` stage. */
export function TrickOrTreatScene() {
  const stars = [
    [90, 30], [210, 70], [340, 20], [470, 60], [610, 30], [760, 70], [840, 15], [1180, 40], [1290, 80], [1380, 30], [60, 120], [1330, 140],
  ];
  return (
    <div aria-hidden="true" data-scene="trick-or-treat" className="pointer-events-none absolute inset-0 z-0">
      <style>{TOT_CSS}</style>
      <svg viewBox="0 0 1440 560" preserveAspectRatio="xMidYMid slice" className="h-full w-full" focusable="false">
        <defs>
          <linearGradient id="tot-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#450a0a" stopOpacity="0" />
            <stop offset="0.55" stopColor="#7f1d1d" stopOpacity="0.55" />
            <stop offset="1" stopColor="#3b0a12" stopOpacity="0.9" />
          </linearGradient>
          <radialGradient id="tot-moon" cx="0.38" cy="0.35" r="0.8">
            <stop offset="0" stopColor="#fdba74" />
            <stop offset="0.6" stopColor="#f97316" />
            <stop offset="1" stopColor="#c2410c" />
          </radialGradient>
          <radialGradient id="tot-door" cx="0.5" cy="0.6" r="0.7">
            <stop offset="0" stopColor="#fde047" />
            <stop offset="1" stopColor="#ea580c" />
          </radialGradient>
          <filter id="tot-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect width="1440" height="560" fill="url(#tot-sky)" />
        {stars.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.8" fill="#fecaca" opacity="0.7" />
        ))}

        {/* The moon with ringed halos. */}
        <circle className="tot-moon-halo" cx="1120" cy="140" r="140" fill="none" stroke="#fb923c" strokeOpacity="0.18" strokeWidth="20" />
        <circle className="tot-moon-halo" cx="1120" cy="140" r="105" fill="none" stroke="#fb923c" strokeOpacity="0.28" strokeWidth="12" />
        <circle cx="1120" cy="140" r="80" fill="url(#tot-moon)" />
        <circle cx="1088" cy="118" r="9" fill="#c2410c" opacity="0.5" />
        <circle cx="1152" cy="162" r="12" fill="#c2410c" opacity="0.4" />

        {/* Clouds. */}
        <g fill="#2a0d18" opacity="0.75">
          <ellipse cx="640" cy="160" rx="140" ry="20" />
          <ellipse cx="740" cy="150" rx="85" ry="20" />
          <ellipse cx="1260" cy="175" rx="120" ry="18" />
          <ellipse cx="180" cy="185" rx="110" ry="16" />
        </g>

        {/* Hills. */}
        <path d="M0 320C180 280 360 340 640 320S1080 270 1440 320V560H0Z" fill="#1d0a14" />
        <path d="M0 370C220 340 460 380 720 362S1160 330 1440 368V560H0Z" fill="#12060c" />

        {/* Graves. */}
        <Grave x={50} y={380} cross />
        <Grave x={110} y={390} h={26} />
        <Grave x={1210} y={360} h={36} cross />
        <Grave x={1300} y={372} h={28} />

        {/* The neon sign — significantly smaller. */}
        <g transform="translate(320 80) scale(0.52)">
          <path d="M-50 220V120M50 220V120" stroke="#24101a" strokeWidth="6" strokeLinecap="round" />
          <path d="M-50 130H50" stroke="#24101a" strokeWidth="4" strokeLinecap="round" />
          <g className="tot-neon" filter="url(#tot-glow)">
            <rect x="-140" y="60" width="280" height="70" rx="12" fill="#1a0a12" stroke="#fb923c" strokeWidth="4" />
            <text className="tot-sign-text" x="0" y="102" textAnchor="middle" fontSize="32" fill="#fdba74">
              Trick or Treat
            </text>
            <text className="tot-sign-text" x="0" y="120" textAnchor="middle" fontSize="13" fill="#fb923c" letterSpacing="1.5">
              if you dare
            </text>
          </g>
        </g>

        {/* The haunted house — significantly smaller. */}
        <g transform="translate(980 40) scale(0.48)">
          <path d="M850 220V50L890 20L930 50V220Z" fill="#0a0410" />
          <path d="M840 54L890 2L940 54Z" fill="#14091d" />
          <path d="M890 2V-10" stroke="#0a0410" strokeWidth="2.5" />
          <path d="M915 220V95H1095V220Z" fill="#0c0612" />
          <path d="M902 102L1005 42L1108 102Z" fill="#14091d" />
          <path d="M1068 54V20L1082 20V64Z" fill="#0a0410" />
          <g className="tot-window" style={{ "--d": "0.4s" } as CSSProperties}>
            <rect x="875" y="75" width="16" height="22" rx="8" fill="#fde047" />
            <rect x="942" y="118" width="20" height="28" rx="2.5" fill="#fb923c" />
            <rect x="1038" y="118" width="20" height="28" rx="2.5" fill="#fde047" />
          </g>
          <g className="tot-window" style={{ "--d": "2.2s" } as CSSProperties}>
            <path d="M993 68L1005 56L1017 68V80H993Z" fill="#fde047" />
          </g>
          <path d="M978 125H1030V220H978Z" fill="url(#tot-door)" />
          <path d="M978 125H1030V220" fill="none" stroke="#0a0410" strokeWidth="3.5" />
          {/* The nefarious creature in the doorway. */}
          <g className="tot-creature">
            <path d="M987 220C987 192 990 172 1001 164C1012 172 1015 192 1015 220Z" fill="#05030a" />
            <ellipse cx="1001" cy="154" rx="12" ry="14" fill="#05030a" />
            <path d="M990 149L986 132L996 143ZM1012 149L1016 132L1006 143Z" fill="#05030a" />
            <g className="tot-eye">
              <ellipse cx="996" cy="150" rx="2.8" ry="3.6" fill="#a3e635" />
              <ellipse cx="1006" cy="150" rx="2.8" ry="3.6" fill="#a3e635" />
            </g>
            <path d="M992 160Q1001 168 1010 160L1008 164L1006 160L1004 165L1001 160L999 165L996 161Z" fill="#f5f5f4" />
          </g>
          {/* A swaying lantern on the porch. */}
          <g className="tot-lantern">
            <path d="M1044 125V136" stroke="#05030a" strokeWidth="1.6" />
            <rect x="1038" y="136" width="11" height="13" rx="2" fill="#fb923c" filter="url(#tot-glow)" />
          </g>
        </g>

        {/* Jack-o'-lanterns — smaller to match. */}
        <Jack x={1180} y={200} s={0.45} delay="1s" />
        <Jack x={980} y={210} s={0.35} delay="3s" />
        <Jack x={1280} y={215} s={0.5} delay="0.5s" />

        {/* Bats. */}
        <g transform="translate(660 70) scale(0.75)">
          <g className="tot-bat-a"><Bat /></g>
        </g>
        <g transform="translate(240 120) scale(0.5)">
          <g className="tot-bat-b"><Bat /></g>
        </g>
        <g transform="translate(1080 60) scale(0.4)">
          <g className="tot-bat-c"><Bat /></g>
        </g>
      </svg>
    </div>
  );
}

/** The real, focusable control: an orange pill that takes you to the three worlds. */
export function TrickOrTreatButton({ onPress }: { onPress: () => void }) {
  return (
    <button
      type="button"
      onClick={onPress}
      aria-label="Trick or Treat: jump to the three worlds"
      className="tot-btn inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-amber-300 to-orange-400 px-8 py-3 text-2xl text-slate-950 shadow-[0_10px_36px_-8px_rgba(249,115,22,0.8)] transition-[filter] hover:brightness-110"
    >
      <span className="tot-btn-text">Trick or Treat</span>
    </button>
  );
}
