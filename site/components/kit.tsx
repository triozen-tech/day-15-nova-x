"use client";

// Nova X shared blocks: travel stops (F1 anchors), the S12 pixel edge, the corner mark tone watcher.
import { useEffect, useRef, type CSSProperties } from "react";
import { gsap } from "@/lib/gsap";
import { IMG } from "../content";

/** The Pad image (trimmed cut-out). One design everywhere: every angle comes from a CSS 3D pose, so the dial, sticks
 *  and buttons never jump. `ar` = width / height. */
export const POSES = {
  hero: { src: `${IMG}/pad-ch-hero.webp`, ar: 1.793 }, // cut from the hero still itself (the reference design)
} as const;
export type Pose = keyof typeof POSES;

/** Where the hero's own Pad sits in the hero frame (fractions of the 2752×1536 still), for the pixel-matched step-out. */
export const HERO_PAD = { x: 0.1555, y: 0.5355, w: 0.3401, h: 0.3399 };

/** The CSS 3D pose of a stop: rz = roll (2D rotate), rx = tip toward/away (deg), ry = turn (deg). */
export const poseTransform = (rz = 0, rx = 0, ry = 0) => `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`;

/**
 * A travel stop: an invisible anchor for the travelling Pad (measured live every frame by the Traveller) that also
 * holds the Pad's pose for this section. ?static=1 shows the pose here; with motion on, the Traveller draws the Pad.
 *  quiet    = the section draws its own copy here (lesson 99: never two at once), so the stop stays empty
 *  dissolve = the traveller fades out into that copy while the section holds, and back in as it leaves
 *  hide     = no Pad in this section (it fades out on the way in)
 *  exact    = pixel-matched spot (the hero film): no idle float while resting here
 *  hold     = "a,b": the part of the section's scroll span (0..1) the Pad rests here (default: the section's middle)
 */
export function Stop({
  pose = "hero",
  w,
  rz = 0,
  rx = 0,
  ry = 0,
  quiet = false,
  dissolve = false,
  hide = false,
  exact = false,
  hold,
  className = "",
  style,
}: {
  pose?: Pose;
  w: number;
  rz?: number;
  rx?: number;
  ry?: number;
  quiet?: boolean;
  dissolve?: boolean;
  hide?: boolean;
  exact?: boolean;
  hold?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const p = POSES[pose];
  return (
    <div
      data-anchor
      data-pose={pose}
      data-rz={rz}
      data-rx={rx}
      data-ry={ry}
      data-dissolve={dissolve || undefined}
      data-hide={hide || undefined}
      data-exact={exact || undefined}
      data-hold={hold}
      className={`nx-stop absolute ${className}`}
      style={{ width: w, height: Math.round(w / p.ar), ...style }}
    >
      {!quiet && !hide && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.src} alt="" draggable={false} style={{ transform: poseTransform(rz, rx, ry) }} />
      )}
    </div>
  );
}

const rnd = (i: number, seed: number) => {
  const v = Math.sin(i * 12.9898 * seed + seed * 78.233) * 43758.5453;
  return v - Math.floor(v);
};

/**
 * S12 pixel edge: two rows of 36 px squares in the NEXT section's colour along the section's bottom (or the top with
 * `flip`), the upper row broken up. X3: the squares rise into place as the boundary passes (scrubbed); static = built.
 */
export function PixelEdge({ color, flip = false, seed = 1, className = "" }: { color: string; flip?: boolean; seed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const cells = 40;
  const rows = [0, 1].map((row) => Array.from({ length: cells }, (_, i) => (row === 1 ? true : rnd(i, seed) > 0.45)));
  const order = flip ? [rows[1], rows[0]] : rows;
  useEffect(() => {
    const el = ref.current;
    if (!el || new URLSearchParams(window.location.search).has("static")) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>("i[data-on]"));
    const th = items.map((it, k) => (it.dataset.row === (flip ? "0" : "1") ? rnd(k, seed + 3) * 0.3 : 0.25 + rnd(k, seed + 7) * 0.45));
    const tick = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < -40 || r.top > vh + 40) return;
      const q = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.55)));
      items.forEach((it, k) => {
        const s = Math.min(1, Math.max(0, (q - th[k]) / 0.25));
        it.style.transform = `scaleY(${s.toFixed(3)})`;
      });
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [flip, seed]);
  return (
    <div ref={ref} aria-hidden className={`pointer-events-none absolute inset-x-0 z-[3] ${flip ? "top-0" : "bottom-0"} ${className}`} data-pixel-edge>
      {order.map((r, k) => (
        <div key={k} className="nx-pixels">
          {r.map((on, i) => (
            <i key={i} data-on={on || undefined} data-row={k} style={{ background: on ? color : "transparent", transformOrigin: flip ? "top" : "bottom" }} />
          ))}
        </div>
      ))}
    </div>
  );
}

/**
 * X8 · lights out: a band of squares (rows × 40) that fills from its bottom row up as it rises through the screen,
 * so the paper goes dark in a pixel wave before the signature. Static: hidden (the S12 edge shows the cut).
 */
export function PixelWipe({ color, rows = 4, className = "" }: { color: string; rows?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || new URLSearchParams(window.location.search).has("static")) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>("i"));
    const th = items.map((_, k) => {
      const row = Math.floor(k / 40);
      return ((rows - 1 - row) / rows) * 0.55 + rnd(k, 5) * 0.35;
    });
    const tick = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < -40 || r.top > vh + 40) return;
      const q = Math.min(1, Math.max(0, (vh - r.bottom) / (vh * 0.5)));
      items.forEach((it, k) => (it.style.opacity = Math.min(1, Math.max(0, (q - th[k]) / 0.12)).toFixed(3)));
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [rows]);
  return (
    <div ref={ref} aria-hidden className={`nx-wipe pointer-events-none absolute inset-x-0 z-[2] grid ${className}`} style={{ gridTemplateColumns: "repeat(40, 1fr)", height: rows * 36 }}>
      {Array.from({ length: rows * 40 }, (_, k) => (
        <i key={k} className="block" style={{ background: color, opacity: 0 }} />
      ))}
    </div>
  );
}

