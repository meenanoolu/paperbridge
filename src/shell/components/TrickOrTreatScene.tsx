import type { CSSProperties } from "react";

/**
 * The Trick or Treat night: a cartoon scene drawn for Skeleton Home. Three trick-or-treaters walk
 * a path up a hill to a haunted house on a dark red night, and something nefarious waits in the
 * doorway. A neon "Trick or Treat" sign hangs at the gate, bats cross the moon, and a flashlight
 * follows the pointer.
 *
 * It is all original inline SVG plus CSS, so it works offline and adds no image requests. It is
 * decorative (`aria-hidden`); the real "Trick or Treat" control is `TrickOrTreatButton`. Every
 * animation sits behind `prefers-reduced-motion: no-preference`, so reduced motion shows the
 * still scene.
 *
 * House positioned mid-right so it sits clearly in the viewport at normal zoom.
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
  @keyframes tot-scare { 0%, 56% { transform: translateY(0); } 61% { transform: translateY(-20px); } 66% { transform: translateY(0); } 71% { transform: translateY(-9px); } 76%, 100% { transform: translateY(0); } }
  @keyframes tot-walk { from { transform: translateY(0) rotate(-2deg); } to { transform: translateY(-5px) rotate(2deg); } }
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
  .tot-kid { animation: tot-scare 11s ease-out infinite; animation-delay: var(--d, 0s); }
  .tot-kid-body { transform-box: fill-box; transform-origin: 50% 100%; animation: tot-walk 0.6s ease-in-out infinite alternate; animation-delay: var(--d, 0s); }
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

/** A trick-or-treater: a body in a costume, a bucket, and a bob while walking. */
function Kid({ x, d, kind }: { x: number; d: string; kind: "ghost" | "witch" | "pumpkin" }) {
  return (
    <g transform={`translate(${x} 40)`}>
      <g className="tot-kid" style={{ "--d": d } as CSSProperties}>
        <g className="tot-kid-body" style={{ "--d": d } as CSSProperties}>
          {kind === "ghost" && (
            <g>
              <path d="M-17 280V246C-17 230-9 220 0 220S17 230 17 246V280L11 274L5.5 280L0 274L-5.5 280L-11 274Z" fill="#f4efe6" />
              <ellipse cx="-6" cy="240" rx="3" ry="4.4" fill="#16081a" />
              <ellipse cx="6" cy="240" rx="3" ry="4.4" fill="#16081a" />
              <ellipse cx="0" cy="251" rx="2.6" ry="3.2" fill="#16081a" />
            </g>
          )}
          {kind === "witch" && (
            <g>
              <path d="M-14 280L-9 242H9L14 280Z" fill="#2a1346" />
              <circle cx="0" cy="234" r="9" fill="#a3d977" />
              <path d="M-16 229H16L4 200L-4 200Z" fill="#3b1c63" />
              <rect x="-16" y="227" width="32" height="4" rx="2" fill="#fb923c" />
              <circle cx="-3" cy="234" r="1.3" fill="#16081a" />
              <circle cx="3" cy="234" r="1.3" fill="#16081a" />
            </g>
          )}
          {kind === "pumpkin" && (
            <g>
              <path d="M-13 280L-9 246H9L13 280Z" fill="#7f1d1d" />
              <ellipse cx="0" cy="234" rx="15" ry="13" fill="#f97316" />
              <path d="M-1 221C-1 216 2 214 5 213" stroke="#4d7c0f" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M-8 230L-4 226L-1 231ZM8 230L4 226L1 231ZM-6 238L-3 241L0 238L3 241L6 238" fill="#16081a" stroke="#16081a" strokeWidth="1.2" strokeLinejoin="round" />
            </g>
          )}
          <rect x="-24" y="254" width="12" height="2.4" rx="1.2" fill="#e5e7eb" transform="rotate(-18 -18 255)" />
          <path d="M-30 260H-18L-20 272H-28Z" fill="#fb923c" />
          <ellipse cx="-24" cy="260" rx="6" ry="1.8" fill="#9a3412" />
        </g>
      </g>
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
        <circle className="tot-moon-halo" cx="1120" cy="150" r="150" fill="none" stroke="#fb923c" strokeOpacity="0.18" strokeWidth="22" />
        <circle className="tot-moon-halo" cx="1120" cy="150" r="115" fill="none" stroke="#fb923c" strokeOpacity="0.28" strokeWidth="14" />
        <circle cx="1120" cy="150" r="88" fill="url(#tot-moon)" />
        <circle cx="1085" cy="128" r="10" fill="#c2410c" opacity="0.5" />
        <circle cx="1155" cy="175" r="14" fill="#c2410c" opacity="0.4" />

        {/* Clouds. */}
        <g fill="#2a0d18" opacity="0.8">
          <ellipse cx="640" cy="180" rx="150" ry="22" />
          <ellipse cx="740" cy="168" rx="90" ry="22" />
          <ellipse cx="1260" cy="195" rx="130" ry="20" />
          <ellipse cx="180" cy="205" rx="120" ry="18" />
        </g>

        {/* Hills and the path. */}
        <path d="M0 360C180 320 360 380 640 360S1080 310 1440 360V560H0Z" fill="#1d0a14" />
        <path d="M0 410C220 380 460 420 720 402S1160 370 1440 408V560H0Z" fill="#12060c" />
        <path d="M480 560C600 520 720 510 810 492S940 486 970 480" fill="none" stroke="#3a1a26" strokeWidth="44" strokeLinecap="round" />
        <path d="M480 560C600 520 720 510 810 492S940 486 970 480" fill="none" stroke="#5a2a36" strokeWidth="22" strokeLinecap="round" strokeDasharray="2 26" />

        {/* Graves. */}
        <Grave x={60} y={420} cross />
        <Grave x={120} y={430} h={28} />
        <Grave x={1220} y={400} h={40} cross />
        <Grave x={1310} y={412} h={32} />

        {/* The neon sign at the gate. */}
        <g transform="translate(180 -60)">
          <path d="M-50 320V190M50 320V190" stroke="#24101a" strokeWidth="6" strokeLinecap="round" />
          <path d="M-50 200H50" stroke="#24101a" strokeWidth="4" strokeLinecap="round" />
          <g className="tot-neon" filter="url(#tot-glow)">
            <rect x="-130" y="125" width="260" height="68" rx="12" fill="#1a0a12" stroke="#fb923c" strokeWidth="3.5" />
            <text className="tot-sign-text" x="0" y="165" textAnchor="middle" fontSize="32" fill="#fdba74">
              Trick or Treat
            </text>
            <text className="tot-sign-text" x="0" y="182" textAnchor="middle" fontSize="12" fill="#fb923c" letterSpacing="1.5">
              if you dare
            </text>
          </g>
        </g>

        {/* The haunted house — mid-right so it sits in the viewport. */}
        <g>
          <path d="M820 300V120L860 88L900 120V300Z" fill="#0a0410" />
          <path d="M810 124L860 68L910 124Z" fill="#14091d" />
          <path d="M860 68V54" stroke="#0a0410" strokeWidth="3" />
          <path d="M885 300V165H1075V300Z" fill="#0c0612" />
          <path d="M872 172L980 108L1088 172Z" fill="#14091d" />
          <path d="M1045 124V88L1060 88V134Z" fill="#0a0410" />
          <g className="tot-window" style={{ "--d": "0.4s" } as CSSProperties}>
            <rect x="845" y="145" width="18" height="26" rx="9" fill="#fde047" />
            <rect x="915" y="190" width="22" height="32" rx="3" fill="#fb923c" />
            <rect x="1015" y="190" width="22" height="32" rx="3" fill="#fde047" />
          </g>
          <g className="tot-window" style={{ "--d": "2.2s" } as CSSProperties}>
            <path d="M968 138L980 124L992 138V152H968Z" fill="#fde047" />
          </g>
          <path d="M952 198H1008V300H952Z" fill="url(#tot-door)" />
          <path d="M952 198H1008V300" fill="none" stroke="#0a0410" strokeWidth="4" />
          {/* The nefarious creature in the doorway. */}
          <g className="tot-creature">
            <path d="M962 300C962 270 966 248 978 238C990 248 994 270 994 300Z" fill="#05030a" />
            <ellipse cx="978" cy="226" rx="14" ry="16" fill="#05030a" />
            <path d="M966 220L961 202L972 214ZM990 220L995 202L984 214Z" fill="#05030a" />
            <g className="tot-eye">
              <ellipse cx="973" cy="222" rx="3.2" ry="4.2" fill="#a3e635" />
              <ellipse cx="983" cy="222" rx="3.2" ry="4.2" fill="#a3e635" />
            </g>
            <path d="M968 232Q978 242 988 232L986 237L983 232L981 238L978 232L976 238L973 233Z" fill="#f5f5f4" />
          </g>
          {/* A swaying lantern on the porch. */}
          <g className="tot-lantern">
            <path d="M1022 198V210" stroke="#05030a" strokeWidth="1.8" />
            <rect x="1016" y="210" width="12" height="15" rx="2.5" fill="#fb923c" filter="url(#tot-glow)" />
          </g>
        </g>

        {/* Jack-o'-lanterns. */}
        <Jack x={1100} y={310} delay="1s" />
        <Jack x={880} y={315} s={0.7} delay="3s" />
        <Jack x={1240} y={325} s={1} delay="0.5s" />

        {/* The trick-or-treaters. */}
        <Kid x={540} d="0s" kind="ghost" />
        <Kid x={610} d="0.2s" kind="witch" />
        <Kid x={680} d="0.4s" kind="pumpkin" />

        {/* Bats. */}
        <g transform="translate(680 80) scale(0.9)">
          <g className="tot-bat-a"><Bat /></g>
        </g>
        <g transform="translate(250 130) scale(0.65)">
          <g className="tot-bat-b"><Bat /></g>
        </g>
        <g transform="translate(1100 70) scale(0.5)">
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
