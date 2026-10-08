"use client";

// CT04 restyled · the full ultraviolet band: "Be there at launch." with a live countdown to 11·11·26, 19:00 IST.
// M348 · the digits sit on number wheels that spin in on enter (fading toward the edges, a slight 3D tilt) and land on
// the real values; the seconds wheel keeps rolling with real time afterwards (never frozen on camera).
// F8 · once the band arrives, a copy of the Pad arcs from its stop into the dock's Pre-order pill and the count bumps.
// ?static=1 draws the countdown's current value, no wheels, no ticking.
import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { IMG, LAUNCH, preorder } from "../content";
import { POSES, SeamGlow, Stop, useOnEnter } from "./kit";

const TARGET = () => new Date(LAUNCH).getTime();
/** days, hrs, min (whole) and seconds (fractional) left */
const parts = (ms: number) => {
  const s = Math.max(0, ms / 1000);
  return [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
};

export function useCountdown() {
  const [left, setLeft] = useState<number[] | null>(null);
  useEffect(() => {
    const tick = () => setLeft(parts(TARGET() - Date.now()).map(Math.floor));
    tick();
    if (prefersReducedMotion()) return;
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return left;
}

const pad2 = (n: number) => String(n).padStart(2, "0");
const ITEM = 112; // px per number on the wheel
const COPIES = 3; // the strip repeats 0..mod−1 so it can keep rolling across a wrap without a visible jump

/**
 * One number wheel (`unit` 0..3 = days, hrs, min, sec; `mod` = its range). On arrival it rolls UP from 00 to the
 * real value and never past it; afterwards it follows the live value (the seconds roll continuously, the others step
 * when they change). Item i on the strip shows (i mod mod).
 */
function Wheel({ unit, mod }: { unit: number; mod: number }) {
  const strip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const t0 = performance.now();
    const dur = 1500 + unit * 160;
    const ease = gsap.parseEase("power3.out");
    // seconds are unwrapped from the minute we started in, so they can run below 0 without a jump
    const s0 = (TARGET() - Date.now()) / 1000;
    const minuteBase = Math.floor(s0 / 60) * 60;
    let shown = mod; // strip index currently shown (starts on 00 in the middle copy)
    const tick = () => {
      const left = (TARGET() - Date.now()) / 1000;
      const live = unit === 3 ? left - minuteBase : Math.floor(parts(left * 1000)[unit]);
      const k = ease(Math.min(1, (performance.now() - t0) / dur));
      // during the roll-in: 00 → live (monotonic, never above the real value); afterwards: follow live
      let target = mod + live * k;
      // keep the index inside the strip: shift by whole copies (same digits, no visible jump)
      while (target < mod * 0.5) target += mod;
      while (target > mod * (COPIES - 0.5)) target -= mod;
      if (Math.abs(target - shown) > mod / 2) shown = target; // a re-base by a whole copy: jump with it
      shown += (target - shown) * (k < 1 || unit === 3 ? 1 : 0.18); // non-second units ease into a changed value
      el.style.transform = `translateY(${(-shown * ITEM).toFixed(1)}px)`;
      // wheel feel: items tilt and fade with their distance from the centre line
      const kids = el.children as HTMLCollectionOf<HTMLElement>;
      const from = Math.max(0, Math.floor(shown) - 2);
      for (let i = 0; i < kids.length; i++) {
        if (i < from || i > from + 5) {
          if (kids[i].style.opacity !== "0") kids[i].style.opacity = "0";
          continue;
        }
        const d = i - shown;
        // days / hrs / min never show a number above the real value (not even faintly at the wheel's edge)
        if (unit !== 3 && i > Math.ceil(target - 1e-3)) {
          kids[i].style.opacity = "0";
          continue;
        }
        kids[i].style.transform = `perspective(600px) rotateX(${(-d * 26).toFixed(1)}deg) scale(${(1 - Math.min(1, Math.abs(d)) * 0.12).toFixed(3)})`;
        kids[i].style.opacity = Math.max(0, 1 - Math.abs(d) * 0.8).toFixed(3);
      }
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [unit, mod]);

  const vals = Array.from({ length: mod * COPIES }, (_, i) => i % mod);
  return (
    <div className="relative h-[112px] overflow-hidden [mask-image:linear-gradient(180deg,transparent,#000_24%,#000_76%,transparent)]">
      <div ref={strip} className="absolute inset-x-0 top-0 will-change-transform" style={{ transform: `translateY(${-mod * ITEM}px)` }}>
        {vals.map((v, i) => (
          <p key={i} className="nx-num nx-tab h-[112px] text-[128px] leading-[112px] text-white" style={{ opacity: i === mod ? 1 : 0 }}>
            {pad2(v)}
          </p>
        ))}
      </div>
    </div>
  );
}

export default function Countdown() {
  const left = useCountdown();
  const sec = useRef<HTMLElement>(null);
  const word = useRef<HTMLDivElement>(null);
  const [spin, setSpin] = useState(false);
  const [still, setStill] = useState(false);
  useEffect(() => setStill(prefersReducedMotion()), []);

  // X25 · solid panel sweep: the ultraviolet band sweeps in from the left (clip-path), a giant NOVA X riding its
  // leading edge, and stays as the pre-order band. Scrubbed by the section's arrival (top: 100% → 40% of the screen).
  useEffect(() => {
    const s = sec.current;
    if (!s || prefersReducedMotion()) return;
    const ease = gsap.parseEase("power2.inOut");
    const tick = () => {
      const top = s.getBoundingClientRect().top;
      const vh = window.innerHeight;
      const q = ease(Math.min(1, Math.max(0, (vh - top) / (vh * 0.6))));
      // a white cover (the reviews' colour) slides off to the right; the edge + wordmark ride its left side
      const w = word.current;
      if (w) {
        w.style.transform = `translateX(${(q * s.offsetWidth).toFixed(1)}px)`;
        w.style.visibility = q >= 1 ? "hidden" : "visible";
      }
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  useOnEnter(
    sec,
    () => {
      setSpin(true);
      // F8: a copy of the Pad arcs from its stop into the dock's Pre-order pill, then the count bumps
      const stop = sec.current!.querySelector<HTMLElement>("[data-anchor]");
      const target = document.querySelector<HTMLElement>("[data-dock-count]");
      if (!stop || !target) return;
      const ghost = document.createElement("img");
      ghost.src = POSES.hero.src;
      ghost.alt = "";
      const a = stop.getBoundingClientRect();
      Object.assign(ghost.style, {
        position: "fixed",
        left: "0",
        top: "0",
        width: `${a.width}px`,
        height: `${a.height}px`,
        zIndex: "80",
        pointerEvents: "none",
        objectFit: "contain",
        opacity: "0",
        transformOrigin: "50% 50%",
        filter: "drop-shadow(0 16px 20px rgba(20,6,60,.35))",
      });
      document.body.appendChild(ghost);
      const o = { t: 0 };
      const tw = gsap.to(o, {
        t: 1,
        delay: 1.0,
        duration: 1.0,
        ease: "power2.inOut",
        onStart: () => void (ghost.style.opacity = "1"),
        onUpdate: () => {
          // follow both ends live (the page may still be moving, lesson 83)
          const s = stop.getBoundingClientRect();
          const b = target.getBoundingClientRect();
          const x = s.left + (b.left + b.width / 2 - s.width / 2 - s.left) * o.t;
          const y = s.top + (b.top + b.height / 2 - s.height / 2 - s.top) * o.t - Math.sin(Math.PI * o.t) * 170;
          ghost.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${(1 - 0.86 * o.t).toFixed(3)}) rotate(${(8 + 26 * o.t).toFixed(1)}deg)`;
        },
        onComplete: () => {
          ghost.remove();
          window.dispatchEvent(new CustomEvent("nx:reserve"));
        },
      });
      return () => {
        tw.kill();
        ghost.remove();
      };
    },
    0.6,
  );

  return (
    <section ref={sec} id="preorder" data-tone="uv" data-travel-section className="nx-uv relative z-[2] overflow-hidden py-[150px]" data-record-time="1.4" data-record-hold="1.2" data-record-align="center" data-record-label="Pre-order">
      {/* X25: the white cover slides off to the right; its leading edge carries a bright line + the giant wordmark */}
      <div ref={word} aria-hidden className="nx-sweep pointer-events-none absolute inset-0 z-[3]">
        <div className="absolute inset-0 bg-white" />
        <span className="absolute left-0 top-0 h-full w-[6px] -translate-x-full bg-white shadow-[0_0_44px_14px_rgba(255,255,255,.7)]" />
        <span className="nx-display absolute right-full top-1/2 -translate-y-1/2 whitespace-nowrap pr-12 text-[220px] text-white/85">NOVA X</span>
      </div>
      <div className="nx-wrap nx-grid items-center">
        <div className="col-span-7">
          <p className="nx-index text-white/90">06 / Pre-order</p>
          <h2 className="nx-h mt-5 text-[96px] text-white">{preorder.title}</h2>
          <p className="nx-label mt-5 text-white/90">{preorder.when}</p>

          <div className="mt-12 grid grid-cols-4 border-l border-t border-white/30">
            {preorder.units.map((u, k) => (
              <div key={u} className="border-b border-r border-white/30 px-5 pb-4 pt-3">
                {spin ? (
                  <Wheel unit={k} mod={k === 0 ? 100 : k === 1 ? 24 : 60} />
                ) : (
                  <p data-wheel={k} className="nx-num nx-tab h-[112px] text-[128px] leading-[112px] text-white">
                    {still && left ? pad2(left[k]) : "00"}
                  </p>
                )}
                <p className="nx-label mt-2 text-white/90">{u}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex items-center gap-7">
            <button type="button" className="nx-btn nx-btn-white">
              {preorder.cta}
            </button>
            <p className="text-[16px] text-white/90">{preorder.note}</p>
          </div>
        </div>

        <div className="relative col-span-5 h-[520px]">
          <div className="absolute right-[-24px] top-[150px]" style={{ width: 560, height: 560 / 2.013 }}>
            <div className="absolute inset-[-30%] bg-[radial-gradient(closest-side,rgba(255,255,255,.22),transparent)]" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${IMG}/console-blackout.webp`} alt="Nova X Launch Edition" className="absolute inset-0 h-full w-full drop-shadow-[0_40px_50px_rgba(20,6,60,.45)]" draggable={false} />
            <SeamGlow />
          </div>
          <Stop w={220} rz={8} rx={6} className="left-[-10px] top-[40px]" />
        </div>
      </div>
    </section>
  );
}
