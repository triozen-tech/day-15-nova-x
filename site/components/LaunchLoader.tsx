"use client";

// I6 · pixel transition loader on the 12-col module. From the very first paint (pure CSS, lesson 11): ultraviolet cells
// fill the paper in a random wave while a corner counter runs T–10 → T–00. When the hero's film, glass mask and the
// display font are loaded (min 1.4 s), the cells clear from the centre outward onto the already-drawing hero and the
// overlay is removed. "Lifting" is announced as the wipe STARTS (lesson 80: the engine loader is off), so the hero
// intro moves from the loader's last frame (lesson 4). ?static=1: no loader.
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/gsap";
import { IMG } from "../content";

const COLS = 24;
const ROWS = 15;
let lifted = false;
const EVT = "nx:lifting";

/** Run fn when the loader starts lifting (at once if it already has). Returns an unsubscribe. */
export function onLoaderLifting(fn: () => void) {
  if (lifted) {
    fn();
    return () => {};
  }
  const h = () => fn();
  window.addEventListener(EVT, h, { once: true });
  return () => window.removeEventListener(EVT, h);
}

// deterministic "random" (same on server and client)
const rnd = (i: number) => {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const CELLS = Array.from({ length: COLS * ROWS }, (_, i) => {
  const c = i % COLS;
  const r = Math.floor(i / COLS);
  const dx = (c + 0.5) / COLS - 0.5;
  const dy = ((r + 0.5) / ROWS - 0.5) * (ROWS / COLS);
  return { inDelay: rnd(i) * 0.85, outDelay: Math.sqrt(dx * dx + dy * dy) * 0.9 };
});

const preload = (src: string) =>
  new Promise<void>((res) => {
    const i = new Image();
    i.onload = () => res();
    i.onerror = () => res();
    i.src = src;
  });

export default function LaunchLoader() {
  const root = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"in" | "out" | "gone">("in");

  useEffect(() => {
    if (prefersReducedMotion()) {
      lifted = true;
      setPhase("gone");
      return;
    }
    let cancelled = false;
    const minTime = new Promise((r) => setTimeout(r, 1400));
    const assets = Promise.all([
      preload(`${IMG}/hero.webp`),
      preload(`${IMG}/hero-glass-mask.png`),
      preload(`${IMG}/pad-ch-hero.webp`),
      document.fonts?.load("900 100px 'Schibsted Grotesk Variable'"),
    ]);
    const cap = new Promise((r) => setTimeout(r, 6000)); // never hang the page on a slow asset
    Promise.all([minTime, Promise.race([assets, cap])]).then(() => {
      if (cancelled) return;
      setPhase("out");
      lifted = true;
      window.dispatchEvent(new Event(EVT));
      setTimeout(() => !cancelled && setPhase("gone"), 1050);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (phase === "gone") return null;
  return (
    <div ref={root} data-loader data-nx-loader className={`nx-loader fixed inset-0 z-[100] ${phase === "out" ? "is-out" : ""}`} aria-hidden>
      <div className="nx-loader-grid absolute inset-0" style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)`, gridTemplateRows: `repeat(${ROWS}, 1fr)` }}>
        {CELLS.map((c, i) => (
          <i key={i} style={{ ["--in" as string]: `${c.inDelay.toFixed(3)}s`, ["--out" as string]: `${c.outDelay.toFixed(3)}s` }} />
        ))}
      </div>
      <div className="nx-loader-mark absolute inset-0 grid place-items-center">
        <span className="nx-display text-[120px] text-white">NOVA X</span>
      </div>
      <div className="nx-loader-count absolute bottom-[40px] left-[48px] flex items-baseline gap-3 text-white">
        <span className="nx-label">Launch sequence</span>
        <span className="nx-num nx-tab flex h-[64px] overflow-hidden text-[64px] leading-[64px]">
          <span>T–</span>
          <span className="nx-loader-digits flex flex-col">
            {Array.from({ length: 11 }, (_, k) => (
              <span key={k} className="h-[64px]">
                {String(10 - k).padStart(2, "0")}
              </span>
            ))}
          </span>
        </span>
      </div>
    </div>
  );
}