/** X89 · power on: a soft overexposure flash that peaks as the Pad section arrives after the dark signature. */
export function PowerFlash() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("static")) return;
    const tick = () => {
      const el = ref.current;
      const tall = document.querySelector<HTMLElement>(".nx-pad-tall");
      if (!el || !tall) return;
      const vh = window.innerHeight;
      const q = (vh * 0.9 - tall.getBoundingClientRect().top) / (vh * 0.65);
      const a = q > 0 && q < 1 ? Math.sin(Math.PI * q) * 0.55 : 0;
      el.style.opacity = a.toFixed(3);
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);
  return <div ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[55] bg-[#F7F4FF] opacity-0 mix-blend-screen" />;
}

/** Sets html[data-tone] from the section under the corner mark (so the fixed mark + dock switch ink on dark bands). */
export function ToneWatcher() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-tone]"));
    const pick = () => {
      const y = 40;
      const hit = els.find((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= y && r.bottom > y;
      });
      document.documentElement.dataset.tone = hit?.dataset.tone ?? "paper";
    };
    pick();
    window.addEventListener("scroll", pick, { passive: true });
    window.addEventListener("resize", pick);
    return () => {
      window.removeEventListener("scroll", pick);
      window.removeEventListener("resize", pick);
    };
  }, []);
  return null;
}

/** Steady ultraviolet seam glow for the blackout console, drawn from its measured seam mask (no pulse). Place it over
 *  the console image box (same size). */
export function SeamGlow() {
  // the blur sits on a wrapper: on one element CSS applies filter BEFORE mask, which would clip the bloom away
  const layer = (blur: number, opacity: number, color: string, blend: "normal" | "screen" = "normal", wide = false) => (
    <div style={{ position: "absolute", inset: 0, filter: blur ? `blur(${blur}px)` : undefined, opacity, mixBlendMode: blend }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: color,
          WebkitMaskImage: `url(${IMG}/console-blackout-seam${wide ? "-wide" : ""}.png)`,
          maskImage: `url(${IMG}/console-blackout-seam${wide ? "-wide" : ""}.png)`,
          WebkitMaskSize: "100% 100%",
          maskSize: "100% 100%",
        }}
      />
    </div>
  );
  return (
    <div aria-hidden data-seam-glow className="pointer-events-none absolute inset-0">
      {layer(22, 1, "#7a38ff", "normal", true)}
      {layer(9, 0.95, "#8b4dff", "normal", true)}
      {layer(4, 0.9, "#a679ff", "screen", true)}
      {layer(2.5, 1, "#c4a6ff", "screen")}
      {layer(0, 1, "#f4eeff", "screen")}
    </div>
  );
}

/**
 * Plays `fn` once when `ref` comes into view (its top passes `at` of the viewport height): section motions start while
 * the section is still arriving, so their sequence lands inside the record hold (lesson 74). Never in ?static=1.
 */
export function useOnEnter(ref: React.RefObject<HTMLElement | null>, fn: () => void | (() => void), at = 0.8, init?: (el: HTMLElement) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el || new URLSearchParams(window.location.search).has("static")) return;
    // the START state is set at once, so a section is never seen finished and then reset when its motion begins
    init?.(el);
    let done = false;
    let cleanup: void | (() => void);
    const check = () => {
      if (done) return;
      if (el.getBoundingClientRect().top < window.innerHeight * at) {
        done = true;
        cleanup = fn();
        window.removeEventListener("scroll", check);
      }
    };
    window.addEventListener("scroll", check, { passive: true });
    check();
    return () => {
      window.removeEventListener("scroll", check);
      if (typeof cleanup === "function") cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/** The section actually visible at screen-y `y`: highest z-index wins (sticky sections slide under their neighbours). */
export function visibleSectionAt(y: number, secs: HTMLElement[]) {
  let best: HTMLElement | null = null;
  let bestZ = -1;
  for (const s of secs) {
    const r = s.getBoundingClientRect();
    if (r.top <= y && r.bottom > y) {
      const z = parseInt(getComputedStyle(s).zIndex) || 0;
      if (z >= bestZ) {
        bestZ = z;
        best = s;
      }
    }
  }
  return best;
}

/** Is any VISIBLE text line (not covered by a section sliding over it) inside rect r? `list` = text-bearing elements. */
export function visibleTextIn(r: DOMRect, list: Element[], secs: HTMLElement[]) {
  for (const e of list) {
    const b = e.getBoundingClientRect();
    if (b.bottom <= r.top || b.top >= r.bottom || b.right <= r.left || b.left >= r.right) continue;
    const cs = getComputedStyle(e);
    if (cs.visibility === "hidden" || cs.display === "none" || cs.opacity === "0") continue;
    for (const n of Array.from(e.childNodes)) {
      if (n.nodeType !== 3 || !n.textContent?.trim()) continue;
      const range = document.createRange();
      range.selectNodeContents(n);
      for (const q of Array.from(range.getClientRects())) {
        if (q.right <= r.left || q.left >= r.right || q.bottom <= r.top || q.top >= r.bottom) continue;
        const own = e.closest<HTMLElement>("[data-tone]");
        const cy = (Math.max(q.top, r.top) + Math.min(q.bottom, r.bottom)) / 2;
        if (own && visibleSectionAt(cy, secs) !== own) continue; // covered by a section sliding over it
        return true;
      }
    }
  }
  return false;
}
