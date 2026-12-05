# Dermotique Skin and Laser Clinic — BUILD QC

Build-first preview (REDESIGN pitch). Built 5 Dec 2026, local only — not
deployed, no repo, no contact made.

## Build

- Project: `~/workspace/income-ladder/build-first/pakistan-skin/dermotique-skin-laser-nextjs/`
- Stack: Next.js 15 + React 19 + Tailwind 3, static export.
- `npm run build`: SUCCESS (compiled, 4/4 static pages, export 2/2).
- `out/index.html`: **157,276 bytes**. `out/` total 1.2 MB.
- Design: pearl `#fbf7f4` + deep plum `#3a1f3d` + dusty rose `#b76e79`
  accent, Fraunces display + Inter body, rose "glow-line" divider motif,
  "D" monogram mark. Distinct from all dental builds.

## Content verification (all verified facts only)

- Phone/WhatsApp **0321 4089006** → wa.me/923214089006 (20 links in built
  HTML, 8× `tel:`). Verified on own Instagram bio/posts, Marham,
  findglocal, branches.pk, atapata.pk. Stray number 0325 2022031 NOT used
  (0 hits in built HTML).
- Address: 78 Shadman 1, Jail Road, Lahore. Hours: Mon–Sat 1:00–9:00 PM
  (Instagram; findglocal says 12:00–8:00 PM — Instagram hours used).
  Sunday hours not published anywhere — site says "call to confirm".
- Rating 4.8 from 100+ Google reviews (stat only).
- Doctor: Dr. Mian Junaid Yousaf — Certified Stem Cells Consultant
  (ISSCA-USA), Board Certified Aesthetic Physician.
- 12 treatments, grouped in 5 service groups. Zero Rs/PKR in built HTML
  (the one grep hit was the word "yours." in the disclaimer).
- NO reviews section: no real review texts could be verified, and the
  clinic's own site testimonials are template filler ("Martha Stewart",
  lorem ipsum) — deliberately not copied or paraphrased.
- NO email, NO Instagram/Facebook links: none verified — intentionally
  absent. No prices anywhere. Single h1.
- REDESIGN pitch: dermotiqueskinandlaserclinic.com is an unfinished
  WordPress template (placeholder testimonials, lorem ipsum,
  "Hello world!" post).

## Images (Unsplash, visually verified by reading the files)

- Hero: photo-1570172619644 — practitioner brushing a facial mask onto a
  relaxed client.
- Featured service (Facials & Skin Care): photo-1616394584738 — white
  facial mask application.
- Why-us band: photo-1540555700478 — skincare products, towel, candle,
  pink tulips.
- First visit: photo-1515377905703 — amber dropper bottle of skin oil.
- REJECTED: photo-1620916566398 (shows a real brand, Nécessaire, on the
  product), photo-1600334129128 (hot-stone back massage — off-brief for a
  skin clinic).
- All four used URLs curl-verified HTTP 200 image/jpeg.

## Playwright QC (local serve, 1440px + 390px) — 24/24

Direct passes (22): 0px horizontal overflow both widths; single h1;
hero animation ran; tel: links present; wa.me links to the clinic number
(11 anchors); disclaimer banner dismisses; FAQ opens; mobile menu opens;
booking form validates empty submit (inline error + focus); booking form
success state ("your request is ready in WhatsApp"); no JS errors
(excluding sandbox proxy noise).

Explained (2):
- Images "failed to load" in headless Chromium on both widths — the
  sandbox proxy blocks external hosts (ERR_TUNNEL_CONNECTION_FAILED).
  Known non-defect: all four Unsplash URLs return HTTP 200 image/jpeg
  via curl, and the files were visually verified. Same as prior builds.
- Reveals 34/39 (desktop) and 33/39 (mobile) on an instant jump-scroll
  — test artifact. Re-ran with a slow stepped scroll: **39/39 fired on
  both widths**.

## Screenshot critique (read, not just automated)

- Hero desktop + mobile: clean — disclaimer banner, one-line header,
  rating pill, Fraunces headline "Look like yourself, on your best day.",
  CTAs, trust ticks, doctor card. Hero image shows as an empty box in
  the sandbox only (proxy block); live it loads.
- Services desktop + mobile: cards aligned, no overflow, no clipping.
  Mobile WhatsApp float overlaps card text while scrolling — fixed
  element, expected, same as all prior builds.
- Book section (both widths): success state renders cleanly after a
  test submission.

## Web Interface Guidelines audit (fetched fresh 5 Dec 2026)

Pass. Icon-only buttons have aria-labels; form inputs labelled with
autocomplete/type/inputmode; placeholders end with "…"; errors inline
with aria-live + focus-first-error; prefers-reduced-motion honoured;
images have width/height + lazy below fold + fetchpriority high on hero;
skip link present; safe-area inset on mobile bar; theme-color set.
Minor notes (same as prior builds, not blocking): straight apostrophes
in copy rather than curly quotes; FAQ `<details>` state not in the URL.

## Could not verify

- Sunday hours (not published anywhere — site says call to confirm).
- Instagram/Facebook handle (bio cited as a phone source, but no handle
  was recorded in the research — no social links shown).
- Whether the clinic answers WhatsApp at 0321 4089006 (only the number's
  ownership was verified, not responsiveness).
