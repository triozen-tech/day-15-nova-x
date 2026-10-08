"use client";

// VD12 restyled · the signature "Light runs through it" (M657 ambilight + M127 headline sweep). A 300vh pin on black.
// OGL shader over the pixel-aligned pair (sig-dark = seam off, sig-lit = seam lit; ECC offset 0.05 px):
//   light = max(lit − dark, 0) is added back inside a moving spectral band (red leading, blue trailing) → the RGB band
//   runs along the seam and across the glass; the black stage around it glows in the band's colour (ambilight);
//   at the end the whole seam settles ultraviolet. Light is only ADDED (lesson 72). The scrub uses the whole pin
//   linearly (lesson 9) + a small time flicker, so the stage is never frozen. The headline catches the same band.
// ?static=1: the lit still (final state); the canvas is not created.
import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { createShader, loadImage, type GLHandle } from "@/lib/gl";
import { IMG, light } from "../content";
import { PixelEdge, Stop } from "./kit";

const DARK = `${IMG}/sig-dark.webp`;
const LIT = `${IMG}/sig-lit.webp`;

const TILE_FILTER: Record<string, string> = {
  Nova: "none",
  Pulse: "hue-rotate(58deg) saturate(1.35)",
  Spectrum: "hue-rotate(-95deg) saturate(1.5)",
  Off: "none",
};

const FRAG = /* glsl */ `
vec3 hsv(vec3 c){ vec3 p = abs(fract(c.xxx + vec3(1.0, 2.0/3.0, 1.0/3.0)) * 6.0 - 3.0); return c.z * mix(vec3(1.0), clamp(p - 1.0, 0.0, 1.0), c.y); }
void main(){
  vec2 uv = cover(vUv, uTexRes0);
  vec3 dark = texture2D(uTex0, uv).rgb;
  vec3 lit  = texture2D(uTex1, uv).rgb;
  vec3 lightMap = max(lit - dark, 0.0);
  float p = uProgress;
  // the band travels left → right across the stage (slight diagonal, like the seam's perspective)
  float bx = mix(-0.22, 1.18, p);
  float x = vUv.x + (vUv.y - 0.5) * 0.16;
  float d = x - bx;
  float core = exp(-d * d / (2.0 * 0.06 * 0.06));
  float tail = exp(-d * d / (2.0 * 0.16 * 0.16));
  // spectrum across the band: red leading, green middle, blue trailing; drifts toward ultraviolet over the pin
  vec3 spec = hsv(vec3(fract(0.0 - d * 2.6 + p * 0.12), 0.82, 1.0));
  vec3 violet = vec3(0.55, 0.32, 1.0);
  float fill = smoothstep(0.80, 1.0, p);               // the whole seam settles ultraviolet at the end
  float idle = 0.10 * (1.0 - fill);                     // a faint ultraviolet before the band arrives
  float flick = 1.0 + 0.05 * sin(uTime * 11.0) + 0.035 * sin(uTime * 4.7 + 1.3);
  vec3 add = lightMap * (spec * (core * 1.9 + tail * 0.45) + violet * (fill * 1.15 + idle)) * flick;
  // ambilight: the black stage lights up around the band (only where the stage is dark)
  float stageDark = 1.0 - clamp(dot(dark, vec3(0.333)) * 3.0, 0.0, 1.0);
  vec3 bandCol = hsv(vec3(fract(p * 0.12), 0.75, 1.0));   // the band's centre colour (one hue, no curtains)
  vec2 q = vec2((vUv.x - bx) * 1.15, (vUv.y - 0.36) * 2.1);
  float pool = exp(-dot(q, q) * 2.2);                     // one soft floor pool that follows the band
  float halo = exp(-pow((vUv.y - 0.36) * 2.4, 2.0)) * exp(-pow((vUv.x - 0.5) * 1.3, 2.0));
  vec3 ambi = (bandCol * pool * 0.26 * (1.0 - fill) + violet * halo * fill * 0.16) * stageDark * flick;
  gl_FragColor = vec4(dark + add + ambi, 1.0);
}`;

