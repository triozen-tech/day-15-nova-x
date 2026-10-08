"use client";

// F1 · the travelling Nova Pad. One design only (ch-hero, cut from the hero still): every angle comes from a CSS 3D
// pose, so the dial, sticks and buttons never jump between images.
//
// Anchors = the section stops (<Stop>, data-anchor), measured LIVE every frame (getBoundingClientRect), so stops inside
// sticky pinned stages work. Each stop owns a scroll range ("hold") where the Pad rests on it; between holds it flies
// to the next stop on a calm lifted arc (power2.inOut). An idle float runs everywhere except on exact stops
// (data-exact: the hero film, where it must stay pixel-matched). ?static=1: not rendered (the stops show the pose).
import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { POSES, poseTransform, visibleTextIn } from "./kit";

type A = {
  el: HTMLElement;
  hold: [number, number];
  rz: number;
  rx: number;
  ry: number;
  pose: keyof typeof POSES;
  hide: boolean;
  dissolve: boolean;
  exact: boolean;
};

const ease = gsap.parseEase("power2.inOut");
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

function measure(): A[] {
  const vh = window.innerHeight;
  const max = Math.max(1, document.documentElement.scrollHeight - vh);
  let last = 0;
  return Array.from(document.querySelectorAll<HTMLElement>("[data-anchor]")).map((el) => {
    const sec = el.closest<HTMLElement>("[data-travel-section]") ?? el;
    const r = sec.getBoundingClientRect();
    const h = r.height;
    let top = r.top + window.scrollY;
    // a bottom-sticky section (the footer revealed under the page) sits at the END of its wrapper in the flow;
    // its live rect is its stuck position, so measure it from the wrapper instead
    const cs = getComputedStyle(sec);
    if (cs.position === "sticky" && cs.bottom !== "auto" && sec.parentElement) {
      top = sec.parentElement.getBoundingClientRect().bottom + window.scrollY - h;
    } else if (cs.position === "sticky") {
      top = sec.offsetTop + (sec.offsetParent as HTMLElement | null ? (sec.offsetParent as HTMLElement).getBoundingClientRect().top + window.scrollY : 0);
    }
    let hold: [number, number];
    if (el.dataset.hold) {
      // fractions of the section's pinned span [top, top + h − vh]
      const [fa, fb] = el.dataset.hold.split(",").map(Number);
      const s1 = Math.max(top + 1, top + h - vh);
      hold = [top + fa * (s1 - top), top + fb * (s1 - top)];
    } else {
      hold = [top + Math.min(h, vh) * 0.5 - vh * 0.5, top + h - vh * 0.75];
    }
    hold[0] = Math.min(max, Math.max(last, hold[0]));
    hold[1] = Math.min(max, Math.max(hold[0], hold[1]));
    last = hold[1];
    return {
      el,
      hold,
      rz: Number(el.dataset.rz ?? 0),
      rx: Number(el.dataset.rx ?? 0),
      ry: Number(el.dataset.ry ?? 0),
      pose: (el.dataset.pose as keyof typeof POSES) ?? "hero",
      hide: el.dataset.hide !== undefined,
      dissolve: el.dataset.dissolve !== undefined,
      exact: el.dataset.exact !== undefined,
    };
  });
}

