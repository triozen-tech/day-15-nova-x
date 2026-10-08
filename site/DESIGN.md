# Nova X · DESIGN.md

**Mode: FULL (Max)**: recorded 1440×900 reels after every round (must PASS), record pointer, hands-free scripts, full screenshots and reports. Desktop only, 1440×900.

**Brief:** Nova X, a fictional next-gen gaming console (concept, ₹ prices). Tech minimal, purple accent. Line: *"Launch-day energy for a console that doesn't exist."* Signature: an RGB light sweeps across the console in darkness. Travelling-object day (F1). Slug `nova-x`, archive `day-15-nova-x`.

**The idea in one line:** a Swiss **launch poster** come to life. It's a bright, strict grid of huge black type on cool paper, with numbers used as graphics and one ultraviolet accent. Then the lights go out for the signature, and in the dark a band of RGB light runs through the console.

Uniqueness: **8 of 8 different** from the last three sites; the hero and signature repeat no earlier site's (see the sites log, "Uniqueness checks").

---

## 1. Choices

| Menu | Pick | Why (this site) |
|---|---|---|
| Look | **L15 Swiss poster, "launch-day edition"**: strict 12-col grid, flush-left giant grotesk, numbers as graphics (11·11·26, 120, 8K, 2 TB), hairline rules, one accent. Two planned dark chapters (signature, games) | A launch is a poster event. Starting from a bright poster makes the "lights out" signature land harder, and it keeps us away from the usual neon-on-black gaming look |
| Palette | **Ultraviolet paper**: paper `#F0EFF4` · surface `#FFFFFF` · ink `#15121D` · muted `#5E5A69` (5.9:1 on paper) · accent ultraviolet `#6A2BF2` (fills, big type, the console's seam light; white on it 6.3:1) · small violet links `#5A1FDB` · blackout `#09080D` (signature) · night ink `#121019` (games) · RGB **only as light** in the signature | Category-reflex check: purple-on-black is the default gaming palette. Here the identity is ink on cool paper, and violet appears as flat poster fills plus the seam light, never as a neon glow |
| Type | **T21 Schibsted Grotesk** (Black 900, caps for NOVA X, tracking −0.04em, tabular numbers) + **Hanken Grotesk** (body, labels +0.08em caps) | A Swiss grotesk with real black weights for poster numerals. Never used on any earlier site |
| Nav | **N7 bottom dock as NV03**: a small NOVA X mark top-left (no top bar), plus a floating bottom dock: 6 chapter slots · current-chapter label · live countdown chip (T–33d 04:12:09) · magnetic **Pre-order** pill with a count | Launch countdown always in view. The pre-order pill is where the traveller's F8 copy lands |
| Hero | **HR13 film settles into the title** (H9 reversed): the hero opens on a full-bleed locked film of the console. As you scroll, the picture outside the letters fades to paper and the film is left living inside a giant NOVA X; the controller **steps out of the film** and becomes the traveller | The poster's title literally holds the product film. It shrinks into the type, so it is not a portal, and no earlier hero put a film inside its title |
| Section shape | **S12 pixel/grid edge**: sections meet on a row of squares that breaks up as it passes (on the 12-col grid module) | The grid is the brand: loader cells, pixel edges and Swiss columns all come from one module |
| Cards | **C3 pop-out**: the console/controller cut-outs break out of the top of white edition cards; game covers are flat box-art cards | It shows the product as the hero of each price row, and it differs from every recent card |
| Signature | **"Light runs through it"**: in total darkness a band of RGB light (red → green → blue → ultraviolet) travels along the console's halo seam and across its glass top, scrubbed by scroll. The black stage around it **glows in the band's colour** (ambilight), and the headline catches the same band | The brief's moment. It is drawn in code over two pixel-aligned stills, so the sweep is exact, scroll-true and never morphs |
| Loader | **I6 pixel transition**: ultraviolet cells cover the paper in a random wave with a corner launch counter T–10 → T–0; the page swaps, and the cells clear from the centre onto the already-playing hero film | Same grid module as S12. A launch count-in, not a percentage bar |
| Traveller | **F1 waypoint travel (PNG cut-outs) + F8 land in UI**: the **controller** (path in §4) | See §4 for why the controller travels and not the console |

**Motion feel:** crisp and precise, like a poster being printed. Arrivals use `cubic-bezier(0.22,1,0.36,1)` (0.5–0.9 s), wipes/edges use `cubic-bezier(0.77,0,0.175,1)`, scrubs are linear, and nothing bounces. Only one thing moves big at a time.

**Page-wide life (lessons 55, 71, 98):** on paper sections, a very faint, wide white-violet light band glides diagonally behind the content on a linear ~3.4 s loop (screen blend, ≈ 0.18 alpha peak), from the first paint. The S12 edge squares twinkle a little. On the dark chapters, the seam light breathes.

---

## 2. The product (canon: every prompt uses this wording)

**NOVA X console (original design).** A low horizontal slab lying flat, 312 × 214 × 58 mm, built from two stacked layers:
- **Body:** bead-blasted aluminium in deep graphite with a faint violet cast, softly rounded vertical corners, crisp straight top edges. It sits on a thin recessed plinth, so it seems to hover 4 mm above the floor.
- **Top plate:** smoked dark glass, 8 mm thick, floating about 5 mm above the body. Between them, a thin continuous **light seam runs all the way round the perimeter** (the "halo seam"), glowing soft ultraviolet when on.
- **Top glass:** one small rectangular field of fine micro-perforations (a grid of tiny round holes) near the rear edge.
- **Front face:** a tiny round power key with a pinhole light (left) and two small flush USB-C ports (right).
- **Not on it:** no disc slot, no vents on the sides, no logos, no text.

**NOVA PAD controller (original design).** A wide, flat rounded-rectangle body with two short, softly tapered grips, like a smooth river stone stretched sideways. Matte graphite with the same faint violet cast.
- **Top face:** two thumbsticks placed symmetrically in the lower half (mirrored, same height); a flush circular **touch dial** ring on the upper left (instead of a cross D-pad); four flat round face buttons in a **gentle horizontal arc** on the upper right, each marked only with 1, 2, 3 or 4 tiny raised dots; a tiny round pinhole light at top centre.
- **Top edge:** a slim smoked-glass strip carrying the same thin violet light seam.
- **Back edge:** two flat triggers.
- **Not on it:** no letters, no shape symbols, no colours on the buttons, no touchpad, no logos, no text.

**Originality clause (pasted into every product prompt):** *Original industrial design. It must NOT resemble PlayStation, Xbox or Nintendo hardware: no curved white wing panels, no vertical tower, no glowing green vent, no shape or letter symbols on buttons (no triangle, circle, cross, square, no A/B/X/Y), no cross-shaped D-pad, no real logos, no text anywhere.*

---

## 3. Section plan (12 incl. loader + nav; 9 content sections + footer)

No layout code is used twice, and none comes from the last 3 sites' Layouts column. Every layout is copied into `site/components/` under a Nova name and restyled.

| # | Section (component) | Layout | Starts from | Restyled how | Content |
|---|---|---|---|---|---|
| 0 | Loader (`LaunchGrid`) | — | `components/fx/more.tsx` PixelLoader | cells on our 12-col module, ultraviolet on paper, a corner counter T–10 → T–0 in Schibsted Black, clears from the centre onto the hero film | NOVA X · T–10 … T–0 |
| 1 | Nav (`LaunchDock`) | NV03 | `components/sections` NV03 | white dock with hairline border, square chapter slots (no icons): Hero · Design · Light · Pad · Games · Editions; label slot + countdown chip + magnetic ultraviolet Pre-order pill with count | "Now: Light" · T–33d 04:12:09 · Pre-order ₹2,000 |
| 2 | Hero (`TitleFilm`) | HR13 | `components/sections` HR13 | NOVA X set in Schibsted Black across the full 12 columns (≈ 300 px cap height), a small line top-left, a numbered info bar on hairlines along the bottom (Swiss), the film masks into the letters | small line: "Launch-day energy for a console that doesn't exist." · bar: 11·11·26 / 8K · 120 fps / 2 TB / from ₹49,990 / [Pre-order] |
| 3 | Design (`Elevation`) | FT22 | `components/sections` FT22 | the 1:3 panorama is the console's exact front elevation on paper, drawn over like a technical sheet: dimension lines + mm numbers; narrow caption column left; facts row as a 4-cell hairline table | "Built to disappear." · 312 × 214 × 58 mm · 3.1 kg · 28 dB at full load · stands flat or tall |
| 4 | Signature (`LightRuns`) | VD12 | `components/sections` VD12 | the "video" is a full-bleed black stage drawn in OGL over two stills (D1 dark, D2 lit); headline above, then a 4-tile row of light modes underneath (tiles are tinted crops of D2) | "Light runs through it." · modes: Nova (ultraviolet idle) · Pulse (follows game audio) · Spectrum (full RGB sweep) · Off |
| 5 | Controller (`PadLoupe`) | PS13 | `components/sections` PS13 | the controller top-view still (CA) on white, big; a 2.4× round loupe parks on each detail; numbered detail list right (Swiss numerals), price + Add | "Nova Pad." · 01 Touch dial: 360° input, no D-pad · 02 Adaptive triggers: 0.1 mm steps · 03 Haptic core: 12 zones · 40 h battery · ₹6,490 [Add] |
| 6 | Specs (`Numbers`) | ST14 | `components/sections` ST14 | split headline left; right a 3×2 hairline metric grid with giant Schibsted numerals, one cell left empty on purpose (the controller parks there) | "Fast. Then faster." · 120 fps · 8K · 2 TB · 0.9 s sleep → game · 16 GB GDDR7 |
| 7 | Games (`DayOne`) | GL25 | `components/sections` GL25 | on night ink `#121019`; 6 box-art covers in coverflow, centre card plays the V2 trailer; title · genre · ₹ under the centre card, swapped whole | "Day-one library." · Halcyon Run ₹3,999 · Tidewalker ₹2,999 · Ironbloom ₹4,499 · Last Orbit ₹3,499 · Ember Hollow ₹2,499 · Paper Kingdoms ₹1,999 |
| 8 | Editions (`Editions`) | PR10 | `components/sections` PR10 | three full-width rows on hairlines; each row's console cut-out pops out of its white card (C3); launch price strikes the old one; the Launch row carries the ultraviolet console | Nova X · 1 TB · ~~₹54,990~~ **₹49,990** · Nova X Pro · 2 TB, 8K/120 · ~~₹64,990~~ **₹59,990** · Launch Edition · Ultraviolet glass, 2 TB, 2 Nova Pads, 3 games, numbered of 11,111 · ~~₹76,990~~ **₹69,990** |
| 9 | Reviews (`Players`) | SP08 | `components/sections` SP08 | big "4.9" + count on the left third, 3 review columns (not 4) on white cards, square corners, hairline, columns counter-scroll | "Hands-on, first." · 4.9 from 2,314 preview players · short quotes, fictional first names + city |
| 10 | Pre-order (`Countdown`) | CT04 | `components/sections` CT04 | full ultraviolet band; giant white countdown wheels (Days · Hrs · Min · Sec); Launch Edition cut-out right with its seam glow; reserve button | "Be there at launch." · 11·11·26, 19:00 IST · Reserve for ₹2,000 · free cancellation |
| 11 | Footer (`Ticket`) | FO13 | `components/sections` FO13 | hairline grid on night ink; index column, launch ticket card "№ 0001 · NOVA X LAUNCH · 11·11·26" where the controller rests; legal row | "Concept website by Triozen Tech. Nova X is a fictional console; all names and prices are samples." |

Patterns imported unchanged: at most `components/fx/travel` (driver + ObjectPNG) and `PixelLoader`. Everything else is copied and restyled.

---

## 4. Travelling object (F1 + F8): the controller

**Why the controller, not the console:** the console is already the subject of the hero film, the elevation and the signature, so a travelling console would put two consoles on screen and fight the films (lesson 62). The controller is light, reads instantly as "play", turns well between angles (top, side, back), and gives a natural F8 moment (add a second Pad to the pre-order).

**Cut-outs** (all in `public/images/nova-x/angles/`, made with `npm run cutout`):
- **CH**: cut from the hero still A1 itself, so it matches the film pixel for pixel
- **CA**: top view
- **CB**: three-quarter
- **CC**: side profile
- **CD**: back / player view
- **CE**: floating three-quarter tilt

The driver crossfades between neighbouring angles by `turn`. Calm easing, idle float (bob + sway) at all times, a soft ultraviolet-tinted shadow under it, never over text, never paused in record mode.

| Section | Where it is | Angle · scale | How it gets there / hides |
|---|---|---|---|
| 2 Hero | lying on the studio floor in the film (front-left of the console) | CH, 1.0 (film size) | at 5 % of the hero pin, CH appears exactly over the film's controller and the film's copy goes into the letters (0.4 s dissolve, lesson 62). As the paper takes over, it **lifts off the floor**, rolls to CE and floats in the free space under the title, lower right |
| 3 Design | lying flat on the elevation's floor line, right of the console, as a scale reference with its own **158 mm** dimension line | CA rotated to lie flat (seen edge-on → CC), 0.55 | glides down-left on a calm arc while the panorama arrives |
| 4 Signature | **hidden**: the light belongs to the console | — | as the X8 lights-out wave reaches it, it dims and sinks behind the pixel edge (never seen over the black stage) |
| 5 Controller | centre of the loupe image, big | CA, 1.6 | after the power-on flash it drops in from above, turning to CA, lands on the exact spot of the still and dissolves into it in ~0.4 s, so the loupe inspects a sharp image |
| 6 Specs | in the metric grid's empty cell | CC side profile, tilted −8°, 0.7 | lifts out of the loupe still (still dissolves back to the cut-out) and arcs into the empty cell while the numbers count |
| 7 Games | bottom centre, cropped by the screen edge, **player view** facing the playing trailer | CD, 1.3 | slides up from below as the coverflow pins, like someone picking up the pad to play; stays under the cover captions (no overlap: the captions sit above it) |
| 8 Editions | on the Launch Edition row, beside the ultraviolet console | CB, 0.6 | leaves the coverflow downward and lands in the Launch row's card as it arrives; the row's own controller image appears only as it lands (lesson 99) |
| 9 Reviews | **hidden** in the left third under the 4.9 score (fades out) | — | fades while the review columns take over |
| 10 Pre-order | right of the countdown, beside the Launch console | CE, 0.8 | **F8:** on the hold, a copy arcs (Flip.fit, up-arc) into the dock's Pre-order pill, and the pill reads "1 reserved" with a count bump. In record mode it plays once by itself |
| 11 Footer | resting on the launch ticket card | CB, 0.55, idle float | glides down as the footer is revealed and settles on the ticket |

---

## 5. Signature: "Light runs through it" (how it is built)

- **Stage:** after the X8 lights-out, a 300vh pin on black `#09080D`, with the console centred lower-middle and the headline above.
- **Light:** an OGL shader over two pixel-aligned stills (D1 dark, seam off · D2 the same frame with the seam, top edges and perforation field lit pure white).
  - `colour = D1 + max(D2 − D1, 0) × band(path, p) × hue(p) × gain`.
  - The band is a soft gaussian that travels **along the seam path** (left end → front → right end) and across the glass top.
  - Its hue runs red → green → blue → ultraviolet over the pin.
  - Because the light is added and never subtracted, the console never gets darker (lesson 72).
- **Ambilight (main move):** a quarter-size blurred glow layer (lesson 59) under the stage takes the band's current hue and position. The black floor and the page edges light up red, then green, then blue as the band passes, and finally ultraviolet.
- **Headline:** "Light runs through it." A background-clip RGB band crosses the words in sync with the band's x position, and behind it the letters settle to white.
- **Record:** the scrub uses the whole pin linearly and finishes exactly at the end (lesson 9). The seam micro-flickers and the glow breathes, so the stage is never frozen. The handover to the light-mode tiles happens in place (lesson 61).
- **`?static=1`:** the D2 frame tinted ultraviolet, the headline white, the tiles visible.
- **Why code, not Veo:** Veo can't make precise light changes between near-identical frames (lesson 91), and the band must match the scroll and the headline exactly.

---

## 6. Motion map

| # | Section | Layout | Motion | How it plays here | Record mode |
|---|---|---|---|---|---|
| 0 | Loader | — | **I6** pixel transition | ultraviolet cells fill the paper in a random wave, corner counter T–10 → T–0 (CSS-animated from the first paint, lesson 11); the hero film frames preload behind it; cells clear from the centre while the film is already playing (lesson 4) | fixed 1.8 s, `data-loader` |
| 1 | Nav | NV03 | **M323** scramble on section change | the dock rises out of the bottom edge after the hero; its "Now:" label scrambles to each chapter's name (≤ 0.3 s, lesson 63) and the active slot fills; the countdown chip ticks every second | plays by itself on each section change |
| 2 | Hero | HR13 | **M77** (reversed) film settles into the title | the full-bleed V1 film; a 200vh pin: the film's outside fades to paper while giant NOVA X letters keep it, the letters settle from 1.5× to 1×, and CH steps out of the film. The intro runs by itself from the loader's last frame until the scroll overtakes it (lessons 64, 81) | scrub, intro on the clock |
| 3 | Design | FT22 | **M252** lines draw from the centre out | the panorama's dimension lines (312, 58, 214 and the Pad's 158 mm) grow from their midpoints to both ends with end ticks, the mm numbers count in, the elevation drifts 1.06 → 1 | on enter + slow drift |
| 4 | Signature | VD12 | **M657** ambilight glow (+ M127 rainbow sweep on the headline, same moment) | §5: the RGB band runs along the seam, the black stage glows in its colour, the headline catches the band; then the 4 light-mode tiles light up in their own colours | 300vh scrub, linear, idle flicker |
| 5 | Controller | PS13 | **M479** parked loupe tour | the 2.4× loupe parks on the touch dial, then glides (~1 s) to the triggers, then the haptic grip, with a zoom breath while parked; the list item and its line fill in step | pinned scrub (loupe moves with scroll) + breath |
| 6 | Specs | ST14 | **M347** spring number ticker | 0 → 120 fps, 0 → 8K, 0 → 2 TB, 9.9 → 0.9 s (counts down), 0 → 16 GB, each landing softly (no overshoot past the value) | on enter, starts while arriving (lesson 74) |
| 7 | Games | GL25 | **M513** coverflow carousel | a pinned coverflow steps one slot per scroll step; the centre card faces front and plays V2 (Halcyon Run); neighbours turn ~58° with floor reflections; the title, genre and ₹ swap whole (lesson 100) | pinned scrub, 3 steps |
| 8 | Editions | PR10 | **M377** strikethrough replace | row by row: a line strikes the old price, the old price drops away, the launch price wipes in, and the "Was / Launch" labels swap; the console pops up out of each card | on enter, sequence lands inside the hold |
| 9 | Reviews | SP08 | **M298** alternating vertical marquee columns | 3 review columns run endlessly, neighbours in opposite directions, faster with scroll speed | always moving |
| 10 | Pre-order | CT04 | **M348** number wheel | days / hours / min / sec digits sit on 3D wheels that spin in and land on the real countdown, then keep ticking the seconds wheel; F8 into the dock | on enter + live ticking |
| 11 | Footer | FO13 | **M614** framing lines grow in | the hairline grid draws in from top / bottom / left / right with a stagger, then the ticket card's perforation and "№ 0001" stamp in; plays on the clock once on screen (lesson 77) | on the clock |
| T | Traveller | — | **F1 + F8** | §4 path | scroll + idle float |

