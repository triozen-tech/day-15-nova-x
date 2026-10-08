"use client";

// FT22 restyled · narrow caption beside a 3:1 panorama: the console's front elevation drawn over like a technical
// sheet (dimension lines + mm), the Pad lying on the floor line at true scale (F1 stop) with its own 158 mm line.
// Box geometry (px, 1002 × 334 frame at 1440): photo 871 wide at x −20, y −94 → console x 165–665, y 139–241.
import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { design, IMG } from "../content";
import { PixelEdge, PixelWipe, Stop, useOnEnter } from "./kit";

const BOX = { w: 1002, h: 334 };
const CON = { x0: 165, x1: 665, y0: 139, y1: 241 };
const PAD = { x0: 698, x1: 951, y: 241 };

function Dim({ x1, y1, x2, y2, label, side = "above" }: { x1: number; y1: number; x2: number; y2: number; label: string; side?: "above" | "below" | "left" }) {
  const vertical = x1 === x2;
  const tick = 7;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return (
    <g data-dim>
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      {vertical ? (
        <>
          <line x1={x1 - tick} y1={y1} x2={x1 + tick} y2={y1} />
          <line x1={x2 - tick} y1={y2} x2={x2 + tick} y2={y2} />
        </>
      ) : (
        <>
          <line x1={x1} y1={y1 - tick} x2={x1} y2={y1 + tick} />
          <line x1={x2} y1={y2 - tick} x2={x2} y2={y2 + tick} />
        </>
      )}
      <text
        data-dim-label={label}
        x={side === "left" ? x1 - 14 : mx}
        y={side === "left" ? my + 6 : side === "above" ? y1 - 12 : y1 + 26}
        textAnchor={side === "left" ? "end" : "middle"}
      >
        {label}
      </text>
    </g>
  );
}

