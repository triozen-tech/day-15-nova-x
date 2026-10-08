"use client";

// SP08 restyled · big score left, three review columns in a faded band (Round 3: columns loop up / down / up,
// faster with scroll speed, M298). Square paper cards, fictional first names + city. Each column holds its list twice
// so the loop can wrap seamlessly.
import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { reviews } from "../content";
import { PixelEdge, Stop } from "./kit";

const COLS = [0, 1, 2].map((c) => reviews.list.filter((_, i) => i % 3 === c));
const OFFSET = [0, -150, -60];

export default function Players() {
  const cols = useRef<(HTMLDivElement | null)[]>([]);
  const body = useRef<HTMLDivElement>(null);
  // M298 · neighbouring columns run in opposite directions forever; scroll speed adds to it
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const pos = [0, 0, 0];
    let last = window.scrollY;
    let boost = 0;
    const tick = (_t: number, dt: number) => {
      const y = window.scrollY;
      boost += (Math.min(40, Math.abs(y - last)) - boost) * 0.1;
      last = y;
      cols.current.forEach((el, c) => {
        if (!el) return;
        const half = el.scrollHeight / 2;
        const dir = c === 1 ? 1 : -1;
        pos[c] = (pos[c] + dir * (46 + boost * 5) * (dt / 1000) + half) % half;
        el.style.transform = `translateY(${(OFFSET[c] - pos[c]).toFixed(1)}px)`;
      });
    };
    // X22 · feathered mask wipe: the content dissolves in along a soft edge (a third of the frame) as the section rises
    const wipe = () => {
      const b = body.current;
      if (!b) return;
      const r = b.getBoundingClientRect();
      const q = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight * 0.75)));
      const edge = (q * 140 - 20).toFixed(1);
      const m = q >= 1 ? "none" : `linear-gradient(180deg, #000 ${edge}%, transparent calc(${edge}% + 34%))`;
      b.style.webkitMaskImage = m;
      b.style.maskImage = m;
    };
    gsap.ticker.add(tick);
    gsap.ticker.add(wipe);
    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.remove(wipe);
    };
  }, []);
  return (
    <section id="reviews" data-tone="white" data-travel-section className="relative bg-white py-[150px] text-[var(--nx-ink)]" data-record-time="1.3" data-record-hold="0.4" data-record-align="center" data-record-label="Reviews">
      <div ref={body} className="nx-wrap nx-grid items-center">
        <div className="col-span-4">
          <p className="nx-index text-[var(--nx-uv-ink)]">Players</p>
          <h2 className="nx-h mt-5 text-[76px]">
            <span className="whitespace-nowrap">Hands-on,</span> first.
          </h2>
          {/* score block kept left of the dock's left edge (x ≈ 300) at every scroll position */}
          <div data-score className="mt-10 w-fit">
            <p className="nx-num text-[150px] text-[var(--nx-uv)]">{reviews.score}</p>
            <div className="mt-4 flex flex-col gap-3">
              <div className="flex gap-[6px]" aria-label="4.9 out of 5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <span key={i} className="h-[16px] w-[16px] bg-[var(--nx-uv)]" style={{ opacity: i === 4 ? 0.85 : 1 }} />
                ))}
              </div>
              <p className="nx-label max-w-[200px] text-[var(--nx-muted)]">{reviews.count}</p>
            </div>
          </div>
        </div>

        <div className="nx-fade-y relative col-span-7 col-start-6 grid h-[620px] grid-cols-3 gap-6 overflow-hidden">
          {COLS.map((col, c) => (
            <div key={c} ref={(el) => void (cols.current[c] = el)} data-review-col={c} className="flex flex-col gap-6" style={{ transform: `translateY(${OFFSET[c]}px)` }}>
              {[...col, ...col].map((r, i) => (
                <figure key={`${r.n}-${i}`} className="bg-[var(--nx-paper)] p-6">
                  <blockquote className="nx-h text-[21px] font-[650] leading-[1.22] tracking-[-0.02em]">“{r.q}”</blockquote>
                  <figcaption className="nx-label mt-5 text-[var(--nx-muted)]">
                    {r.n} · {r.c}
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
      <Stop hide w={200} className="left-[140px] bottom-[120px]" />
      <PixelEdge color="var(--nx-uv)" seed={13} />
    </section>
  );
}