Every code above is used once on this site and on no earlier site. F1/F8 are carrier codes.

**Transitions:**
- 0 → 2 **I6**: cells clear from the centre onto the hero.
- 2 → 3 **X3**: the S12 pixel edge breaks up and flattens as it passes.
- 3 → 4 **X8** pixel dissolve, "lights out": DOM cells switch off in a wave from the edges into the black stage, with no blank frame (lesson 88).
- 4 → 5 **X89** brightness flash, "power on": the dark stage flashes to overexposed and settles into the paper page as the Pad drops in.
- 5 → 6 **X1** overlap slide.
- 6 → 7 **X2** colour wash: paper → night ink, before the covers arrive.
- 7 → 8 **X16** cut-and-stamp: a hard cut with a 1–2 px press jolt as the editions land.
- 8 → 9 **X22** feathered mask wipe.
- 9 → 10 **X25** solid panel sweep-through: an ultraviolet panel with the NOVA X wordmark sweeps in and stays as the pre-order band.
- 10 → 11 **X40**: the footer is revealed under the page.

**Details (Round 4, each also plays once by itself on camera):**
- magnetic Pre-order pill (M71 orbit in record mode)
- "Inspect" cursor label on the Pad still
- "Play trailer" cursor label on the centre cover
- button fill wipe on Reserve
- dock count bump after F8
- RGB shimmer border on the Launch Edition card only (M64)
- ultraviolet underline draw on dock links

