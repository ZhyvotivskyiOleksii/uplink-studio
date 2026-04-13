"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, type Variants } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import Link from "next/link";

const SERVICES_CYCLING = [
  "CASINO LANDINGS",
  "BETTING PROMOS",
  "AFFILIATE SITES",
  "IGAMING BRANDS",
  "PROMO PAGES",
];

function CyclingWord() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % SERVICES_CYCLING.length), 5000);
    return () => clearInterval(id);
  }, []);
  return (
    <>
      {/* Mobile: static, no animation */}
      <span className="block text-[#CCFF00] md:hidden">{SERVICES_CYCLING[0]}</span>
      {/* Desktop: animated cycling */}
      <span className="relative hidden overflow-hidden md:inline-block">
        <AnimatePresence mode="wait">
          <motion.span
            key={index}
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-110%", opacity: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="block text-[#CCFF00]"
          >
            {SERVICES_CYCLING[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </>
  );
}

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let raf: number;
    const timer = setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / 2000, 1);
        if (ref.current) ref.current.textContent = `${Math.round(to * (1 - Math.pow(1 - p, 3)))}${suffix}`;
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, 700);
    return () => { clearTimeout(timer); cancelAnimationFrame(raf); };
  }, [to, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

function TiltSticker({ children, className, rotate = 0, delay = 0 }: {
  children: React.ReactNode; className?: string; rotate?: number; delay?: number;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-1, 1], [18, -18]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-1, 1], [-18, 18]), { stiffness: 200, damping: 20 });
  const handle = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) / (r.width / 2));
    y.set((e.clientY - r.top - r.height / 2) / (r.height / 2));
  };
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, rotate: rotate - 8 }}
      animate={{ opacity: 1, scale: 1, rotate }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 600 }}
      className={`cursor-pointer ${className}`}
    >
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} onMouseMove={handle} onMouseLeave={() => { x.set(0); y.set(0); }}>
        {children}
      </motion.div>
    </motion.div>
  );
}

const CARDS = [
  { icon: "🎰", title: "Casino Promo Pages", desc: "High-converting promotional pages for online casinos — bonuses, tournaments, VIP offers." },
  { icon: "⚽", title: "Sportsbook Landings", desc: "Event-focused betting landing pages with live odds widgets and geo-targeted content." },
  { icon: "🤝", title: "Affiliate Sites", desc: "SEO-optimised affiliate portals, review sites and comparison platforms for iGaming traffic." },
  { icon: "🏆", title: "Tournament Pages", desc: "Dynamic tournament and leaderboard pages with real-time updates and player engagement." },
  { icon: "💎", title: "VIP & Loyalty Pages", desc: "Premium-feel VIP club pages that communicate exclusivity and drive high-value player sign-ups." },
  { icon: "📲", title: "App Download Pages", desc: "Mobile-first app landing pages optimized for store redirects, installs and player retention." },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.65, delay: i * 0.1, ease: EASE } }),
};

