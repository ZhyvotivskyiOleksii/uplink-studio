"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FrozenRoute } from "@/components/frozen-route";

export default function LocaleTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [renderPath, setRenderPath] = useState(pathname);
  const [phase, setPhase] = useState<"visible" | "fadingOut" | "fadingIn">("visible");
  const outTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const normalizeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (pathname === renderPath) return;

    if (outTimerRef.current) clearTimeout(outTimerRef.current);
    if (normalizeTimerRef.current) clearTimeout(normalizeTimerRef.current);
    setPhase("fadingOut");

    // Fade out old -> short background pause -> fade in new
    outTimerRef.current = setTimeout(() => {
      setRenderPath(pathname);
      setPhase("fadingIn");
      normalizeTimerRef.current = setTimeout(() => {
        setPhase("visible");
      }, 1800);
    }, 1200);

    return () => {
      if (outTimerRef.current) clearTimeout(outTimerRef.current);
      if (normalizeTimerRef.current) clearTimeout(normalizeTimerRef.current);
    };
  }, [pathname, renderPath]);

  return (
    <motion.div
      key={renderPath}
      initial={phase === "fadingIn" ? { opacity: 0, y: 8 } : { opacity: 1, y: 0 }}
      animate={
        phase === "fadingOut"
          ? { opacity: 0, y: -8 }
          : { opacity: 1, y: 0 }
      }
      transition={
        phase === "fadingOut"
          ? { duration: 1.2, ease: "easeInOut" }
          : phase === "fadingIn"
            ? { duration: 1.3, delay: 0.35, ease: "easeInOut" }
            : { duration: 0.2, ease: "easeOut" }
      }
    >
      <FrozenRoute>{children}</FrozenRoute>
    </motion.div>
  );
}