---

## 7. Reel time budget (target 34–38 s)

Stops use `data-record-time` / `data-record-hold`. Holds are ≤ 1.2 s and alive (lesson 74). Pins are scrubbed linearly through their whole range.

| Stop | Move (s) | Hold / pin (s) | Ends at |
|---|---|---|---|
| Loader (I6) | — | 1.8 | 1.8 |
| Hero (intro playing) | 0 | hold 1.0 | 2.8 |
| Hero pin: film into title, Pad steps out | 3.0 | — | 5.8 |
| Design: elevation + lines | 1.4 | hold 1.0 | 8.2 |
| Lights out (X8) | 0.8 | — | 9.0 |
| Signature pin: the RGB band | 5.0 | — | 14.0 |
| Light-mode tiles | 1.2 | hold 0.6 | 15.8 |
| Power on (X89) + Pad lands | 1.2 | — | 17.0 |
| Loupe tour pin | 2.6 | hold 0.6 | 20.2 |
| Specs | 1.4 | hold 0.8 | 22.4 |
| Games arrive + coverflow pin (3 steps) | 1.2 + 3.0 | hold 0.4 | 27.0 |
| Editions (strike prices) | 1.4 | hold 1.2 | 29.6 |
| Reviews | 1.3 | hold 0.6 | 31.5 |
| Pre-order (wheels + F8) | 1.4 | hold 1.2 | 34.1 |
| Footer (lines + ticket) | 1.4 | hold 1.0 | **36.5 s** |

