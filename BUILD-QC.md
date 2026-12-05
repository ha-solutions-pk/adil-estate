# Adil Estate — Build & QC notes

- Project: `~/workspace/income-ladder/build-first/pakistan-property/adil-estate-nextjs/`
- Stack: Next.js 15 + React 19 + Tailwind 3, static export (`output: "export"`).
- Build: `npm run build` — clean, 4 static pages, First Load JS 107 kB.
- `out/index.html`: 177,485 bytes. `out/` total: 1.2 MB.
- QC: `~/workspace/income-ladder/build-first/pakistan-property/qc/adil-estate-qc.py`
  — **22/22 checks passed** (1440px + 390px): no horizontal overflow either
  width, single h1, disclaimer visible + dismisses, FAQ opens, mobile menu
  opens, enquiry form validation + thanks state ("Preview form — no request
  is sent yet"), 15 wa.me links on-page (28 in built HTML), zero console
  errors, all 44/44 reveals fire on a slow scroll.
- Screenshots: `qc/adil-desktop-hero.png`, `adil-desktop-full.png`,
  `adil-mobile-hero.png`, `adil-mobile-menu.png`,
  `adil-mobile-form-success.png`, `adil-mobile-full-scrolled.png` —
  visually reviewed: clean layout both widths, no overlap, no overflow.
- Verified facts only: DHA-registered dealer R.P. 5/234 (DHA official PDF),
  owners Adil Qayyum & Rashid Qayyum, office 69 CCA-1 Commercial Area,
  DHA Phase 6, Lahore, phone 0300 4992955 (3 sources), alternate
  0321 4828641 (Rashid Qayyum). No rating quoted anywhere (none found).
  No hours invented — "Call or WhatsApp for today's timings". No email
  (none verified). Zero Rs/PKR in the built HTML.
- Featured properties are clearly labelled SAMPLES (badge + "Sample —
  illustrative only" text, no prices, no sizes) — they are NOT real listings.
- Images: all 13 Unsplash URLs curl-verified HTTP 200 before the build.
  In the sandbox Playwright run they render blank — the known sandbox-proxy
  block on external images (same artifact as the dental builds, proven
  non-defect); they will load live.
- Not deployed, no repo created, nobody contacted — local build only.
