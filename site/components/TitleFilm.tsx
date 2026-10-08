"use client";

// HR13 restyled · "Film settles into the title" (M77 reversed). One canvas draws the hero:
//   film  = the cleaned a1 still (cover-fit) + a soft, wide, low-opacity white shine gliding across the glass top every
//           ~6 s, masked to the glass (hero-glass-mask.png). Seam + Pad strip stay steady (they are in the still).
//   title = the outside fades to paper while NOVA X keeps the film inside its letters; the letters settle 1.5× → 1×.
// Progress = max(scroll through the 200vh pin, a slow self-playing intro that starts as the loader lifts), so the hero
// moves from the loader's last frame (lessons 4, 64, 81). The Pad's first stop is its exact spot in the film.
// ?static=1: the DOM h1 shows the final state (film inside the letters); the canvas is not used.
import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { hero, IMG } from "../content";
import { HERO_PAD, Stop } from "./kit";
import { onLoaderLifting } from "./LaunchLoader";

const FILM = `${IMG}/hero.webp`;
const MASK = `${IMG}/hero-glass-mask.png`;
const IMG_W = 2400;
const IMG_H = 1340;
const FONT = "'Schibsted Grotesk Variable'";
const PAPER = "#F0EFF4";

const load = (src: string) =>
  new Promise<HTMLImageElement>((res, rej) => {
    const i = new Image();
    i.decoding = "async";
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = src;
  });

/** cover-fit box of the film in a W×H stage */
const coverBox = (W: number, H: number) => {
  const k = Math.max(W / IMG_W, H / IMG_H);
  const w = IMG_W * k;
  const h = IMG_H * k;
  return { x: (W - w) / 2, y: (H - h) / 2, w, h };
};