The last screen keeps the light band, the ticking seconds wheel and the traveller's float alive (lesson 35).

---

## 8. Assets

**Source rule (lesson 113):**
- **Flow** (Nano Banana stills + Veo) for every picture.
- **Code** for all light, sweeps, dimension lines, the loader, countdowns and the ambilight.
- **No Blender.** The console is box-like, but a turntable is not the signature (the signature is a light sweep), and the controller is a complex gadget.

**Master first:** **M0** is made first. Every later **product** asset attaches M0 as the reference ("keep the console and controller exactly as in the reference").

One exception: the **game key art** (G-assets) is fictional software, not our product. Attaching M0 there would make Flow paint the console into the game worlds. G2–G6 attach **G1w** as a colour-grade reference instead, so the library shares one mood.

**Flow rules for every asset:**
- Check the **ratio chip** in Flow before generating (it keeps the last one used).
- Download as **.jpg** (we cut out and convert to WebP ourselves).
- For edits, the attached **thumbnail must be visible in the prompt box** (lesson 115).
- Every still gets the ✦ check (high-pass) and is cleaned before it goes to Veo (lessons 92, 112, 116).

**Shared style words (all product stills):**

> *pale cool lilac-grey seamless studio sweep (#E9E7EF), large soft daylight softbox from the upper left, gentle soft floor shadow, crisp premium product photography, true-to-life materials, subtle cool colour grade, sharp focus, photorealistic*

### Asset status (Batches 1–3 received 8–9 Oct 2026)

All Batch 1 stills: ✦ painted out with `scripts/clean_mark.py` (originals in `raw/_orig/`); checked at 100% + high-pass, no smudge, nothing else changed (outside the marks only JPEG re-save noise, mean ≤ 0.24 levels). Veo start frames (cleaned) in `raw/veo-start/`.

| ID | Planned role | Actual file | Size | Status |
|---|---|---|---|---|
| M0 | master reference | `raw/m0-master.jpg` | 2752×1536 (16:9) | ✅ cleaned |
| A1 | hero still / V1 start = end | `raw/a1-hero.jpg` → `raw/veo-start/v1-start-a1-hero.jpg` | 2752×1536 | ✅ cleaned, Veo start frame saved |
| A2 | Design elevation | `raw/a2-elevation.jpg` | 2752×1536 | ✅ cleaned |
| D1 | signature dark | `raw/d1-dark.jpg` | 2752×1536 | ✅ cleaned |
| E1 | edition console | `raw/e1-edition.jpg` → `public/images/nova-x/editions/e1-edition.png` | 2048² | ✅ cleaned, cut-out, edges OK |
| G1w | game 1 key art / V2 start | `raw/g1w-world.jpg` → `raw/veo-start/v2-start-g1w-world.jpg` | 2752×1536 | ✅ cleaned, Veo start frame saved |
| CE float | traveller float | `raw/angles/ca-float.jpg` → `public/images/nova-x/angles/ca-float.png` | 2048² | ✅ cut-out, edges OK |
| CB three-quarter | traveller rest | `raw/angles/cb-rest.jpg` → `…/cb-rest.png` | 2048² | ✅ cut-out, edges OK · ⚠ controls mirrored (dial right, buttons left) |
| CC side | front edge (not side profile) | `raw/angles/cc-front.jpg` → `…/cc-front.png` | 2048² | ✅ cut-out, edges OK |
| — | second float | `raw/angles/cd-tilt.jpg` → `…/cd-tilt.png` | 2048² | ✅ cut-out, edges OK · near-duplicate of ca-float |
| CA top | top view + loupe still | `raw/angles/ce-top.jpg` (Batch 3, replaces v1 → `raw/_orig/v1-angles/`) → `public/images/nova-x/pad-ce-top.webp` + `pad-loupe.webp` | **1024²** | ✅ cleaned, cut-out, edges OK · ⚠ still differs from CH: face buttons in a **diamond** (CH: 2×2 square cluster), sticks **symmetric, low centre** (CH: staggered, left stick under the dial), button marks are small glyphs (CH: dots) |
| CH | hero step-out | `raw/angles/ch-hero.jpg` (crop of A1 at x 380, y 780, 1040×620) → `…/ch-hero.png` | 1040×620 | ✅ pixel-matched to A1, console corner excluded |
| CD | player / back view (Games) | `raw/angles/cd-back.jpg` → `public/images/nova-x/pad-cd-back.webp` | **1024²** | ✅ cleaned, cut-out, edges OK (the light strip runs along the outline; no fringe) · grips longer and rounder than CH |
| D2 | signature lit | `raw/d2-lit.jpg` (Batch 3, replaces the misframed one) → `public/images/nova-x/sig-lit.webp` (d1 → `sig-dark.webp` at the same 1376×768) | **1376×768** | ✅ cleaned · **lines up with D1**: ECC offset 0.05 px (0.1 px at 2752), 94 % of edges within 1 px → the planned dark → lit pair is used, option (b) not needed |
| E3 | Launch Edition ("Blackout") | `raw/e3-blackout.jpg` → `…/editions/e3-blackout.png` | **1024²** (1K download) | ✅ cleaned, cut-out, edges OK · dark body variant (not the ultraviolet glass edit); faint seam → **code glow** (below) |
| G2–G6 | game covers | `raw/g2-city.jpg` `g3-ruins.jpg` `g4-fortress.jpg` `g5-islands.jpg` `g6-station.jpg` | **896×1200** (3:4, 1K download) | ✅ ✦ removed: g3–g6 by inverting the mark's alpha blend (measured on d2's black), g2 by a clone along its light streaks (blur fill smudged textures, lesson 118). Subjects changed from the plan (city racer, sunken ruins, snow fortress, sky islands, ring station): names/genres follow the art |
| V1 | hero film | — | — | **→ code** (Veo dropped: two takes flared). Cleaned A1 still + a soft, wide, feathered, low-opacity (~0.2) white gradient that glides across the glass top left → right every ~6 s, masked by `public/images/nova-x/hero-glass-mask.png` (feathered, glass top + front edge). Seam and Pad strip stay steady (no pulse) |
| V2 | game trailer | `raw/v2-world.mp4` → `public/videos/nova-x-halcyon.mp4` / `.webm` | 1920×1080, 8 s → 1600×900, 7.5 s loop | ✅ no freezes (freezedetect n=0.002 d=0.4, min frame diff 2.55), Veo mark + bottom black line removed by the symmetric crop 1572×884 at (174, 98), 12-frame crossfade loop baked (seam step 4.71 vs normal 5.72), 3.2 MB mp4 / 1.7 MB webm |

