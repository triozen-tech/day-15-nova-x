"use client";

// ST14 restyled · split headline + a 3×2 hairline metric grid with poster numerals (M347 spring count in Round 3).
// The sixth cell is left empty on purpose: the travelling Pad parks there (F1 stop, front-edge pose).
import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { specs } from "../content";
import { PixelEdge, Stop, useOnEnter } from "./kit";

export default function Numbers() {
  const sec = useRef<HTMLElement>(null);
  // M347 · numbers count to their value and land softly (no overshoot past it); 0.9 s counts DOWN from 9.9
  useOnEnter(
    sec,
    () => {
      const tl = gsap.timeline();
      sec.current!.querySelectorAll<HTMLElement>("[data-nx-count]").forEach((el, k) => {
        const to = Number(el.dataset.nxCount);
        const dec = Number(el.dataset.dec ?? 0);
        const o = { v: dec ? 9.9 : 0 };
        tl.fromTo(el.parentElement, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, k * 0.12);
        tl.to(o, { v: to, duration: 2.2, ease: "expo.out", onUpdate: () => (el.textContent = o.v.toFixed(dec)) }, k * 0.12);
      });
      return () => tl.kill();
    },
    0.6,
    (s) => {
      s.querySelectorAll<HTMLElement>("[data-nx-count]").forEach((el) => {
        const dec = Number(el.dataset.dec ?? 0);
        el.textContent = (dec ? 9.9 : 0).toFixed(dec);
        gsap.set(el.parentElement, { y: 26, opacity: 0 });
      });
    },
  );
  return (
    <section ref={sec} id="specs" data-tone="paper" data-travel-section className="nx-paper relative z-[2] pb-[168px] pt-[120px] shadow-[0_-40px_70px_-40px_rgba(21,18,29,.35)]" data-record-time="1.4" data-record-hold="0.6" data-record-align="center" data-record-label="Specs">
      <div className="nx-wrap nx-grid items-start">
        <div className="col-span-4 pt-3">
          <p className="nx-index text-[var(--nx-uv-ink)]">Performance</p>
          <h2 className="nx-h mt-5 text-[80px]">{specs.title}</h2>
          <p className="nx-body mt-6 text-[18px]!">{specs.body}</p>
        </div>

        <div className="nx-rule col-span-7 col-start-6 grid grid-cols-3 border-l border-t">
          {specs.cells.map((c) => (
            <div key={c.k} className="nx-rule border-b border-r px-7 pb-7 pt-6" style={{ minHeight: 236 }}>
              <p className="nx-label text-[var(--nx-muted)]">{c.k}</p>
              <p className="nx-num mt-8 flex items-baseline text-[96px]">
                <span data-nx-count={c.v} data-dec={c.dec ?? 0}>
                  {c.dec ? c.v.toFixed(c.dec) : c.v}
                </span>
                <span className="ml-[6px] text-[36px] tracking-[-0.03em] text-[var(--nx-uv)]">{c.unit}</span>
              </p>
            </div>
          ))}
          {/* the empty cell: the Pad's parking spot */}
          <div className="nx-rule relative border-b border-r" style={{ minHeight: 236 }}>
            <Stop w={198} rx={8} className="left-[30px] top-[63px]" />
          </div>
        </div>
      </div>
      <PixelEdge color="var(--nx-night)" seed={9} />
    </section>
  );
}