export default function IGamingPage() {
  const locale = useLocale();

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#060609]">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[#060609]" />
        {/* Mobile: static small blobs */}
        <div className="absolute -left-[10%] top-[15%] h-[260px] w-[260px] rounded-full bg-[#d97706] blur-[55px] opacity-[0.30] md:hidden" />
        <div className="absolute right-[-10%] top-[10%] h-[240px] w-[240px] rounded-full bg-[#7c3aed] blur-[50px] opacity-[0.28] md:hidden" />
        {/* Desktop: animated large blobs */}
        <motion.div
          className="absolute -left-[5%] top-[20%] hidden h-[700px] w-[700px] rounded-full bg-[#d97706] blur-[110px] md:block"
          animate={{ scale: [0.9, 1.08, 0.9], opacity: [0.22, 0.38, 0.22] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          style={{ willChange: "transform, opacity" }}
        />
        <motion.div
          className="absolute right-[-5%] top-[15%] hidden h-[600px] w-[600px] rounded-full bg-[#7c3aed] blur-[110px] md:block"
          animate={{ scale: [0.9, 1.1, 0.9], opacity: [0.2, 0.35, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          style={{ willChange: "transform, opacity" }}
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: "200px 200px",
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#060609] to-transparent" />
      </div>

      {/* Hero */}
      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-2 items-center gap-16 px-6 pb-0 pt-28 md:px-10">
        {/* LEFT */}
        <div className="flex min-w-0 flex-col">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-8 flex items-center gap-2.5 text-[14px] font-semibold tracking-[0.28em] text-[#f0b819]/60"
          >
            <span className="h-px w-6 bg-[#f0b819]/30" />
            iGAMING WEB STUDIO
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display mb-8 text-5xl font-black uppercase leading-[0.88] tracking-[-0.02em] lg:text-[86px] xl:text-[96px]"
          >
            <div style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.22)", color: "transparent" }}>WE BUILD</div>
            <div className="h-[96px] lg:h-[152px] xl:h-[172px]"><CyclingWord /></div>
            <div className="text-white">THAT WIN</div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="mb-10 max-w-md text-sm leading-relaxed text-white/40 md:text-base"
          >
            We craft marketing pages specifically for iGaming businesses — promo sites, affiliate portals, betting landings and brand pages that drive real player acquisition.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-wrap gap-3"
          >
            <motion.button
              whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}
              className="rounded-full bg-gradient-to-r from-[#ffd84d] to-[#f0b819] px-9 py-4 text-sm font-extrabold tracking-[0.07em] text-black uppercase shadow-[0_0_28px_rgba(240,184,25,0.38)] transition-shadow hover:shadow-[0_0_44px_rgba(240,184,25,0.55)]"
            >
              Start Project
            </motion.button>
            <Link href={`/${locale}`}>
              <motion.div
                whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}
                className="cursor-pointer rounded-full border border-white/12 px-9 py-4 text-sm font-bold tracking-[0.07em] text-white/50 uppercase transition-all hover:border-white/28 hover:text-white/80"
              >
                View Portfolio
              </motion.div>
            </Link>
          </motion.div>
        </div>

        {/* RIGHT — floating badges */}
        <div className="relative hidden h-[480px] min-w-0 lg:block">
          {/* Main info card */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-8 mx-auto max-w-sm rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md"
          >
            <p className="mb-1 text-[14px] font-semibold uppercase tracking-[0.2em] text-white/35">What we do for iGaming</p>
            <p className="mb-4 text-base font-bold text-white">Marketing Pages</p>
            <div className="space-y-2">
              {["Casino Promo Sites", "Affiliate Portals", "Betting Landings", "Tournament Pages", "App Download Pages"].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                  className="flex items-center gap-2.5 text-sm text-white/60"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#CCFF00]" />
                  {item}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Badge — GEO */}
          <motion.div
            initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="absolute -top-10 right-0 rounded-2xl border border-white/10 bg-[#07070d]/90 px-4 py-3 shadow-lg backdrop-blur-md"
          >
            <p className="text-[14px] uppercase tracking-widest text-white/30">GEO Coverage</p>
            <p className="text-2xl font-black text-white">40+ <span className="text-sm font-semibold text-[#CCFF00]">markets</span></p>
          </motion.div>

          {/* Badge — Conversion */}
          <motion.div
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 1.0 }}
            className="absolute right-0 top-1/2 -translate-y-4 rounded-2xl border border-white/10 bg-[#07070d]/90 px-4 py-3 shadow-lg backdrop-blur-md"
          >
            <p className="text-[14px] uppercase tracking-widest text-white/30">Avg. Conversion</p>
            <p className="text-2xl font-black text-white">+38% <span className="text-sm font-semibold text-[#CCFF00]">uplift</span></p>
          </motion.div>

          {/* Badge — Speed */}
          <motion.div
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 1.2 }}
            className="absolute bottom-16 left-0 rounded-2xl border border-white/10 bg-[#07070d]/90 px-4 py-3 shadow-lg backdrop-blur-md"
          >
            <p className="text-[14px] uppercase tracking-widest text-white/30">Delivery</p>
            <p className="text-2xl font-black text-white">14 <span className="text-sm font-semibold text-white/50">days avg</span></p>
          </motion.div>

          <TiltSticker rotate={-14} delay={1.3} className="absolute -left-10 bottom-44">
            <div className="flex h-20 w-20 items-center justify-center rounded-[22px] bg-[#3b3fe8] shadow-[0_12px_40px_rgba(59,63,232,0.45)]">
              <span className="font-mono text-2xl font-black text-white">{`</>`}</span>
            </div>
          </TiltSticker>

          <TiltSticker rotate={12} delay={1.5} className="absolute -right-6 bottom-10">
            <div className="flex h-20 w-20 items-center justify-center rounded-[22px] bg-[#f0a8e0] shadow-[0_12px_40px_rgba(240,100,255,0.45)]">
              <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none">
                {[0, 60, 120].map((deg) => (
                  <line key={deg}
                    x1={12 + 9 * Math.cos((deg * Math.PI) / 180)} y1={12 + 9 * Math.sin((deg * Math.PI) / 180)}
                    x2={12 - 9 * Math.cos((deg * Math.PI) / 180)} y2={12 - 9 * Math.sin((deg * Math.PI) / 180)}
                    stroke="black" strokeWidth="2.8" strokeLinecap="round"
                  />
                ))}
              </svg>
            </div>
          </TiltSticker>

          <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7c3aed]/15 blur-[80px]" />
        </div>
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.8 }}
        className="relative ml-auto w-full max-w-7xl px-6 pb-10 md:px-10"
      >
        <div className="ml-auto flex w-fit items-center border-t border-white/[0.07] pt-7">
          {[
            { to: 50, suffix: "+", label: "Projects", w: "w-28" },
            { to: 40, suffix: "+", label: "GEO Markets", w: "w-28" },
            { to: 100, suffix: "%", label: "On Time", w: "w-36" },
          ].map((stat, i) => (
            <div key={i} className="flex items-center">
              <div className="flex flex-col items-start gap-1 px-8">
                <div className={`font-display text-4xl font-black text-white tabular-nums md:text-5xl ${stat.w}`}>
                  <CountUp to={stat.to} suffix={stat.suffix} />
                </div>
                <span className="text-[14px] font-semibold uppercase tracking-[0.22em] text-white/30">{stat.label}</span>
              </div>
              {i < 2 && <div className="h-10 w-px bg-white/40" />}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Services grid */}
      <div className="relative mx-auto max-w-7xl px-6 pb-24 md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-8 text-[14px] font-semibold uppercase tracking-[0.28em] text-white/25"
        >
          What we build for iGaming
        </motion.p>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((s, i) => (
            <motion.div
              key={s.title}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-white/8 bg-white/[0.03] p-6 transition-colors hover:border-white/15 hover:bg-white/[0.05]"
            >
              <div className="mb-4 text-3xl">{s.icon}</div>
              <h3 className="mb-2 text-base font-bold text-white">{s.title}</h3>
              <p className="text-sm leading-relaxed text-white/40">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
