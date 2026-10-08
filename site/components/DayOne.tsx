"use client";

// GL25 restyled · "Day-one library": six box-art covers in a coverflow on night ink, pinned (M513). The scroll moves
// the centre index continuously: Halcyon Run (playing the V2 loop) → Frostkeep → Last Orbit; the caption swaps whole
// (lesson 100). The Pad waits lower-left (the dock owns the bottom centre).
// ?static=1: the coverflow rests on Halcyon Run.
import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { games, IMG } from "../content";
import { PixelEdge, Stop } from "./kit";

// slot curve for a (fractional) distance d from the centre
const piece = (a: number, pts: number[]) => {
  const i = Math.min(pts.length - 2, Math.floor(a));
  return pts[i] + (pts[i + 1] - pts[i]) * (a - i);
};
const slot = (d: number) => {
  const a = Math.min(3.999, Math.abs(d));
  const s = Math.sign(d);
  return {
    x: s * piece(a, [0, 270, 443, 581, 684]),
    rot: -s * piece(a, [0, 52, 60, 64, 66]),
    scale: piece(a, [1, 0.84, 0.7, 0.6, 0.52]),
    z: -piece(a, [0, 140, 280, 420, 520]),
    dim: piece(a, [0, 0.35, 0.55, 0.75, 0.9]),
    zi: Math.round(100 - a * 20),
  };
};
const START = games.centre; // Halcyon Run
const PATH = [0, 0.28, 0.48, 0.62, 0.84]; // hold → step → hold → step → hold (fractions of the pin)

export default function DayOne() {
  const tall = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const video = useRef<HTMLVideoElement>(null);
  const [centre, setCentre] = useState(START);

  const layout = (c: number) => {
    cards.current.forEach((el, i) => {
      if (!el) return;
      const s = slot(i - c);
      el.style.transform = `translateX(calc(-50% + ${s.x.toFixed(1)}px)) translateZ(${s.z.toFixed(1)}px) rotateY(${s.rot.toFixed(2)}deg) scale(${s.scale.toFixed(4)})`;
      el.style.zIndex = String(s.zi);
      const centre = Math.abs(i - c) < 0.5;
      if (centre) el.setAttribute("data-centre", "");
      else el.removeAttribute("data-centre");
      // the "Now playing" tag rides the centre card, fading in/out as the coverflow steps
      const tag = el.querySelector<HTMLElement>("[data-tag]");
      if (tag) tag.style.opacity = Math.max(0, 1 - Math.abs(i - c) * 2.2).toFixed(3);
      const dim = el.querySelector<HTMLElement>("[data-dim]");
      if (dim) dim.style.opacity = s.dim.toFixed(3);
    });
  };

  useEffect(() => {
    layout(START);
    if (prefersReducedMotion()) return;
    video.current?.play().catch(() => {});
    const ease = gsap.parseEase("power2.inOut");
    let last = START;
    const tick = () => {
      const w = tall.current;
      if (!w) return;
      const r = w.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
      let c = START;
      if (p >= PATH[1] && p < PATH[2]) c = START + ease((p - PATH[1]) / (PATH[2] - PATH[1]));
      else if (p >= PATH[2] && p < PATH[3]) c = START + 1;
      else if (p >= PATH[3] && p < PATH[4]) c = START + 1 + ease((p - PATH[3]) / (PATH[4] - PATH[3]));
      else if (p >= PATH[4]) c = START + 2;
      layout(c);
      const near = Math.round(c);
      if (near !== last) {
        last = near;
        setCentre(near);
      }
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  const g = games.list[centre];

  return (
    <section id="games" data-tone="night" data-travel-section className="nx-night relative overflow-clip">
      <div ref={tall} className="nx-games-tall relative h-[230vh]" data-record-time="1.2" data-record-label="Games (pin start)">
        <div className="sticky top-0 h-screen overflow-hidden pt-[64px]">
          <div className="nx-wrap text-center">
            <p className="nx-index text-[#b9a6ff]">04 / Games</p>
            <h2 className="nx-h mt-2 text-[68px] text-white">{games.title}</h2>
            <p className="nx-body mx-auto mt-2 text-[18px]!">{games.body}</p>
          </div>

          {/* the coverflow */}
          <div className="relative mx-auto mt-[26px] h-[404px] w-full" style={{ perspective: "1600px" }}>
            {games.list.map((gm, i) => (
              <div
                key={gm.id}
                ref={(el) => void (cards.current[i] = el)}
                data-cover={i}
                className="absolute left-1/2 top-0 h-[396px] w-[297px] will-change-transform"
                style={{ WebkitBoxReflect: "below 8px linear-gradient(transparent 74%, rgba(255,255,255,.15))" }}
              >
                <div className="relative h-full w-full overflow-hidden bg-black">
                  {gm.film ? (
                    <video ref={video} data-cover-film className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: "62% 50%" }} poster={`${IMG}/${gm.img}.webp`} muted loop playsInline preload="auto">
                      <source src="/videos/nova-x-halcyon.webm" type="video/webm" />
                      <source src="/videos/nova-x-halcyon.mp4" type="video/mp4" />
                    </video>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={`${IMG}/${gm.img}.webp`} alt={gm.name} className="absolute inset-0 h-full w-full object-cover" draggable={false} />
                  )}
                  <div data-dim className="absolute inset-0 bg-[var(--nx-night)]" style={{ opacity: i === START ? 0 : 0.4 }} />
                  <span data-tag className="nx-label absolute left-4 top-4 bg-[var(--nx-uv)] px-2 py-1 text-white" style={{ opacity: i === START ? 1 : 0 }}>
                    Now playing
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* centre caption, swapped whole */}
          <div key={g.id} className="nx-caption relative z-[120] mt-[18px] flex items-center justify-center gap-8 text-white">
            <p className="nx-h text-[38px] font-[800]">{g.name}</p>
            <span className="nx-label text-[#a7a2b3]">{g.genre}</span>
            <span className="nx-h text-[28px] font-[800]">{g.price}</span>
            <button type="button" className="nx-btn nx-btn-ghost h-12! text-[15px]!">
              Add
            </button>
          </div>

          {/* the Pad, lower-left, clear of the dock and the caption */}
          <Stop w={226} rz={-6} rx={10} className="bottom-[-12px] left-[44px]" />
        </div>
        <div className="absolute bottom-0 h-px w-full" data-record-time="3.0" data-record-hold="0.2" data-record-align="bottom" data-record-label="Games (pin end)" />
      </div>
      <PixelEdge color="var(--nx-paper)" seed={7} />
    </section>
  );
}
