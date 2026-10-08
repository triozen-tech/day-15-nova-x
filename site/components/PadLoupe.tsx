"use client";

// PS13 restyled · the Nova Pad under a 2.4× loupe. Card 774 × 516: the hero's own Pad (ch-hero, the reference design)
// on a soft panel matching the hero floor. The loupe glides stop to stop with the scroll (M479); the travelling Pad
// lands on the still and dissolves into it. Static: the loupe rests on stop 1.
import { useCallback, useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { IMG, pad } from "../content";
import { Stop } from "./kit";

const SRC = `${IMG}/pad-detail.webp`;
// the Pad inside the card (percent of the card): 720 px wide at x 27, y 62 (image 908 × 493)
const PIC = { left: "3.5%", top: "12%", width: "93%" };
const PANEL = "#E5E3EC";
const ZOOM = 2.4;
const CARD = { w: 774, h: 516 };

/** the Pad still: a soft contact shadow + the cut-out, positioned in percent so the lens copy matches exactly */
function Still({ lens = false }: { lens?: boolean }) {
  return (
    <div className="absolute inset-0">
      <div className="absolute left-[12%] top-[78%] h-[9%] w-[78%] rounded-[50%] bg-[rgba(48,36,82,.28)] blur-[18px]" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img data-loupe-still={lens ? undefined : true} src={SRC} alt={lens ? "" : "Nova Pad, detail"} className="absolute max-w-none" style={PIC} draggable={false} />
    </div>
  );
}

export default function PadLoupe() {
  const card = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  const place = useCallback((x: number, y: number, zoom = ZOOM) => {
    const c = card.current;
    const l = lens.current;
    const n = inner.current;
    if (!c || !l || !n) return;
    const W = c.clientWidth;
    const H = c.clientHeight;
    const R = l.offsetWidth / 2;
    l.style.transform = `translate3d(${x * W - R}px, ${y * H - R}px, 0)`;
    n.style.width = `${W * zoom}px`;
    n.style.height = `${H * zoom}px`;
    n.style.transform = `translate3d(${-x * W * zoom + R}px, ${-y * H * zoom + R}px, 0)`;
  }, []);

  const tall = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const sec = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  // X1 · overlap slide: this section sticks with its bottom on the screen's bottom (top = 100vh − its height) while
  // Performance (next, higher z, solid) slides up over it; the stage dims and eases back as it is covered
  useEffect(() => {
    const s = sec.current;
    if (!s || prefersReducedMotion()) return;
    const size = () => (s.style.top = `${window.innerHeight - s.offsetHeight}px`);
    size();
    window.addEventListener("resize", size);
    const dim = () => {
      const next = s.nextElementSibling as HTMLElement | null;
      const st = stage.current;
      if (!next || !st) return;
      const q = Math.min(1, Math.max(0, 1 - next.getBoundingClientRect().top / window.innerHeight));
      st.style.filter = q > 0 ? `brightness(${(1 - 0.22 * q).toFixed(3)})` : "";
      st.style.transform = q > 0 ? `scale(${(1 - 0.04 * q).toFixed(4)})` : "";
    };
    gsap.ticker.add(dim);
    return () => {
      window.removeEventListener("resize", size);
      gsap.ticker.remove(dim);
    };
  }, []);

  useEffect(() => {
    place(pad.stops[0].x, pad.stops[0].y);
    if (prefersReducedMotion()) return;
    // M479 parked loupe tour, scrubbed by the pin: rest on 1 → glide → rest on 2 → glide → rest on 3,
    // with a slow hand-held breath so the lens is never frozen while it rests
    const S = pad.stops;
    const seg = [0.2, 0.4, 0.58, 0.78]; // glide 1→2 between seg[0..1], 2→3 between seg[2..3]
    const ease = gsap.parseEase("power2.inOut");
    const tick = (time: number) => {
      const w = tall.current;
      if (!w) return;
      const r = w.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
      let x = S[0].x;
      let y = S[0].y;
      let active = 0;
      if (p >= seg[0] && p < seg[1]) {
        const k = ease((p - seg[0]) / (seg[1] - seg[0]));
        x = S[0].x + (S[1].x - S[0].x) * k;
        y = S[0].y + (S[1].y - S[0].y) * k;
        active = k < 0.5 ? 0 : 1;
      } else if (p >= seg[1] && p < seg[2]) {
        x = S[1].x;
        y = S[1].y;
        active = 1;
      } else if (p >= seg[2] && p < seg[3]) {
        const k = ease((p - seg[2]) / (seg[3] - seg[2]));
        x = S[1].x + (S[2].x - S[1].x) * k;
        y = S[1].y + (S[2].y - S[1].y) * k;
        active = k < 0.5 ? 1 : 2;
      } else if (p >= seg[3]) {
        x = S[2].x;
        y = S[2].y;
        active = 2;
      }
      x += Math.sin(time * 1.3) * 0.026 + Math.sin(time * 0.47) * 0.012;
      y += Math.cos(time * 1.05) * 0.03;
      place(x, y, ZOOM + Math.sin(time * 1.9) * 0.22); // a slow zoom breath while it rests
      items.current.forEach((li, k) => li && (li.style.opacity = k === active ? "1" : "0.42"));
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [place]);


  return (
    <section ref={sec} id="pad" data-tone="paper" data-travel-section className="nx-paper sticky z-[1]">
      <div ref={tall} className="nx-pad-tall relative h-[220vh]" data-record-time="1.2" data-record-label="Pad (pin start)">
      <div ref={stage} className="sticky top-0 flex h-screen origin-top items-center">
      <div className="nx-wrap nx-grid w-full items-center">
        <div className="relative col-span-7">
          <div ref={card} data-loupe-card className="nx-panel-glint relative overflow-hidden" style={{ height: CARD.h, background: PANEL }}>
            <Still />
            <div
              ref={lens}
              data-loupe
              className="pointer-events-none absolute left-0 top-0 z-[2] aspect-square w-[210px] overflow-hidden rounded-full bg-white shadow-[0_24px_50px_-14px_rgba(21,18,29,.45),inset_0_0_0_2px_#fff]"
            >
              <div ref={inner} className="absolute left-0 top-0" style={{ background: PANEL }}>
                <Still lens />
              </div>
              <div className="absolute inset-0 rounded-full ring-[3px] ring-[var(--nx-uv)] ring-inset" />
            </div>
            <span className="nx-label absolute bottom-4 left-5 text-[var(--nx-muted)]">× {ZOOM} · Detail</span>
            <span className="nx-label absolute bottom-4 right-5 text-[var(--nx-muted)]">{pad.battery}</span>
          </div>
          {/* the travelling Pad lands exactly on the still, then dissolves into it (quiet: the card draws the Pad) */}
          <Stop pose="hero" quiet dissolve w={Math.round(CARD.w * 0.93 * (900 / 908))} style={{ left: Math.round(CARD.w * 0.035 + 2), top: Math.round(CARD.h * 0.12 + 2) }} />
        </div>

        <div className="col-span-4 col-start-9">
          <p className="nx-index text-[var(--nx-uv-ink)]">03 / Pad</p>
          <h2 className="nx-h mt-5 text-[88px]">{pad.title}</h2>
          <p className="nx-body mt-6 text-[18px]!">{pad.body}</p>
          <ol className="nx-rule mt-8 border-t">
            {pad.stops.map((s, k) => (
              <li key={s.t} ref={(el) => void (items.current[k] = el)} data-loupe-item className="nx-rule grid grid-cols-[44px_1fr] border-b py-4" style={{ opacity: k === 0 ? 1 : 0.42 }}>
                <span className="nx-index pt-[3px] text-[var(--nx-uv-ink)]">0{k + 1}</span>
                <div>
                  <p className="nx-h text-[22px] font-[800]">{s.t}</p>
                  <p className="mt-1 text-[16px] leading-snug text-[var(--nx-muted)]">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex items-center gap-6">
            <p className="nx-h text-[34px] font-[800]">{pad.price}</p>
            <button type="button" className="nx-btn nx-btn-ink">
              {pad.cta}
            </button>
          </div>
        </div>
      </div>
      </div>
      <div className="absolute bottom-0 h-px w-full" data-record-time="2.6" data-record-hold="0.4" data-record-align="bottom" data-record-label="Pad (pin end)" />
      </div>
    </section>
  );
}
