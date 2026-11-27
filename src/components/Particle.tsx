"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// The particle engine is decorative: load it only after the page is idle so it
// never competes with first paint or hydration.
const Particles = dynamic(() => import("./ParticlesCanvas"), { ssr: false });

export default function Particle() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
    };
    if (w.requestIdleCallback) w.requestIdleCallback(() => setReady(true), { timeout: 2500 });
    else window.setTimeout(() => setReady(true), 1200);
  }, []);

  return ready ? <Particles /> : null;
}
