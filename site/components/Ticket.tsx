"use client";

// FO13 restyled · hairline grid footer on night ink: index, wordmark, CTA; then the launch ticket (№ 0001) where the
// Pad comes to rest (F1 stop); legal row with the studio credit. Round 3: the hairlines grow in from the edges (M614).
import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { chapters, footer } from "../content";
import { PixelEdge, Stop } from "./kit";

export default function Ticket() {
  const t = footer.ticket;
  const sec = useRef<HTMLElement>(null);
  // M614 · the hairline grid draws in from its edges (scaleX / scaleY), then the content settles; plays on the clock
  // once on screen (lesson 77: effects at the foot of the page never depend on more scroll)
  // X40: this footer is bottom-sticky under the page, so it is always "in view" geometrically (lesson 66): start its
  // lines when the pre-order band above it has slid half off the screen, then play on the clock (lesson 77)
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let done = false;
    let kill: (() => void) | undefined;
    // the footer sits revealed-under-the-page, so its START state is set at once (never shown finished, then reset)
    const s0 = sec.current!;
    gsap.set(s0.querySelectorAll("[data-hline]"), { scaleX: 0, transformOrigin: "left center" });
    gsap.set(s0.querySelectorAll("[data-vline]"), { scaleY: 0, transformOrigin: "center top" });
    gsap.set(s0.querySelectorAll("[data-fo-item]"), { opacity: 0, y: 14 });
    gsap.set(s0.querySelector("[data-ticket]"), { clipPath: "inset(0 100% 0 0)" });
    const run = () => {
      const s = sec.current!;
      const tl = gsap.timeline();
      tl.fromTo(s.querySelectorAll("[data-hline]"), { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "power3.inOut", stagger: 0.1, transformOrigin: "left center" }, 0)
        .fromTo(s.querySelectorAll("[data-vline]"), { scaleY: 0 }, { scaleY: 1, duration: 0.7, ease: "power3.inOut", stagger: 0.1, transformOrigin: "center top" }, 0.2)
        .fromTo(s.querySelectorAll("[data-fo-item]"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: "power2.out" }, 0.4)
        .fromTo(s.querySelector("[data-ticket]"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "power3.inOut" }, 0.5);
      kill = () => tl.kill();
    };
    const check = () => {
      if (done) return;
      const above = sec.current?.previousElementSibling as HTMLElement | null;
      if (above && above.getBoundingClientRect().bottom < window.innerHeight * 0.97) {
        done = true;
        run();
      }
    };
    gsap.ticker.add(check);
    return () => {
      gsap.ticker.remove(check);
      kill?.();
    };
  }, []);
  return (
    <footer ref={sec} id="footer" data-tone="night" data-travel-section className="nx-night sticky bottom-0 z-[1] overflow-hidden pt-[36px]">
      <PixelEdge color="var(--nx-uv)" flip seed={11} />
      <div className="nx-wrap pt-[110px]">
        <div className="nx-grid relative">
          <span data-hline aria-hidden className="absolute inset-x-0 top-0 h-px bg-[var(--nx-line-dark)]" />
          <span data-vline aria-hidden className="absolute bottom-0 top-0 w-px bg-[var(--nx-line-dark)]" style={{ left: "calc((100% - 264px) / 12 * 3 + 60px)" }} />
          <span data-vline aria-hidden className="absolute bottom-0 top-0 w-px bg-[var(--nx-line-dark)]" style={{ left: "calc((100% - 264px) / 12 * 8 + 180px)" }} />
          <div data-fo-item className="col-span-3 py-8 pr-6">
            <p className="nx-label text-[#a7a2b3]">Index</p>
            <ol className="mt-5 space-y-2">
              {chapters.map((c, k) => (
                <li key={c.id} className="flex gap-4 text-[18px]">
                  <span className="nx-index pt-[3px] text-[#8f86ff]">0{k + 1}</span>
                  <a href={`#${c.id}`} className="text-white">
                    {c.label}
                  </a>
                </li>
              ))}
            </ol>
          </div>
          <div data-fo-item className="col-span-5 px-6 py-8">
            <p className="nx-label text-[#a7a2b3]">Help</p>
            <ul className="mt-5 space-y-2 text-[18px] text-white">
              {footer.help.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
          <div data-fo-item className="col-span-4 py-8 pl-6">
            <p className="nx-h text-[56px] text-white">{footer.cta}</p>
            <button type="button" className="nx-btn mt-8">
              Reserve
            </button>
          </div>
        </div>

        {/* the launch ticket */}
        <div data-ticket className="relative mt-[56px] flex h-[220px] bg-[var(--nx-paper)] text-[var(--nx-ink)]">
          <div data-ticket-scan aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden" />
          <div className="flex w-[260px] flex-col justify-between p-7">
            <p className="nx-label text-[var(--nx-muted)]">{t.admit}</p>
            <p className="nx-num text-[56px] text-[var(--nx-uv)]">{t.no}</p>
          </div>
          {/* perforation */}
          <div className="relative w-[2px]">
            <div className="absolute inset-y-4 left-0 w-[2px] bg-[repeating-linear-gradient(180deg,var(--nx-night)_0_8px,transparent_8px_16px)]" />
            <span className="absolute -left-[13px] -top-[14px] h-7 w-7 rounded-full bg-[var(--nx-night)]" />
            <span className="absolute -bottom-[14px] -left-[13px] h-7 w-7 rounded-full bg-[var(--nx-night)]" />
          </div>
          <div className="flex flex-1 items-center justify-between gap-10 px-10">
            <div>
              <p className="nx-display text-[84px] leading-[0.8]">{t.event}</p>
              <p className="nx-label mt-4 text-[var(--nx-muted)]">
                {t.date} · {t.time} · Online, everywhere
              </p>
            </div>
          </div>
          <Stop w={230} rz={-12} rx={10} className="right-[36px] top-[-84px]" />
        </div>

        <div className="flex items-center justify-between pb-[110px] pt-9 text-[13px] text-[#a7a2b3]">
          <p>{footer.legal}</p>
          <p>© 2026 Nova X (concept)</p>
        </div>
      </div>
    </footer>
  );
}
