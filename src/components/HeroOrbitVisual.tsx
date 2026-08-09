"use client";

const CARDS = [
  {
    label: "STRATEGY",
    className: "left-[7%] top-[20%] -rotate-[7deg] sm:left-[6%] sm:top-[18%]",
    depth: "z-20 opacity-85",
  },
  {
    label: "DESIGN",
    className: "right-[7%] top-[25%] rotate-[6deg] sm:right-[6%] sm:top-[23%]",
    depth: "z-40",
  },
  {
    label: "DEVELOPMENT",
    className: "bottom-[18%] left-[4%] rotate-[5deg] sm:bottom-[15%] sm:left-[7%]",
    depth: "z-40",
  },
  {
    label: "GROWTH",
    className: "bottom-[20%] right-[7%] -rotate-[6deg] sm:bottom-[17%] sm:right-[8%]",
    depth: "z-20 opacity-90",
  },
] as const;

function UplinkU() {
  return (
    <svg
      className="h-full w-full overflow-visible"
      viewBox="0 0 560 560"
      role="presentation"
      focusable="false"
    >
      <defs>
        <path
          id="hero-static-u-shape"
          d="M132 98H226V306C226 354 250 382 280 382C310 382 334 354 334 306V98H428V310C428 416 368 472 280 472C192 472 132 416 132 310V98Z"
        />

        <linearGradient id="hero-static-u-front" x1="136" y1="96" x2="418" y2="460" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f7ffe0" stopOpacity="0.76" />
          <stop offset="0.2" stopColor="#ccff00" />
          <stop offset="0.48" stopColor="#76b800" />
          <stop offset="0.75" stopColor="#15151b" />
          <stop offset="1" stopColor="#2b163f" />
        </linearGradient>

        <linearGradient id="hero-static-u-side" x1="186" y1="104" x2="476" y2="476" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#22212b" />
          <stop offset="0.4" stopColor="#06070c" />
          <stop offset="0.74" stopColor="#151022" />
          <stop offset="1" stopColor="#6d28d9" stopOpacity="0.72" />
        </linearGradient>

        <linearGradient id="hero-static-u-rim" x1="150" y1="94" x2="420" y2="460" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.68" />
          <stop offset="0.19" stopColor="#ccff00" stopOpacity="0.74" />
          <stop offset="0.56" stopColor="#ffffff" stopOpacity="0.12" />
          <stop offset="1" stopColor="#a855f7" stopOpacity="0.62" />
        </linearGradient>

        <radialGradient id="hero-static-u-glass" cx="34%" cy="19%" r="78%">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.7" />
          <stop offset="0.18" stopColor="#ffffff" stopOpacity="0.2" />
          <stop offset="0.58" stopColor="#07070d" stopOpacity="0.08" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.42" />
        </radialGradient>

        <radialGradient id="hero-static-u-platform" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ccff00" stopOpacity="0.2" />
          <stop offset="0.38" stopColor="#8b5cf6" stopOpacity="0.15" />
          <stop offset="1" stopColor="#000000" stopOpacity="0" />
        </radialGradient>

        <filter id="hero-static-u-shadow" x="-20%" y="-20%" width="145%" height="150%">
          <feDropShadow dx="18" dy="26" stdDeviation="18" floodColor="#000000" floodOpacity="0.58" />
          <feDropShadow dx="0" dy="0" stdDeviation="15" floodColor="#7c3aed" floodOpacity="0.2" />
        </filter>
      </defs>

      <ellipse cx="306" cy="500" rx="178" ry="42" fill="url(#hero-static-u-platform)" opacity="0.9" />

      <g filter="url(#hero-static-u-shadow)">
        <use href="#hero-static-u-shape" transform="translate(42 30)" fill="url(#hero-static-u-side)" opacity="0.66" />
        <use href="#hero-static-u-shape" transform="translate(25 18)" fill="#05050a" opacity="0.66" />
        <use href="#hero-static-u-shape" transform="translate(10 7)" fill="url(#hero-static-u-rim)" opacity="0.9" />
        <use href="#hero-static-u-shape" fill="url(#hero-static-u-front)" />
        <use href="#hero-static-u-shape" fill="url(#hero-static-u-glass)" />
        <use href="#hero-static-u-shape" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="3" />
        <path
          d="M176 116H207V300C207 370 244 414 279 417"
          fill="none"
          stroke="rgba(255,255,255,0.26)"
          strokeLinecap="round"
          strokeWidth="8"
          opacity="0.55"
        />
        <path
          d="M365 118H397V304C397 397 349 441 282 442"
          fill="none"
          stroke="rgba(204,255,0,0.18)"
          strokeLinecap="round"
          strokeWidth="7"
          opacity="0.58"
        />
      </g>
    </svg>
  );
}

export default function HeroOrbitVisual() {
  return (
    <div aria-hidden="true" className="relative h-full w-full overflow-visible">
      <div className="pointer-events-none absolute left-[50%] top-[54%] h-[300px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.22)_0%,rgba(70,32,130,0.12)_38%,rgba(8,8,16,0.025)_62%,transparent_80%)] blur-[64px] sm:h-[460px] sm:w-[560px] sm:blur-[86px]" />
      <div className="pointer-events-none absolute left-[49%] top-[65%] h-[120px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(204,255,0,0.1)_0%,rgba(139,92,246,0.08)_42%,transparent_76%)] blur-[42px] sm:h-[180px] sm:w-[460px] sm:blur-[58px]" />

      <div className="pointer-events-none absolute left-1/2 top-[52%] z-10 h-[245px] w-[360px] -translate-x-1/2 -translate-y-1/2 sm:h-[330px] sm:w-[510px]">
        <div className="absolute left-1/2 top-1/2 h-[62%] w-[96%] -translate-x-1/2 -translate-y-1/2 rotate-[-14deg] rounded-[50%] border border-white/[0.075]" />
        <div className="absolute left-1/2 top-1/2 h-[45%] w-[82%] -translate-x-1/2 -translate-y-1/2 rotate-[10deg] rounded-[50%] border border-[#ccff00]/[0.075]" />
        <div className="absolute left-1/2 top-1/2 h-[78%] w-[72%] -translate-x-1/2 -translate-y-1/2 rotate-[34deg] rounded-[50%] border border-[#8b5cf6]/[0.08]" />
      </div>

      <div className="absolute left-1/2 top-[56%] z-30 h-[315px] w-[315px] -translate-x-1/2 -translate-y-1/2 sm:h-[470px] sm:w-[470px] lg:h-[500px] lg:w-[500px]">
        <UplinkU />
      </div>

      <div className="absolute inset-x-[5%] top-[13%] z-40 h-[74%] sm:inset-x-[4%]">
        {CARDS.map((card) => (
          <div
            key={card.label}
            className={`absolute ${card.className} ${card.depth} rounded-full border border-white/12 bg-[#08080f]/86 px-3.5 py-2 text-[9px] font-black uppercase tracking-[0.16em] text-white/76 shadow-[0_18px_42px_rgba(0,0,0,0.34)] backdrop-blur-xl sm:px-4 sm:py-2.5 sm:text-[10px]`}
          >
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#ccff00] shadow-[0_0_12px_rgba(204,255,0,0.72)]" />
            {card.label}
          </div>
        ))}
      </div>

    </div>
  );
}
