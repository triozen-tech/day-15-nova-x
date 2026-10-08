"use client";

// NV03 restyled · no top bar: a small NOVA X mark fixed top-left (ink follows the section tone) and a square-cornered
// launch dock fixed at the bottom: six chapter slots, a "Now:" label (Round 2: scrambles on change, M323), a live
// countdown chip and the ultraviolet Pre-order pill with its count (F8 lands here).
import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { chapters } from "../content";
import { useCountdown } from "./Countdown";

const pad2 = (n: number) => String(n).padStart(2, "0");

/** Text line boxes of an element (its own text nodes only) that touch the rect r. */
function textTouches(el: Element, r: DOMRect) {
  for (const n of Array.from(el.childNodes)) {
    if (n.nodeType !== 3 || !n.textContent?.trim()) continue;
    const range = document.createRange();
    range.selectNodeContents(n);
    for (const b of Array.from(range.getClientRects())) {
      if (b.right > r.left && b.left < r.right && b.bottom > r.top && b.top < r.bottom) return true;
    }
  }
  return false;
}

/**
 * The fixed NOVA X mark (top-left). Its ink follows the section under it (html[data-tone]), and it steps aside: every
 * frame it probes the area under itself (+8 px) and, if any real text line touches it, fades out until the text has
 * passed. No frame has the mark over text.
 */
export function CornerMark() {
  const mark = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const el = mark.current;
    if (!el) return;
    let hidden = false;
    // every text-bearing element (cached; refreshed on resize). pointer-events-none layers count too.
    const SEL = "h1,h2,h3,h4,p,span,li,a,button,s,b,blockquote,figcaption,text,tspan";
    let list: Element[] = [];
    const collect = () => (list = Array.from(document.querySelectorAll(SEL)).filter((e) => !el.contains(e) && e !== el && !e.closest("[data-dock]")));
    collect();
    const t0 = window.setTimeout(collect, 1500);
    window.addEventListener("resize", collect);
    let mo = 0;
    const obs = new MutationObserver(() => {
      window.clearTimeout(mo);
      mo = window.setTimeout(collect, 200);
    });
    obs.observe(document.body, { childList: true, subtree: true });
    const check = () => {
      const m = el.getBoundingClientRect();
      const r = new DOMRect(m.left - 24, m.top - 24, m.width + 48, m.height + 48); // look-ahead: hide before contact
      let hit = false;
      for (const e of list) {
        const b = e.getBoundingClientRect();
        if (b.bottom <= r.top || b.top >= r.bottom || b.right <= r.left || b.left >= r.right) continue;
        const cs = getComputedStyle(e);
        if (cs.visibility === "hidden" || cs.opacity === "0" || cs.display === "none") continue;
        if (textTouches(e, r)) {
          hit = true;
          break;
        }
      }
      if (hit !== hidden) {
        hidden = hit;
        // hide instantly (never a half-visible mark over text), come back with a short fade
        el.style.transition = hit ? "none" : "opacity 0.2s linear";
        el.style.opacity = hit ? "0" : "1";
      }
    };
    gsap.ticker.add(check);
    return () => {
      gsap.ticker.remove(check);
      window.clearTimeout(t0);
      window.clearTimeout(mo);
      obs.disconnect();
      window.removeEventListener("resize", collect);
    };
  }, []);
  return (
    <a ref={mark} data-corner-mark href="#top" className="nx-mark fixed left-[48px] top-[30px] z-[70] flex items-baseline gap-3">
      <span className="nx-display text-[26px] leading-none tracking-[-0.04em]">NOVA X</span>
      <span className="nx-label text-[12px] opacity-70">Concept</span>
    </a>
  );
}