export default function Elevation() {
  const sec = useRef<HTMLElement>(null);
  // M252 · lines draw from the centre out (DrawSVG 50% 50% → 0% 100%), end ticks + mm numbers follow; the photo
  // settles from a slight push-in. Starts just before the record hold so the sequence fills it.
  useOnEnter(
    sec,
    () => {
      const s = sec.current!;
      const lines = s.querySelectorAll<SVGLineElement>("[data-dim] > line:first-child");
      const ticks = s.querySelectorAll<SVGLineElement>("[data-dim] > line:not(:first-child)");
      const labels = s.querySelectorAll<SVGTextElement>("[data-dim-label]");
      const tl = gsap.timeline();
      tl.fromTo(s.querySelector("[data-elevation]"), { scale: 1.1, x: 30, transformOrigin: "40% 60%" }, { scale: 1, x: 0, duration: 2.6, ease: "power2.out" }, 0)
        .fromTo(lines, { drawSVG: "50% 50%" }, { drawSVG: "0% 100%", duration: 1.0, ease: "power3.inOut", stagger: 0.3 }, 0.2)
        .fromTo(ticks, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.3, stagger: 0.08 }, 0.55)
        .fromTo(labels, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.18, ease: "power2.out" }, 0.6);
      labels.forEach((el, k) => {
        const m = (el.dataset.dimLabel ?? "").match(/^(\d+)(.*)$/);
        if (!m) return;
        const o = { v: 0 };
        tl.to(o, { v: Number(m[1]), duration: 0.9, ease: "power2.out", onUpdate: () => (el.textContent = `${Math.round(o.v)}${m[2]}`) }, 0.6 + k * 0.18);
      });
      return () => tl.kill();
    },
    0.32,
    (s) => {
      gsap.set(s.querySelector("[data-elevation]"), { scale: 1.1, x: 30, transformOrigin: "40% 60%" });
      gsap.set(s.querySelectorAll("[data-dim] > line:first-child"), { drawSVG: "50% 50%" });
      gsap.set(s.querySelectorAll("[data-dim] > line:not(:first-child)"), { opacity: 0 });
      gsap.set(s.querySelectorAll("[data-dim-label]"), { opacity: 0 });
    },
  );
  return (
    <section ref={sec} id="design" data-tone="paper" data-travel-section className="nx-paper relative pb-[230px] pt-[148px]" data-record-time="1.4" data-record-hold="1.0" data-record-align="center" data-record-offset="-40" data-record-label="Design">
      <div className="nx-wrap nx-grid items-center">
        <div className="col-span-3 pr-2">
          <p className="nx-index text-[var(--nx-uv-ink)]">01 / Design</p>
          <h2 className="nx-h mt-5 text-[64px]">{design.title}</h2>
          <p className="nx-body mt-6 text-[18px]!">{design.body}</p>
        </div>

        <div className="relative col-span-9" style={{ height: BOX.h }}>
          <div
            className="nx-panel-glint absolute inset-0 overflow-hidden"
            style={{ background: "linear-gradient(180deg, #b4b2c8 0%, #b9b8cd 52%, #c6c4d7 78%, #c9c7d9 100%)" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              data-elevation
              src={`${IMG}/elevation.webp`}
              alt="Nova X front elevation"
              className="absolute max-w-none"
              style={{
                width: 871,
                left: -20,
                top: -94,
                WebkitMaskImage: "linear-gradient(90deg, #000 82%, transparent 100%)",
                maskImage: "linear-gradient(90deg, #000 82%, transparent 100%)",
              }}
              draggable={false}
            />
          </div>

          {/* the Pad on the floor line, true scale (158 / 312 of the console): F1 stop */}
          <Stop w={Math.round((PAD.x1 - PAD.x0) * 1.06)} rx={34} className="z-[2]" style={{ left: PAD.x0 - 8, top: PAD.y - Math.round(((PAD.x1 - PAD.x0) * 1.06) / 1.793) + 14 }} />

          {/* dimension lines */}
          <svg
            viewBox={`0 0 ${BOX.w} ${BOX.h}`}
            className="nx-dims pointer-events-none absolute inset-0 z-[3] h-full w-full overflow-visible"
            fill="none"
            stroke="var(--nx-ink)"
            strokeWidth="1.25"
          >
            <style>{`.nx-dims text{fill:var(--nx-ink);stroke:none;font:700 17px var(--font-display-family);letter-spacing:-.01em}`}</style>
            <Dim x1={CON.x0} y1={CON.y0 - 34} x2={CON.x1} y2={CON.y0 - 34} label={`${design.dims.w} mm`} />
            <Dim x1={CON.x0 - 30} y1={CON.y0} x2={CON.x0 - 30} y2={CON.y1} label={`${design.dims.h}`} side="left" />
            <Dim x1={PAD.x0} y1={PAD.y + 30} x2={PAD.x1} y2={PAD.y + 30} label={`${design.dims.pad} mm`} side="below" />
            <line x1="0" y1={CON.y1} x2={BOX.w} y2={CON.y1} strokeDasharray="2 6" opacity=".45" />
          </svg>

          <p className="nx-label absolute -bottom-9 left-0 text-[var(--nx-muted)]">Front elevation · 1 : 6.2</p>
          <p className="nx-label absolute -bottom-9 right-0 text-[var(--nx-muted)]">Nova Pad, for scale</p>
        </div>
      </div>

      <div className="nx-wrap mt-[92px]">
        <div className="nx-grid nx-rule border-t">
          {design.facts.map((f, k) => (
            <div key={f.v} className={`col-span-3 pt-6 ${k ? "nx-rule border-l pl-6" : ""}`}>
              <p className="nx-h text-[36px] font-[800]">{f.v}</p>
              <p className="nx-label mt-2 text-[var(--nx-muted)]">{f.k}</p>
            </div>
          ))}
        </div>
      </div>

      {/* S12: the black of the signature arrives as a row of squares */}
      <PixelWipe color="var(--nx-black)" rows={4} className="bottom-[72px]" />
      <PixelEdge color="var(--nx-black)" seed={3} />
    </section>
  );
}