export default function Traveller() {
  const [on, setOn] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const imgHero = useRef<HTMLImageElement>(null);
  const shadow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    setOn(true);
  }, []);

  useEffect(() => {
    if (!on) return;
    let anchors = measure();
    let t0 = 0;
    const later = () => {
      clearTimeout(t0);
      t0 = window.setTimeout(() => (anchors = measure()), 150);
    };
    const ro = new ResizeObserver(later);
    ro.observe(document.body);
    document.fonts?.ready.then(later);
    window.addEventListener("load", later);

    // text-avoid: the Pad never sits on visible text. Cached list of text-bearing elements (refreshed on DOM changes).
    const SEL = "h1,h2,h3,h4,p,span,li,a,button,s,b,blockquote,figcaption,text,tspan";
    let texts: Element[] = [];
    let secs: HTMLElement[] = [];
    const collect = () => {
      texts = Array.from(document.querySelectorAll(SEL)).filter((e) => !e.closest("[data-dock]") && !e.closest("[data-corner-mark]") && !e.closest("[data-loader]"));
      secs = Array.from(document.querySelectorAll<HTMLElement>("main [data-tone]"));
    };
    collect();
    let mo = 0;
    const obs = new MutationObserver(() => {
      window.clearTimeout(mo);
      mo = window.setTimeout(collect, 200);
    });
    obs.observe(document.body, { childList: true, subtree: true });
    let clear = 1; // 1 = shown, 0 = dipped out over text

    const tick = (time: number) => {
      const el = box.current;
      if (!el || !anchors.length) return;
      const y = window.scrollY;
      // which stop / leg are we on?
      let i = 0;
      while (i < anchors.length - 1 && y > anchors[i].hold[1]) i++;
      const a = anchors[i];
      const prev = anchors[i - 1];
      let from = a;
      let to = a;
      let t = 1;
      if (prev && y < a.hold[0]) {
        from = prev;
        to = a;
        t = ease(clamp01((y - prev.hold[1]) / Math.max(1, a.hold[0] - prev.hold[1])));
      }
      const ra = from.el.getBoundingClientRect();
      const rb = to.el.getBoundingClientRect();
      const lift = from === to ? 0 : Math.sin(Math.PI * t) * 90; // calm up-arc between stops
      const x = lerp(ra.left, rb.left, t);
      let yy = lerp(ra.top, rb.top, t) - lift;
      const w = lerp(ra.width, rb.width, t);
      const h = lerp(ra.height, rb.height, t);
      // idle float: never frozen, except on exact stops (and fading in as the Pad leaves them)
      const free = from === to ? (a.exact ? 0 : 1) : lerp(from.exact ? 0 : 1, to.exact ? 0 : 1, t);
      const bob = Math.sin(time * 1.6) * 9 * free;
      const sway = Math.sin(time * 0.9) * 2.2 * free;
      const turn = Math.sin(time * 0.7) * 5 * free;
      yy += bob;
      const rz = lerp(from.rz, to.rz, t) + sway;
      const rx = lerp(from.rx, to.rx, t);
      const ry = lerp(from.ry, to.ry, t) + turn;

      // visibility: hidden stops, dissolve stops (fade into the section's own copy while it holds)
      const vis = (s: A, at: number) => {
        if (s.hide) return 0;
        if (!s.dissolve) return 1;
        const span = Math.max(1, s.hold[1] - s.hold[0]);
        const k = (at - s.hold[0]) / span; // 0..1 inside the hold
        if (k <= 0 || k >= 1) return 1;
        return 1 - Math.min(1, Math.min(k, 1 - k) / 0.08); // ~0.4 s dissolve at each end of the hold
      };
      let op = 1;
      if (from === to) op = vis(a, y);
      else if (to.hide) op = 1 - clamp01(t * 1.6); // sinks out early on the way into a hidden stop
      else if (from.hide) op = clamp01((t - 0.35) / 0.65); // and comes back late on the way out
      // dip out while crossing visible text (≈ 4 frames out, 8 frames back), so the Pad never covers a word
      if (op > 0.02) {
        // look-ahead: the core grown by 48 px, so the dip completes before the Pad meets the text
        const core = new DOMRect(x + w * 0.06 - 48, yy + h * 0.08 - 48, w * 0.88 + 96, h * 0.84 + 96);
        const hit = visibleTextIn(core, texts, secs);
        clear = hit ? Math.max(0, clear - 0.4) : Math.min(1, clear + 0.12);
      }
      op *= clear;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${yy.toFixed(1)}px, 0)`;
      el.style.width = `${w.toFixed(1)}px`;
      el.style.height = `${h.toFixed(1)}px`;
      el.style.opacity = op.toFixed(3);
      const tr = poseTransform(rz, rx, ry);
      if (imgHero.current) imgHero.current.style.transform = tr;
      if (shadow.current) shadow.current.style.opacity = String(0.55 * free);
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      ro.disconnect();
      obs.disconnect();
      window.clearTimeout(mo);
      clearTimeout(t0);
      window.removeEventListener("load", later);
    };
  }, [on]);

  if (!on) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-[66] overflow-hidden" aria-hidden>
      <div ref={box} data-traveller className="absolute left-0 top-0 will-change-transform" style={{ opacity: 0 }}>
        <div ref={shadow} className="absolute left-[12%] top-[86%] h-[16%] w-[76%] rounded-[50%] bg-[rgba(40,24,90,.32)] blur-[16px]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={imgHero} src={POSES.hero.src} alt="" className="absolute inset-0 h-full w-full object-contain" draggable={false} />
      </div>
    </div>
  );
}