export default function LaunchDock() {
  const left = useCountdown();
  const [active, setActive] = useState(0);
  const [players, setPlayers] = useState(false);
  const [perf, setPerf] = useState(false);
  const fade = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [bump, setBump] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [band, setBand] = useState(false);
  const now = useRef<HTMLSpanElement>(null);

  // M323 · the "Now" label scrambles to each chapter's name (≤ 0.3 s, lesson 63)
  const between = players || perf; // a section that is not one of the six chapters
  const label = players ? "Players" : perf ? "Performance" : chapters[active].label;
  useEffect(() => {
    const el = now.current;
    if (!el || el.textContent === label) return;
    const text = label;
    if (prefersReducedMotion()) {
      el.textContent = text;
      return;
    }
    const tw = gsap.to(el, { duration: 0.3, scrambleText: { text, chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", speed: 1.2 }, ease: "none" });
    return () => void tw.kill();
  }, [label]);

  useEffect(() => {
    const els = chapters.map((c) => document.getElementById(c.id));
    const pick = () => {
      const mid = window.innerHeight * 0.45;
      let a = 0;
      els.forEach((el, k) => {
        if (el && el.getBoundingClientRect().top < mid) a = k;
      });
      setActive(a);
      // the reviews are not a chapter: the label reads "Players" and no chapter box is current
      const rv = document.getElementById("reviews");
      const po = document.getElementById("preorder");
      setPlayers(!!rv && !!po && rv.getBoundingClientRect().top < mid && po.getBoundingClientRect().top >= mid);
      // Performance is not a chapter either: "Performance", no chapter box current
      const sp = document.getElementById("specs");
      const gm = document.getElementById("games");
      setPerf(!!sp && !!gm && sp.getBoundingClientRect().top < mid && gm.getBoundingClientRect().top >= mid);
      const hero = document.getElementById("top");
      setHidden(!!hero && hero.getBoundingClientRect().bottom > window.innerHeight * 0.35);
      // the fade band arrives first, so it is solid before the dock slides in
      setBand(!hero || hero.getBoundingClientRect().bottom < window.innerHeight * 0.6);
    };
    pick();
    window.addEventListener("scroll", pick, { passive: true });
    // F8: the Pad copy has landed in the pill → count + bump (announced as an event, lesson 120)
    const reserve = () => {
      setCount((c) => c + 1);
      setBump(true);
      window.setTimeout(() => setBump(false), 420);
    };
    window.addEventListener("nx:reserve", reserve);
    return () => {
      window.removeEventListener("scroll", pick);
      window.removeEventListener("nx:reserve", reserve);
    };
  }, []);

  // the dock sits on a soft fade of the page colour: text dissolves before it reaches the dock. The colour is sampled
  // per row from the section under it (two colours at a boundary), so the fade always matches what it covers.
  useEffect(() => {
    const COL: Record<string, [number, number, number]> = { paper: [240, 239, 244], white: [255, 255, 255], dark: [9, 8, 13], night: [18, 16, 25], uv: [106, 43, 242] };
    let lastBg = "";
    const tick = () => {
      const el = fade.current;
      if (!el) return;
      const vh = window.innerHeight;
      const H = el.offsetHeight;
      const secs = Array.from(document.querySelectorAll<HTMLElement>("main [data-tone]"));
      const stops: string[] = [];
      for (let i = 0; i <= 10; i++) {
        const y = vh - H + (H * i) / 10;
        // the visible section at y: highest z wins (sticky sections slide under their neighbours), then the later one
        let tone = "paper";
        let bestZ = -1;
        for (const s of secs) {
          const r = s.getBoundingClientRect();
          if (r.top <= y && r.bottom > y) {
            const z = parseInt(getComputedStyle(s).zIndex) || 0;
            if (z >= bestZ) {
              bestZ = z;
              tone = s.dataset.tone ?? tone;
            }
          }
        }
        const [r, g, b] = COL[tone] ?? COL.paper;
        const a = Math.min(1, Math.max(0, i / 4.3)) ** 1.6; // fully solid 16 px above the dock
        stops.push(`rgba(${r},${g},${b},${a.toFixed(3)}) ${i * 10}%`);
      }
      const bg = `linear-gradient(180deg, ${stops.join(", ")})`;
      if (bg !== lastBg) {
        lastBg = bg;
        el.style.background = bg;
      }
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  return (
    <>
    <div ref={fade} aria-hidden data-dock-fade className="pointer-events-none fixed inset-x-0 bottom-0 z-[64] h-[170px] transition-opacity duration-150" style={{ opacity: band ? 1 : 0 }} />
    <nav data-dock data-hidden={hidden || undefined} aria-label="Chapters" className="fixed bottom-[22px] left-1/2 z-[70] -translate-x-1/2">
      <div className="flex h-[58px] items-stretch whitespace-nowrap bg-white shadow-[0_0_0_1px_var(--nx-line),0_24px_50px_-24px_rgba(21,18,29,.45)]">
        <ol className="flex items-stretch">
          {chapters.map((c, k) => (
            <li key={c.id} className="nx-rule flex border-r">
              <a
                href={`#${c.id}`}
                data-dock-slot={k}
                className="flex w-[58px] flex-col items-center justify-center gap-[5px] text-[var(--nx-ink)]"
                aria-current={k === active && !between ? "true" : undefined}
              >
                <span className="h-[10px] w-[10px]" style={{ background: k < active || (k === active && !between) ? "var(--nx-uv)" : between && k === active ? "color-mix(in srgb, var(--nx-uv) 45%, transparent)" : "transparent", boxShadow: "inset 0 0 0 1.5px var(--nx-uv)" }} />
                <span className="nx-index text-[12px]" style={{ opacity: k === active && !between ? 1 : 0.5 }}>
                  0{k + 1}
                </span>
              </a>
            </li>
          ))}
        </ol>
        <div className="nx-rule flex w-[172px] flex-col justify-center border-r px-5">
          <span className="nx-label text-[12px] text-[var(--nx-muted)]">Now</span>
          <span ref={now} data-dock-now className="nx-h text-[20px] font-[800]">
            {chapters[0].label}
          </span>
        </div>
        <div className="nx-rule flex w-[188px] flex-col justify-center border-r px-5">
          <span className="nx-label text-[12px] text-[var(--nx-muted)]">Launch in</span>
          <span className="nx-num text-[20px] tracking-[-0.02em]">
            {left ? (
              <>
                <span className="nx-tab">{left[0]}</span>d <span className="nx-tab">{pad2(left[1])}</span>:<span className="nx-tab">{pad2(left[2])}</span>:<span className="nx-tab">{pad2(left[3])}</span>
              </>
            ) : (
              "—"
            )}
          </span>
        </div>
        <button type="button" data-dock-cta className="flex items-center gap-3 bg-[var(--nx-uv)] px-6 font-[family-name:var(--font-display-family)] text-[17px] font-[700] text-white">
          Pre-order
          <span data-dock-count className="grid h-[24px] min-w-[24px] place-items-center bg-white px-1 text-[13px] font-[800] text-[var(--nx-uv-ink)] transition-transform duration-300" style={{ transform: bump ? "scale(1.45)" : "scale(1)" }}>
            {count}
          </span>
        </button>
      </div>
    </nav>
    </>
  );
}