export default function TitleFilm() {
  const tall = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const filmStop = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  // the Pad's exact spot inside the film (same cover-fit as the canvas)
  useEffect(() => {
    const place = () => {
      const s = stage.current;
      const a = filmStop.current?.firstElementChild as HTMLElement | null;
      if (!s || !a) return;
      const b = coverBox(s.clientWidth, s.clientHeight);
      a.style.left = `${b.x + HERO_PAD.x * b.w}px`;
      a.style.top = `${b.y + HERO_PAD.y * b.h}px`;
      a.style.width = `${HERO_PAD.w * b.w}px`;
      a.style.height = `${HERO_PAD.h * b.h}px`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const cv = canvas.current;
    const st = stage.current;
    const wrap = tall.current;
    if (!cv || !st || !wrap) return;
    let alive = true;
    let intro = 0; // self-playing progress (0 → INTRO_TO)
    const INTRO_TO = 0.16;
    const offFilm = document.createElement("canvas");
    const offMask = document.createElement("canvas");
    const offShine = document.createElement("canvas");
    let film: HTMLImageElement;
    let mask: HTMLImageElement;
    let introTween: gsap.core.Tween | null = null;

    const stopLift = onLoaderLifting(() => {
      introTween = gsap.to({ v: 0 }, { v: INTRO_TO, duration: 4.2, ease: "none", onUpdate() { intro = this.targets()[0].v; } });
    });

    const draw = (time: number) => {
      if (!alive || !film) return;
      // only while the hero is on screen (the canvas costs nothing for the rest of the page)
      const box = wrap.getBoundingClientRect();
      if (box.bottom < -50 || box.top > window.innerHeight + 50) return;
      const W = st.clientWidth;
      const H = st.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const PW = Math.round(W * dpr);
      const PH = Math.round(H * dpr);
      for (const c of [cv, offFilm, offMask, offShine]) {
        if (c.width !== PW || c.height !== PH) {
          c.width = PW;
          c.height = PH;
        }
      }
      const r = wrap.getBoundingClientRect();
      const span = Math.max(1, r.height - H);
      const scroll = Math.min(1, Math.max(0, -r.top / span));
      const p = Math.max(scroll, intro);

      const b0 = coverBox(PW, PH);
      // once the outside has faded, the film slides down inside the letters: the glass + seam fill the title and
      // the film's own Pad drops below it (the travelling Pad has lifted off by then: no double, lesson 62)
      const slide = gsap.parseEase("power2.inOut")(Math.min(1, Math.max(0, (p - 0.58) / 0.3)));
      const pan = Math.sin(time * 1.5) * 26 * dpr * slide; // never still inside the title
      const b = { ...b0, x: b0.x + pan, y: b0.y + slide * H * 0.135 * dpr + Math.cos(time * 1.1) * 10 * dpr * slide };
      // 1) the film + its glass shine
      const f = offFilm.getContext("2d")!;
      f.setTransform(1, 0, 0, 1, 0, 0);
      f.globalCompositeOperation = "source-over";
      f.drawImage(film, b.x, b.y, b.w, b.h);
      const s = offShine.getContext("2d")!;
      s.setTransform(1, 0, 0, 1, 0, 0);
      s.globalCompositeOperation = "source-over";
      s.clearRect(0, 0, PW, PH);
      const cyc = (time % 6) / 6; // one pass every 6 s, left → right across the glass
      const gx = b.x + b.w * (0.12 + cyc * 0.86);
      const gw = b.w * 0.16;
      const grad = s.createLinearGradient(gx - gw, 0, gx + gw, PH * 0.25);
      grad.addColorStop(0, "rgba(255,255,255,0)");
      grad.addColorStop(0.5, "rgba(255,255,255,0.32)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      s.fillStyle = grad;
      s.fillRect(0, 0, PW, PH);
      s.globalCompositeOperation = "destination-in";
      s.drawImage(mask, b.x, b.y, b.w, b.h);
      f.globalCompositeOperation = "screen";
      f.drawImage(offShine, 0, 0);

      // 2) the mask: the outside (fading) + the letters (always)
      const outside = 1 - Math.min(1, Math.max(0, (p - 0.08) / 0.48));
      // letters read on paper: as the outside fades, the film is graded down (multiply lilac-grey) so the pale
      // backdrop inside N / X never melts into the page; full film untouched while it fills the screen
      const grade = 1 - outside;
      if (grade > 0) {
        f.globalCompositeOperation = "multiply";
        const mix = (a: number, b: number) => Math.round(a + (b - a) * grade);
        f.fillStyle = `rgb(${mix(255, 196)},${mix(255, 189)},${mix(255, 214)})`;
        f.fillRect(0, 0, PW, PH);
        f.globalCompositeOperation = "source-over";
      }
      const scale = 1 + 0.5 * (1 - Math.min(1, p / 0.75)) ** 2;
      const m = offMask.getContext("2d")!;
      m.setTransform(1, 0, 0, 1, 0, 0);
      m.clearRect(0, 0, PW, PH);
      m.fillStyle = `rgba(0,0,0,${outside})`;
      m.fillRect(0, 0, PW, PH);
      const size = W * 0.236 * dpr;
      m.font = `900 ${size}px ${FONT}`;
      (m as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${-0.045 * size}px`;
      m.textAlign = "center";
      m.textBaseline = "alphabetic";
      const cap = size * 0.705; // Schibsted cap height
      m.translate(PW / 2, PH * 0.49);
      m.scale(scale, scale);
      m.fillStyle = "#000";
      m.fillText(hero.title, size * 0.022, cap / 2);

      // 3) film × mask → screen
      f.globalCompositeOperation = "destination-in";
      f.drawImage(offMask, 0, 0);
      const c = cv.getContext("2d")!;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.fillStyle = PAPER;
      c.fillRect(0, 0, PW, PH);
      if (grade > 0) {
        // an ink ring OUTSIDE the letters (filled copies at 8 small offsets under the film letters): every stroke reads,
        // and unlike strokeText it never traces the variable font's overlapping inner contours
        c.save();
        c.font = m.font;
        (c as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${-0.045 * size}px`;
        c.textAlign = "center";
        c.textBaseline = "alphabetic";
        c.translate(PW / 2, PH * 0.49);
        c.scale(scale, scale);
        c.fillStyle = `rgba(21,18,29,${(0.42 * grade).toFixed(3)})`;
        const o = (1.5 * dpr) / scale;
        for (const [dx, dy] of [[o, 0], [-o, 0], [0, o], [0, -o], [o * 0.7, o * 0.7], [-o * 0.7, o * 0.7], [o * 0.7, -o * 0.7], [-o * 0.7, -o * 0.7]]) {
          c.fillText(hero.title, size * 0.022 + dx, cap / 2 + dy);
        }
        c.restore();
      }
      c.drawImage(offFilm, 0, 0);
    };

    (async () => {
      [film, mask] = await Promise.all([load(FILM), load(MASK)]);
      await document.fonts.load(`900 100px ${FONT}`);
      if (!alive) return;
      gsap.ticker.add(draw);
      draw(gsap.ticker.time);
      setLive(true);
    })().catch(() => {});

    return () => {
      alive = false;
      stopLift();
      introTween?.kill();
      gsap.ticker.remove(draw);
    };
  }, []);

  return (
    <section id="top" data-tone="paper" data-travel-section className="nx-paper relative">
      <div ref={tall} className="nx-hero-tall relative h-[200vh]" data-record-time="0" data-record-hold="0.6" data-record-label="Hero">
        <div ref={stage} className="sticky top-0 h-screen overflow-hidden">
          {/* static / fallback: the title holds the film (the canvas draws the moving version on top) */}
          <h1
            data-hero-title
            className="nx-title-film nx-display absolute inset-0 flex items-center justify-center pb-[2vh] text-[23.6vw] select-none"
            style={{
              backgroundImage: `linear-gradient(rgb(196,189,214), rgb(196,189,214)), url(${FILM})`,
              backgroundBlendMode: "multiply",
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter:
                "drop-shadow(1.5px 0 0 rgba(21,18,29,.42)) drop-shadow(-1.5px 0 0 rgba(21,18,29,.42)) drop-shadow(0 1.5px 0 rgba(21,18,29,.42)) drop-shadow(0 -1.5px 0 rgba(21,18,29,.42))",
              visibility: live ? "hidden" : undefined,
            }}
          >
            {hero.title}
          </h1>
          <canvas ref={canvas} data-hero-canvas className="absolute inset-0 h-full w-full" style={{ opacity: live ? 1 : 0 }} aria-hidden />

          {/* top band: brand line left, poster index right */}
          <div className="nx-wrap nx-grid absolute inset-x-0 top-[112px]">
            <p className="nx-h col-span-5 text-[34px] leading-[1.02] font-[750] text-[var(--nx-ink)]">{hero.line}</p>
            <div className="col-span-3 col-start-10 flex flex-col items-end gap-1 text-right">
              <span className="nx-label">N° 01 · Launch poster</span>
              <span className="nx-label text-[var(--nx-muted)]">Concept console · India</span>
            </div>
          </div>

          {/* the Pad: its exact spot in the film (placed by JS, same cover-fit), then its resting place */}
          <div ref={filmStop}>
            <Stop exact quiet hold="0,0.6" w={10} className="" />
          </div>
          <Stop w={262} rz={-7} rx={12} hold="0.86,1" className="left-[1086px] top-[606px]" />

          {/* Swiss info bar */}
          <div className="nx-wrap absolute inset-x-0 bottom-[44px]">
            <div className="nx-grid nx-rule items-end border-t pt-5">
              {hero.bar.map((b, k) => (
                <div key={b.k} className={k === 1 || k === 2 ? "col-span-3" : "col-span-2"}>
                  <p className="nx-label text-[var(--nx-muted)]">{b.k}</p>
                  <p className="nx-h mt-2 text-[30px] font-[800]">{b.v}</p>
                </div>
              ))}
              <div className="col-span-2 flex justify-end">
                <button type="button" className="nx-btn">
                  {hero.cta}
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* record: the end of the hero pin (film settled into the title, Pad resting) */}
        <div className="absolute bottom-0 h-px w-full" data-record-time="3.0" data-record-align="bottom" data-record-label="Hero pin end" />
      </div>
    </section>
  );
}
