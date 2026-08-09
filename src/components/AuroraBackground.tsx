"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

interface BlobDef {
  color: string;
  style: React.CSSProperties;
  animate: Record<string, number[]>;
  duration: number;
  delay?: number;
  opacity?: number;
}

const HERO_BLOBS: BlobDef[] = [
  // amber — left anchor
  {
    color: "#d97706",
    style: { left: "-10%", top: "20%", width: 680, height: 480 },
    animate: {
      x: [0, 50, -30, 70, 0],
      y: [0, -40, 60, 10, 0],
      scaleX: [1, 1.18, 0.88, 1.12, 1],
      scaleY: [1, 0.82, 1.28, 0.92, 1],
      rotate: [0, 14, -10, 20, 0],
    },
    duration: 18,
    opacity: 0.52,
  },
  // amber — bottom left
  {
    color: "#f59e0b",
    style: { left: "-5%", bottom: "0%", width: 500, height: 360 },
    animate: {
      x: [0, 40, -50, 30, 0],
      y: [0, -50, 30, -40, 0],
      scaleX: [1, 0.88, 1.22, 0.9, 1],
      scaleY: [1, 1.24, 0.84, 1.14, 1],
      rotate: [0, -10, 18, -6, 0],
    },
    duration: 22,
    delay: 2,
    opacity: 0.38,
  },
  // purple — right anchor
  {
    color: "#7c3aed",
    style: { right: "-8%", top: "10%", width: 660, height: 460 },
    animate: {
      x: [0, -60, 40, -80, 0],
      y: [0, 50, -40, 60, 0],
      scaleX: [1, 0.86, 1.22, 0.9, 1],
      scaleY: [1, 1.28, 0.82, 1.16, 1],
      rotate: [0, -18, 12, -24, 0],
    },
    duration: 20,
    delay: 1,
    opacity: 0.55,
  },
  // violet — right mid
  {
    color: "#6d28d9",
    style: { right: "5%", bottom: "10%", width: 420, height: 300 },
    animate: {
      x: [0, -40, 60, -30, 0],
      y: [0, -30, 50, -60, 0],
      scaleX: [1, 1.2, 0.85, 1.1, 1],
      scaleY: [1, 0.8, 1.25, 0.88, 1],
      rotate: [0, 20, -15, 28, 0],
    },
    duration: 16,
    delay: 3,
    opacity: 0.40,
  },
  // amber-orange — center bridge
  {
    color: "#b45309",
    style: { left: "35%", top: "55%", width: 560, height: 380 },
    animate: {
      x: [0, 30, -50, 40, 0],
      y: [0, -40, 30, -50, 0],
      scaleX: [1, 1.1, 0.9, 1.08, 1],
      scaleY: [1, 0.92, 1.12, 0.95, 1],
      rotate: [0, 8, -6, 14, 0],
    },
    duration: 26,
    delay: 4,
    opacity: 0.22,
  },
];

const FAQ_BLOBS: BlobDef[] = [
  {
    color: "#6b1fd0",
    style: { left: "-5%", top: "20%", width: 600, height: 400 },
    animate: {
      x: [0, 60, -30, 80, 0],
      y: [0, -40, 60, 20, 0],
      scaleX: [1, 1.2, 0.85, 1.1, 1],
      scaleY: [1, 0.8, 1.3, 0.9, 1],
      rotate: [0, 18, -12, 25, 0],
    },
    duration: 18,
    opacity: 0.55,
  },
  {
    color: "#2338d4",
    style: { right: "-8%", top: "25%", width: 550, height: 380 },
    animate: {
      x: [0, -70, 40, -50, 0],
      y: [0, 50, -30, 60, 0],
      scaleX: [1, 0.85, 1.25, 0.9, 1],
      scaleY: [1, 1.3, 0.8, 1.15, 1],
      rotate: [0, -20, 14, -28, 0],
    },
    duration: 22,
    opacity: 0.55,
  },
  {
    color: "#0a82c8",
    style: { left: "30%", bottom: "0%", width: 520, height: 340 },
    animate: {
      x: [0, -40, 70, -20, 0],
      y: [0, -60, 30, -50, 0],
      scaleX: [1, 1.3, 0.8, 1.2, 1],
      scaleY: [1, 0.75, 1.35, 0.85, 1],
      rotate: [0, 15, -22, 10, 0],
    },
    duration: 20,
    opacity: 0.55,
  },
  {
    color: "#8a12e0",
    style: { left: "20%", top: "30%", width: 400, height: 280 },
    animate: {
      x: [0, 80, -50, 40, 0],
      y: [0, 30, -70, 50, 0],
      scaleX: [1, 0.9, 1.2, 0.85, 1],
      scaleY: [1, 1.2, 0.85, 1.1, 1],
      rotate: [0, -12, 28, -8, 0],
    },
    duration: 15,
    delay: 3,
    opacity: 0.55,
  },
  {
    color: "#0e6eb0",
    style: { right: "20%", bottom: "10%", width: 380, height: 260 },
    animate: {
      x: [0, -60, 30, -80, 0],
      y: [0, 40, -50, 20, 0],
      scaleX: [1, 1.15, 0.8, 1.25, 1],
      scaleY: [1, 0.85, 1.2, 0.9, 1],
      rotate: [0, 22, -16, 30, 0],
    },
    duration: 25,
    delay: 5,
    opacity: 0.55,
  },
];

// Simplified mobile blob definitions — 2 blobs per variant, no animation
const HERO_MOBILE_BLOBS = [
  { color: "#d97706", style: { left: "-10%", top: "10%", width: 260, height: 200 }, opacity: 0.38 },
  { color: "#7c3aed", style: { right: "-10%", top: "5%",  width: 240, height: 180 }, opacity: 0.40 },
];
const FAQ_MOBILE_BLOBS = [
  { color: "#6b1fd0", style: { left: "-5%",  top: "15%",    width: 240, height: 180 }, opacity: 0.32 },
  { color: "#d97706", style: { right: "-5%", bottom: "10%", width: 220, height: 160 }, opacity: 0.28 },
];

export default function AuroraBackground({ variant = "faq" }: { variant?: "hero" | "faq" }) {
  const prefersReduced = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const frame = requestAnimationFrame(() => setIsMobile(mq.matches));
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => {
      cancelAnimationFrame(frame);
      mq.removeEventListener("change", handler);
    };
  }, []);

  // On mobile or reduced-motion: render 2 static blobs, no JS animation
  if (isMobile || prefersReduced) {
    const mobileBlobs = variant === "hero" ? HERO_MOBILE_BLOBS : FAQ_MOBILE_BLOBS;
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {mobileBlobs.map((b, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              ...b.style,
              background: b.color,
              filter: "blur(50px)",
              opacity: b.opacity,
            }}
          />
        ))}
      </div>
    );
  }

  // Desktop: full animated blobs
  const blobs = variant === "hero" ? HERO_BLOBS : FAQ_BLOBS;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            ...b.style,
            background: b.color,
            filter: "blur(80px)",
            opacity: b.opacity ?? 0.55,
            willChange: "transform",
          }}
          animate={b.animate}
          transition={{
            duration: b.duration,
            delay: b.delay ?? 0,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
