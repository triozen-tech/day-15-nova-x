"use client";

// PR10 restyled · three full-width edition rows on hairlines; each console pops out of the top of its white card (C3).
// Round 3: the launch price strikes the old one row by row (M377). The Launch Edition (blackout body) gets a steady
// ultraviolet seam glow drawn in code from its measured seam mask (no pulse). The Pad lands in that row (F1 stop).
import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { editions, IMG } from "../content";
import { SeamGlow, Stop, useOnEnter } from "./kit";

const CON_W = 340; // console image width (aspect 2.013); every console overlaps the card top by ~60 px

export default function Editions() {
  const sec = useRef<HTMLElement>(null);
  // M377 · row by row: a line strikes the old price, it drops away, the launch price wipes in, "Was" label appears
  useOnEnter(
    sec,
    () => {
      const tl = gsap.timeline();
      sec.current!.querySelectorAll<HTMLElement>("[data-price]").forEach((p, k) => {
        const at = 0.2 + k * 0.62;
        const old = p.querySelector("[data-old]");
        const strike = p.querySelector("[data-strike]");
        const now = p.querySelector("[data-now]");
        const was = p.parentElement!.querySelector("[data-was-label]");
        tl.set(old, { opacity: 1, y: 0 }, 0)
          .set(now, { clipPath: "inset(0 100% 0 0)" }, 0)
          .set(was, { opacity: 0 }, 0)
          .fromTo(strike, { scaleX: 0 }, { scaleX: 1, duration: 0.32, ease: "power2.inOut" }, at)
          .to(old, { y: 22, opacity: 0, duration: 0.3, ease: "power2.in" }, at + 0.38)
          .to(now, { clipPath: "inset(0 0% 0 0)", duration: 0.45, ease: "power3.out" }, at + 0.5)
          .to(was, { opacity: 1, duration: 0.3 }, at + 0.6);
      });
      return () => tl.kill();
    },
    0.42,
    (s) => {
      s.querySelectorAll<HTMLElement>("[data-price]").forEach((p) => {
        gsap.set(p.querySelector("[data-old]"), { opacity: 1, y: 0 });
        gsap.set(p.querySelector("[data-now]"), { clipPath: "inset(0 100% 0 0)" });
        gsap.set(p.querySelector("[data-strike]"), { scaleX: 0 });
        gsap.set(p.parentElement!.querySelector("[data-was-label]"), { opacity: 0 });
      });
    },
  );
  // X16 · cut-and-stamp: a hard cut from the coverflow, then a 2 px positional jolt that settles at once (a press closing)
  useOnEnter(
    sec,
    () => {
      const tw = gsap.fromTo(sec.current!.querySelectorAll("[data-stamp]"), { y: -3 }, { y: 0, duration: 0.32, ease: "expo.inOut", stagger: 0.04 });
      return () => tw.kill();
    },
    0.75,
  );
  return (
    <section ref={sec} id="editions" data-tone="paper" data-travel-section className="nx-paper relative pb-[150px] pt-[160px]" data-record-time="1.4" data-record-hold="0.9" data-record-align="center" data-record-offset="60" data-record-label="Editions">
      <div data-stamp className="nx-wrap nx-grid items-end">
        <div className="col-span-7">
          <p className="nx-index text-[var(--nx-uv-ink)]">05 / Editions</p>
          <h2 className="nx-h mt-5 text-[88px]">{editions.title}</h2>
        </div>
        <p className="nx-body col-span-4 col-start-9 pb-3 text-[18px]!">{editions.note}</p>
      </div>

      <div data-stamp className="nx-wrap mt-[120px] flex flex-col gap-[112px]">
        {editions.rows.map((r, k) => (
          <div
            key={r.name}
            data-edition={k}
            className={`nx-grid relative items-center bg-white px-0 ${r.launch ? "shadow-[inset_0_0_0_2px_var(--nx-uv)]" : "shadow-[inset_0_0_0_1px_var(--nx-line)]"}`}
            style={{ height: 172 }}
          >
            {/* the console breaks out of the card's top edge */}
            <div className="relative col-span-3 h-full">
              <div className="absolute left-[24px] bottom-[64px]" style={{ width: CON_W, height: CON_W / 2.013, transform: k === 1 ? "scaleX(-1)" : undefined }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${IMG}/${r.img}.webp`} alt={r.name} className="absolute inset-0 h-full w-full" draggable={false} />
                <span aria-hidden className="nx-console-glint absolute inset-0" style={{ WebkitMaskImage: `url(${IMG}/${r.img}.webp)`, maskImage: `url(${IMG}/${r.img}.webp)`, WebkitMaskSize: "100% 100%", maskSize: "100% 100%", animationDelay: `${k * 0.5}s` }} />
                {r.launch && <SeamGlow />}
              </div>
            </div>
            <div className="col-span-3 pl-6">
              <p className="nx-index text-[var(--nx-muted)]">0{k + 1}</p>
              <p className="nx-h mt-1 text-[38px] font-[800]">{r.name}</p>
              <p className="nx-label mt-2 text-[var(--nx-muted)]">{r.spec}</p>
            </div>
            <p className="col-span-2 text-[16px] leading-snug text-[var(--nx-muted)]">{r.has}</p>
            <div className="col-span-2 col-start-9">
              <p data-was-label className="nx-label text-[var(--nx-muted)]">
                Was <s data-was>{r.was}</s>
              </p>
              <div data-price className="mt-2">
                <p data-old className="nx-num text-[44px] tracking-[-0.03em] text-[var(--nx-muted)]">
                  {r.was}
                  <span data-strike />
                </p>
                <p data-now className="nx-num text-[44px] tracking-[-0.03em]">
                  {r.now}
                </p>
              </div>
            </div>
            <div className="col-span-2 flex justify-end pr-7">
              <button type="button" className={`nx-btn ${r.launch ? "" : "nx-btn-ink"}`}>
                Pre-order
              </button>
            </div>
            {r.launch && <span className="nx-label absolute -top-7 right-0 text-[var(--nx-uv-ink)]">Numbered · 11,111 made</span>}
            {/* the Pad lands beside the Launch Edition console */}
            {r.launch && <Stop w={150} rz={-6} rx={8} className="left-[388px] top-[-86px] z-[2]" />}
          </div>
        ))}
      </div>
    </section>
  );
}