**Editions glow (E3):** a soft, steady ultraviolet glow drawn in code along the e3 seam line (screen blend, blurred stroke + thin core, no pulse), on the editions section only.

**Signature: D2 decision (closed, Batch 3):** the new D2 lines up with D1, so the planned pair is used. Earlier note: the planned shader adds `max(D2 − D1, 0)` and needs a pixel-aligned pair. Two ways forward: (a) regenerate D2 as a true edit of D1 (attachment thumbnail visible, lesson 115) and download at **2K**; or (b) single-plate light from D2 alone: the base is D2 with its violet glow pixels dimmed/desaturated in the shader, and the moving band restores them hue-rotated (red → green → blue → ultraviolet). (b) needs no alignment; D2 at 2K is still preferred (1376 px upscaled for a full-bleed 1440 stage), and its framing leaves less black above the console, so the headline would sit lower-left over the floor.

**Controller consistency (resolved in code, Round 2):** the travelling Pad uses ONE image (ch-hero, cut from the hero still) with CSS 3D poses, so its dial, sticks and buttons never change; ce-top and cd-back are dropped from the site (kept in raw); the Pad section shows the ch-hero detail. Remaining difference: the Games still is ca-float (six face buttons in a cluster, sticks side by side), reached by a dissolve at small size, lower-left. Original note: M0/A1 = touch dial top-left, sticks offset (left-low, centre), four buttons in a 2×2 cluster. ca-float/cd-tilt = dial left, sticks low-centre, 6–7 buttons top-right. cb-rest = mirrored. ce-top = symmetric sticks, buttons in a diamond. The traveller crossfades between these, so the layouts will visibly jump. Fix before Round 2: re-edit cb-rest / ce-top / ca-float from A1's controller (attach `raw/angles/ch-hero.jpg` + M0), and add a CD back view.

### Asset table (plan)

| ID | File | Source | Ratio | Attach | Used in |
|---|---|---|---|---|---|
| M0 | `raw/m0-master.jpg` | Flow · Nano Banana | 16:9 | — | reference for every product asset |
| A1 | `raw/a1-hero.jpg` | Flow · Nano Banana | 16:9 | M0 | hero film start + end, CH cut-out, cover shot |
| V1 | `raw/v1-hero.mp4` | Flow · Veo | 16:9, 8 s | start = end = A1 (cleaned) | hero film |
| A2 | `raw/a2-elevation.jpg` | Flow · Nano Banana | 16:9 (cropped to 3:1 in code) | M0 | Design panorama |
| D1 | `raw/d1-dark.jpg` | Flow · Nano Banana | 16:9 | M0 | signature base (seam off) |
| D2 | `raw/d2-lit.jpg` | Flow · Nano Banana **edit of D1** | 16:9 | D1 (+ M0) | signature light map, light-mode tiles |
| CA–CE | `raw/angles/ca-top.jpg` … `ce-float.jpg` | Flow · Nano Banana | 1:1 (2048) | M0 | traveller angles; CA is also the loupe still |
| E1 | `raw/angles/e1-console.jpg` | Flow · Nano Banana | 1:1 | M0 | edition pop-outs (Nova X, Pro) |
| E3 | `raw/angles/e3-console-ultraviolet.jpg` | Flow · Nano Banana **edit of E1** | 1:1 | E1 (+ M0) | Launch Edition row, pre-order band |
| G1w | `raw/g1-halcyon-wide.jpg` | Flow · Nano Banana | 16:9 | — (first game image) | V2 start frame; G1 cover = a 3:4 crop of it |
| V2 | `raw/v2-halcyon.mp4` | Flow · Veo | 16:9, 8 s | start = G1w only | centre coverflow card |
| G2–G6 | `raw/g2-tidewalker.jpg` … `g6-paper-kingdoms.jpg` | Flow · Nano Banana | 3:4 | G1w (grade only) | coverflow covers |
| CH | `raw/angles/ch-hero.jpg` | **code**: crop the controller from A1 → `npm run cutout` | — | — | traveller start (pixel-matched to the film) |
| Cover | `raw/cover-shot.jpg` + `raw/cover-object.png` | code (Round 5): hero frame + CB cut-out | — | — | reel cover |