export default function LightRuns() {
  const tall = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const cv = canvas.current;
    const st = stage.current;
    const wrap = tall.current;
    if (!cv || !st || !wrap) return;
    let gl: GLHandle | null = null;
    let alive = true;
    const progress = () => {
      const r = wrap.getBoundingClientRect();
      return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
    };
    // headline band, in step with the shader's band (same screen x)
    const head = () => {
      const h = title.current;
      if (!h) return;
      const p = progress();
      const bx = (-0.22 + 1.4 * p) * st.clientWidth;
      const hr = h.getBoundingClientRect();
      h.style.setProperty("--bx", `${(bx - hr.left).toFixed(1)}px`);
    };
    gsap.ticker.add(head);
    (async () => {
      const [d, l] = await Promise.all([loadImage(DARK), loadImage(LIT)]);
      if (!alive || !d || !l) return;
      cv.classList.remove("hidden");
      gl = await createShader(cv, FRAG, {
        textures: [d, l],
        dpr: 1,
        onFrame: (u) => {
          u.uProgress.value = progress();
        },
      });
    })();
    return () => {
      alive = false;
      gsap.ticker.remove(head);
      gl?.destroy();
    };
  }, []);

  return (
    <section id="light" data-tone="dark" data-travel-section className="nx-dark relative">
      <div ref={tall} className="nx-sig-tall relative h-[300vh]" data-record-time="1.6" data-record-label="Light (pin start)">
        <div ref={stage} className="sticky top-0 h-screen overflow-hidden">
          {/* fallback / static: the lit still (the canvas covers it once its first frame is drawn) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img data-sig-lit src={LIT} alt="Nova X with its seam of light switched on" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
          <canvas ref={canvas} data-sig-canvas className="absolute inset-0 hidden h-full w-full opacity-0" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-[linear-gradient(180deg,transparent,var(--nx-black))]" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[18%] bg-[linear-gradient(0deg,transparent,var(--nx-black))]" />

          <div className="nx-wrap nx-grid absolute inset-x-0 top-[96px] z-[2] items-start">
            <div className="col-span-8">
              <p className="nx-index text-[#b9a6ff]">02 / Light</p>
              <h2 ref={title} data-sig-title className="nx-sig-title nx-h mt-4 text-[88px] text-white">
                {light.title}
              </h2>
            </div>
            <p className="nx-body col-span-3 col-start-10 mt-10 text-[18px]!">{light.body}</p>
          </div>
        </div>
        <div className="absolute bottom-0 h-px w-full" data-record-time="5.0" data-record-align="bottom" data-record-label="Light (pin end)" />
      </div>

      {/* light modes */}
      <div className="nx-wrap relative z-[2] pb-[160px] pt-[24px]" data-record-time="1.2" data-record-hold="0.4" data-record-align="center" data-record-label="Light modes">
        <div className="nx-grid">
          {light.modes.map((m, k) => (
            <div key={m.name} className="col-span-3">
              <div
                className={`nx-mode nx-mode-${m.name.toLowerCase()} relative aspect-[4/3] overflow-hidden`}
                style={{
                  backgroundImage: `url(${m.name === "Off" ? DARK : LIT})`,
                  backgroundSize: "300% auto",
                  backgroundPosition: "84% 58%",
                  filter: TILE_FILTER[m.name],
                }}
              >
                <span className="nx-index absolute left-4 top-4 text-white/70">0{k + 1}</span>
              </div>
              <div className="nx-rule mt-5 flex items-baseline justify-between border-t pt-4">
                <p className="nx-h text-[28px] font-[800] text-white">{m.name}</p>
                {/* the dot = the picture's own glow colour through the same filter + animation, so they always match */}
                <span
                  className={`nx-dot nx-dot-${m.name.toLowerCase()} h-[14px] w-[14px]`}
                  style={{ background: m.name === "Off" ? m.tint : "#BAA4E2", filter: TILE_FILTER[m.name] }}
                />
              </div>
              <p className="nx-body mt-2 text-[16px]!">{m.d}</p>
            </div>
          ))}
        </div>
      </div>

      <Stop hide w={200} className="left-[620px] top-[60vh]" />
      <PixelEdge color="var(--nx-paper)" seed={5} />
    </section>
  );
}
