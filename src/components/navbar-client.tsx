"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/navbar";

export default function NavbarClient() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  if (!mounted) return null;

  return <Navbar />;
}