**Processing:**
- Cut-outs: `npm run cutout -- raw/angles public/images/nova-x/angles` (BiRefNet; check every edge on dark AND light, lesson 42).
- D1/D2 pair: measure and undo any sub-pixel shift (lesson 92), and crop with separate x/y scales if a still is handed over to a film (lesson 117).
- V1: bake the 12-frame crossfade loop (lessons 68, 90).
- V2: start-only, so there is no cross-dissolve to trim (lesson 114); use the first ~5 s, check the last seconds on a contact sheet, bake the crossfade loop.
- All films: every frame a keyframe, 1600×900, in `public/videos/` (lesson 102), with the Veo mark and any burned-in ✦ removed (lesson 116).

### Prompts

**M0 · master reference** · `raw/m0-master.jpg` · 16:9 · Nano Banana · no attachment
> Product design reference photo of an original next-generation home video game console and its controller, shown together. The console: a low horizontal slab lying flat, about 31 cm wide, 21 cm deep and 6 cm tall, made of two stacked layers: a lower body of bead-blasted aluminium in deep graphite with a faint violet cast, with softly rounded vertical corners and crisp straight top edges, sitting on a thin recessed plinth so it seems to hover a few millimetres above the floor; and an upper plate of 8 mm smoked dark glass that floats about 5 mm above the body, leaving a thin continuous light seam running all the way round the perimeter between glass and body, glowing a soft ultraviolet purple. On the top glass, one small rectangular field of fine micro-perforations (a neat grid of tiny round holes) near the rear edge. On the front face: a tiny round power key with a pinhole light on the left and two small flush USB-C ports on the right. No disc slot. The controller lies on the floor in front of the console, angled toward the camera: a wide, flat, rounded-rectangle body with two short softly tapered grips, like a smooth river stone stretched sideways, matte graphite with the same faint violet cast; two thumbsticks placed symmetrically in the lower half; a flush circular touch-dial ring on the upper left instead of a D-pad; four flat round face buttons in a gentle horizontal arc on the upper right, each marked only with one to four tiny raised dots; a tiny pinhole light at top centre; a slim smoked-glass strip along the top edge carrying the same thin violet light seam; two flat triggers on the back edge. Camera three-quarter front view from slightly above, 70 mm lens, both objects fully in frame with generous space around them. Pale cool lilac-grey seamless studio sweep (#E9E7EF), large soft daylight softbox from the upper left, gentle soft floor shadows, crisp premium product photography, true-to-life materials, subtle cool colour grade, sharp focus, photorealistic. Original industrial design: it must NOT resemble PlayStation, Xbox or Nintendo hardware: no curved white wing panels, no vertical tower, no glowing green vent, no shape or letter symbols on buttons (no triangle, circle, cross, square, no A/B/X/Y), no cross-shaped D-pad, no real logos, no text anywhere.

**A1 · hero still** · `raw/a1-hero.jpg` · 16:9 · attach **M0**
> Keep the console and the controller exactly as in the reference image (same shape, materials, proportions and details). Wide hero product photograph: the console lies flat at the centre of the frame, slightly right of centre, three-quarter front view from slightly above eye level, 85 mm lens; the controller lies on the floor in front of it to the left, rotated about 30° toward the camera, both fully visible and not touching. The halo seam between the glass and the body glows a soft ultraviolet purple. Keep the subject inside the middle horizontal band of the frame; plain backdrop above it and calm floor below it; nothing in the bottom-right corner. Pale cool lilac-grey seamless studio sweep (#E9E7EF), large soft daylight softbox from the upper left, gentle soft floor shadows, crisp premium product photography, true-to-life materials, subtle cool colour grade, sharp focus, photorealistic. No people, no hands, no props, no haze. Original industrial design: it must NOT resemble PlayStation, Xbox or Nintendo hardware: no curved white wing panels, no vertical tower, no glowing green vent, no shape or letter symbols on buttons (no triangle, circle, cross, square, no A/B/X/Y), no cross-shaped D-pad, no real logos, no text anywhere.

**V1 · hero film** · `raw/v1-hero.mp4` · 16:9 · 8 s · Veo · **start frame = end frame = A1 (cleaned)**
> Start exactly from the start frame and end exactly on the same frame. Locked-off camera: the camera does not move, zoom or drift at all. The console, the controller, the floor, the backdrop and every shadow stay perfectly still and unchanged for the whole shot. The thin halo seam between the glass top and the console body and the controller's thin light strip stay at ONE constant soft ultraviolet brightness for the whole shot: they never brighten, dim, pulse, flicker, flare or switch off. The only thing that moves is one soft, wide reflection that glides slowly across the smoked glass top from left to right. Clean studio air, no particles, no dust, no haze, no smoke, no flicker, no lens flares. One continuous shot, no cuts. No people, no hands, no text, no logos. Original console design exactly as in the frame, do not change its shape: no curved white wing panels, no vertical tower, no button symbols.
> *Timeline:* 0–4 s reflection crosses the left half of the glass · 4–8 s it crosses the right half and fades · seam and strip constant throughout · end = start frame. We use 0–8 s with a baked 12-frame crossfade loop. A breathing seam, if wanted, is added in code in Round 3 (Veo light changes flare or switch off).

**A2 · front elevation (Design panorama)** · `raw/a2-elevation.jpg` · 16:9 · attach **M0**
> Keep the console exactly as in the reference image. Straight-on front elevation of the console only (no controller): camera exactly level with the middle of the console's height, looking straight at the front face, long 200 mm telephoto lens so the perspective is almost flat like a technical drawing. The console sits centred and occupies about half of the frame's width, with wide empty space to the left and right and plenty of plain backdrop above. The front face shows the tiny round power key on the left and the two small flush USB-C ports on the right; the thin halo seam glows a soft ultraviolet purple along its full width; the thin plinth shadow line under it is visible. Pale cool lilac-grey seamless studio sweep (#E9E7EF), soft even daylight, very gentle floor shadow, crisp premium product photography, subtle cool colour grade, sharp focus, photorealistic. No props, no people, no hands. Original industrial design: it must NOT resemble PlayStation, Xbox or Nintendo hardware: no curved white wing panels, no vertical tower, no glowing green vent, no real logos, no text anywhere.

**D1 · signature, dark (seam off)** · `raw/d1-dark.jpg` · 16:9 · attach **M0**
> Keep the console exactly as in the reference image. The console alone (no controller) in a completely dark studio on a black glossy floor: three-quarter front view from slightly above, 85 mm lens, the console centred horizontally and placed in the lower-middle of the frame, with a large area of pure black above it for a headline. The halo seam light is switched OFF. Only a very dim, cool, low rim light traces the console's outline and the edge of the glass plate, so the shape is just readable; a faint reflection of the console on the glossy floor. Everything else is deep black (#09080D). No glow, no colour, no haze, no smoke, no particles. Photorealistic, high-end product photography, sharp. Original industrial design: it must NOT resemble PlayStation, Xbox or Nintendo hardware: no curved white wing panels, no vertical tower, no glowing green vent, no real logos, no text anywhere.

**D2 · signature, lit (pixel-aligned edit of D1)** · `raw/d2-lit.jpg` · 16:9 · attach **D1** (thumbnail visible) + **M0**
> Edit the attached image only. Keep everything pixel-identical: same camera, framing, console position, size, floor and black background. Change only the light: the continuous halo seam between the glass top and the body now glows bright, pure white light along its whole length; the crisp top edges of the smoked glass catch a thin bright white rim highlight; the micro-perforation field on the glass glows faintly white from inside; a soft pool of white light spills onto the glossy black floor directly under the seam, with a clean white reflection. Pure white light only, no colour tint. Do not move, resize or redraw the console. No text, no logos.

**CA–CE · controller angles (traveller)** · `raw/angles/<file>.jpg` · 1:1 (2048 px) · attach **M0** · one prompt per angle (only the bracket changes):
> Keep the controller exactly as in the reference image (same shape, grips, two symmetric thumbsticks, circular touch dial, four dot-marked buttons in an arc, glass light strip, materials). The controller alone, **[ANGLE]**, centred, fully in frame with wide even margin around it, plain light grey seamless background (#D6D5DB), soft even studio light, its thin top light seam glowing soft ultraviolet, very faint contact shadow only, sharp, photographic, true-to-life matte graphite with a faint violet cast. No hands, no people, no props, no text. Original design: it must NOT resemble a PlayStation, Xbox or Nintendo controller: no shape or letter symbols on buttons (no triangle, circle, cross, square, no A/B/X/Y), no cross-shaped D-pad, no touchpad, no real logos, no text anywhere.
- **CA** `ca-top.jpg`: *lying flat, seen from exactly above (top-down), the face with sticks, dial and buttons pointing straight at the camera*
- **CB** `cb-three-quarter.jpg`: *three-quarter view from the front and slightly above, rotated about 35° to the right*
- **CC** `cc-side.jpg`: *exact side profile from the right, showing the low height, the grip curve and the trigger at the back edge*
- **CD** `cd-back.jpg`: *seen from behind and above, as a player holding it would see it: the two triggers and the back edge nearest the camera, the face tilted away showing the sticks and buttons in perspective (no hands)*
- **CE** `ce-float.jpg`: *floating in mid-air, tilted about 20° and rolled slightly toward the camera, seen from slightly below the front, as if it is gently lifting off a table*

**E1 · console cut-out (editions)** · `raw/angles/e1-console.jpg` · 1:1 (2048 px) · attach **M0**
> Keep the console exactly as in the reference image. The console alone (no controller), three-quarter front view from slightly above, centred, fully in frame with wide even margin, plain light grey seamless background (#D6D5DB), soft even studio light, the halo seam glowing soft ultraviolet, very faint contact shadow only, sharp, photographic, true-to-life materials. No props, no text. Original industrial design: it must NOT resemble PlayStation, Xbox or Nintendo hardware: no curved white wing panels, no vertical tower, no glowing green vent, no real logos, no text anywhere.

**E3 · Launch Edition console (edit of E1)** · `raw/angles/e3-console-ultraviolet.jpg` · 1:1 · attach **E1** (thumbnail visible) + **M0**
> Edit the attached image only. Keep everything pixel-identical: same camera, framing, console shape, size, background and light. Change only two things: the smoked glass top plate becomes a deep ultraviolet-purple tinted glass (still dark and glossy, lightly translucent), and the halo seam glows a stronger, more saturated ultraviolet. The aluminium body stays graphite. No text, no logos, no other changes.

**G1w · Halcyon Run key art (game 1, V2 start)** · `raw/g1-halcyon-wide.jpg` · 16:9 · no product attachment
> Cinematic key art for a fictional futuristic racing video game: a sleek single-seat hover racer with an opaque dark canopy (no pilot visible) skims low over the floor of a vast desert canyon at dusk, the camera close behind and slightly above it, the canyon walls in layered rose, amber and deep violet rock, a long violet-to-peach dusk sky, a soft trail of disturbed sand behind the craft. Keep the craft in the centre-right third, calm sky space at the top. Painterly-cinematic game art, high detail, rich but soft contrast, one cohesive violet-dusk colour grade. No people, no faces, no text, no title, no logos, no UI.

**V2 · Halcyon Run trailer** · `raw/v2-halcyon.mp4` · 16:9 · 8 s · Veo · **start frame = G1w only** (no end frame, so there is no dissolve)
> Start exactly from the start frame. The camera follows close behind the hover racer as it glides smoothly forward along the canyon floor at a steady speed; the canyon walls slide past on both sides, the craft banks gently left then right along a slow curve, a soft trail of sand lifts behind it. Smooth continuous chase-camera move, no cuts, no shake, no sudden turns. The craft keeps its exact shape and dark canopy; no pilot, no people, no faces. No fog, no mist, no smoke, no explosions. No text, no logos, no UI.
> *Timeline:* 0–2 s glide forward · 2–4 s gentle bank left · 4–6 s bank right along the curve · 6–8 s straighten. We use 0–5 s with a baked crossfade loop.

**G2–G6 · game covers** · 3:4 · attach **G1w as the colour-grade reference** (say: "match only the colour grade and finish of the reference, not its subject"):
> Match only the colour grade and painterly-cinematic finish of the reference image, not its subject. Vertical box-art key art for a fictional video game: **[SCENE]**. Strong single focal point in the upper-middle, calm lower third. High detail, rich but soft contrast, one cohesive violet-dusk grade. No people's faces, no text, no title, no logos, no UI.
- **G2** `g2-tidewalker.jpg`: *a lone lighthouse on a black rock in a stormy violet sea at night, giant waves, its beam cutting across the rain*
- **G3** `g3-ironbloom.jpg`: *a giant overgrown robot, seen from behind, sitting in a valley of tall pink and white wildflowers at golden hour, vines on its armour*
- **G4** `g4-last-orbit.jpg`: *a ring-shaped space station turning above a violet gas giant, a small shuttle approaching, stars, crisp sci-fi*
- **G5** `g5-ember-hollow.jpg`: *a deep fantasy cave lit by hundreds of hanging amber lanterns, a stone bridge crossing a glowing underground river*
- **G6** `g6-paper-kingdoms.jpg`: *a castle and rolling hills made entirely of folded coloured paper, papercraft clouds, a tiny paper airship, soft diorama light*

**After generating:** first send me **M0** to approve the design. Then A1, A2, D1, D2, CA–CE, E1 and E3 (all attaching M0), then G1w → V2 and G2–G6, and V1 last (from the cleaned A1).

---

## Round 1 notes (9 Oct 2026)

- Built: every section in `site/components/` (TitleFilm HR13, Elevation FT22, LightRuns VD12, PadLoupe PS13, Numbers ST14, DayOne GL25, Editions PR10, Players SP08, Countdown CT04, Ticket FO13, LaunchDock NV03 + CornerMark), content in `site/content.ts`, T21 fonts. `npm run check` + `npm run build` pass; no console errors; page width 1440 at every depth.
- Travel stops (F1 anchors) carry the Pad pose for each section; `?static=1` shows them, with motion on the Pad is drawn by the traveller (Round 2). PadLoupe's stop is quiet (the card draws its own still).
- Changes from the plan: loupe stop 02/03 = Hall-effect sticks + seam light (a flat top view shows no triggers; triggers move to the copy); Launch Edition = Blackout body (Batch 2 still) with a code seam glow; the Pad's elevation pose is the front-edge view at true scale (158 vs 312 mm), the photo is shown smaller and feathered into its studio colour so the Pad fits beside the console; Games' Pad sits lower-left (the dock owns the bottom centre); the engine loader stays on until the I6 loader is built in Round 2.
- Web assets: WebP in `public/images/nova-x/` (≈ 0.9 MB total), source cut-out PNGs moved to `raw/cutouts/`, favicon added.

## Round 2 notes (9 Oct 2026)

- Built: I6 pixel loader (`LaunchLoader`, own lifting event), hero canvas (film + masked glass shine + film settling into NOVA X, self-running intro), signature OGL shader (`LightRuns`: spectral band over the dark/lit pair, ambilight pool, headline band, ultraviolet end), pinned loupe tour (M479), pinned coverflow (M513), the travelling Pad (`Traveller`: live-measured stops, CSS 3D poses, dissolves, hides, F8 copy into the dock).
- Pulled forward from Round 3 so every record hold moves: M252 dimension lines, M347 counters, M377 strike prices, M298 review columns, M348 wheels, M614 footer lines; ambient glints on the loader, light tiles, loupe panel, elevation photo, centre cover, consoles, ticket.
- Hero handover: the Pad stays pixel-locked on its film spot until the film outside the letters has faded (scroll 0 → 0.6 of the pin), then lifts; meanwhile the film slides ~120 px down inside the letters so only the console's glass + seam fill the title (no second Pad; a painted-out "no Pad" plate was tried and dropped: the fill read as a blob).
- Reel `day-15-nova-x-r2`: 1440×900, 38.4 s (timeline 35.2 s), ≈ 56 fps, freezedetect + frame-diff: PASS. Short cut: `recordings/day-15-nova-x-r2-short.mp4` (first 15 s).
- Fixed on the way: `overflow-hidden` on the games section broke `position: sticky` (now `overflow-clip`); the ambilight's vertical rainbow curtains became one soft pool; the Games Pad moved lower-left (never under the dock).

## Round 3 notes (9 Oct 2026)

- Fix list done: (1) the corner mark hides instantly whenever any text line comes within 24 px (checked every frame; a record-mode test found 0 frames with the mark over text) and keeps its light/dark swap; (2) base model 1 TB / 4K, "up to 8K", "up to 2 TB" everywhere; (3) section labels follow the dock (01 Design … 06 Pre-order), Performance and Players unnumbered; (4) NOVA X letters: the film inside is graded (multiply lilac-grey) and ringed by a fine ink outline outside the letters (no inner contour lines); (5) the Pad sits centred in the last Performance cell; (6) light-mode dots use the picture's glow colour through the same filter + animation; (7) the Launch Edition seam glow is a wide steady halo + bright core, Nova X Pro is mirrored, all three consoles overlap their card top by the same ~60 px; (8) Games uses the same Pad (ca-float removed); (9) holds tightened → reel 36.8 s.
- Transitions as built: 2→3 X3 (pixel edges build as they pass, on every S12 edge) · 3→4 X8 (lights-out pixel band) · 4→5 X89 (power-on flash) · 5→6 X1 (Performance slides over the pinned, dimming Pad section; bottom-aligned sticky) · 6→7 X3 (pixel edge; X2 colour wash dropped: it would have dimmed the specs text) · 7→8 X16 (stamp jolt) · 8→9 X22 (feathered mask wipe) · 9→10 X25 (white cover slides off, NOVA X on its edge) · 10→11 X40 (footer revealed under the page).
- Dock: M323 "Now" label scrambles to each chapter (0.3 s).
- Reel `day-15-nova-x-r3`: 1440×900, 36.8 s (timeline 33.7 s), ≈ 58 fps, PASS.

## Round 4 notes (9 Oct 2026)

- Dock: "Players" while the reviews are on screen and "Performance" over the specs (no chapter box current), then the next chapter; label cell 172 px.
- The dock sits on a fade of the page colour (170 px, sampled per row from the visible section, highest z wins): text dissolves before it reaches the dock; the band arrives before the dock slides in.
- Reviews score: 150 px, stars + count stacked under it; block right edge x 268 vs dock left x 280 (never under the dock).
- Countdown wheels roll UP from 00 to the live values (never past them; days/hrs/min never show a higher number, even at the wheel edge), then follow live time.
- The travelling Pad dips out (≈ 3 frames, 48 px look-ahead) whenever visible, uncovered text would meet its core; it sits above the fade band (z 66).
- Entrance motions set their start state at load (design lines, specs counters, edition prices, footer lines + ticket, countdown 00), so nothing is seen finished and then reset (that caused a one-frame ticket jump at 34.6 s).
- Audit of every frame of ?record=1 (1440×900): 0 frames with text touching the logo, the Pad or the dock; cut-out edges clean on paper, violet and night (no halo, no ✦); isolated jumps only where intended (power-on flash 16.0 s, stamp 27.4 s).
- Performance: 60.0 fps average in every section (light sweep 470 frames, coverflow 260 frames), 0 frames over 25 ms.
- Reel `day-15-nova-x-r4`: 1440×900, 36.8 s, PASS.
