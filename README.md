# Mima's Grooming: demo site

A one-page marketing site for Mima's Grooming, 562 Port Road, Allenby Gardens SA.
Concept: **"Made to measure"**. Fur is the fabric and the salon is the atelier. The design uses hang-tags, tape measures, stitch lines, comb teeth and handwritten notes.

Built with Astro (static output) and TypeScript, with GSAP (ScrollTrigger and Draggable, loaded only when needed) and Lenis. It uses vanilla CSS and ships no framework runtime.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve the built site
```

Optional: copy `.env.example` to `.env` and set `PUBLIC_FORM_ENDPOINT` (Formspree, Web3Forms or Netlify Forms) so the booking form POSTs JSON there. Without it, the form opens a pre-filled email to `bookings@mimasgrooming.com.au`. In that case the stamp reads "DRAFTED / Opening your email app…" and never claims the booking was sent.

## Where things live

| What | File |
|---|---|
| Every contact fact (phone, email, address, socials, hours, ratings) | `src/data/site.ts` |
| The four services, price and duration | `src/data/services.ts` |
| Reviews and review topics (verbatim) | `src/data/reviews.ts` |
| Colour, type and spacing tokens | `src/styles/tokens.css` |
| Fonts (latin subset, self-hosted) | `src/styles/fonts.css` |
| GSAP plugin loading and page lifecycle | `src/scripts/motion.ts` |
| Smooth scroll and in-page anchors | `src/scripts/lenis.ts` |
| Custom cursor | `src/scripts/cursor.ts` |

Prices and durations are `null`. While they are null, the site shows "Call for a quote". Fill them in `services.ts`; no component changes are needed.

## Photos

The site uses no stock and no AI images. Every image is a `<Photo name="…">` slot. Drop a file named after the slot into `src/assets/photos/` (`.jpg`, `.jpeg`, `.png` or `.webp`). It replaces the designed placeholder and is optimised to AVIF and WebP, with a warm grade applied in CSS. No code change is needed.

| Slot | Shape | Status |
|---|---|---|
| `hero-tag` | portrait 4:5 | **real**: merle cavoodle on the table (Instagram, 27 Oct 2026) |
| `visit-1` | landscape 3:2 | **real**: four dogs on the salon floor (Facebook cover photo) |
| `visit-2` | landscape 3:2 | placeholder: needs a bath shot |
| `visit-3` | landscape 3:2 | placeholder: needs a blow-dry / brush shot |
| `visit-4` | landscape 3:2 | **real**: French bulldog and dachshund (Instagram, 8 May 2026), cropped to remove a child |
| `finished-1` | portrait 4:5 | **real**: black Labrador puppy (Instagram, 14 Mar 2026), pinned on the reviews board |
| `finished-2`, `finished-3` | portrait | not placed yet |
| `salon` | wide | not placed yet |

The real photos are the salon's own posts, used for this pitch demo. `[CONFIRM]` the owner is happy for them to be used, or swap in originals at full quality.

The prop is `name` rather than `slot`, because Astro reserves `slot` for named slots.

Real logo: put it at `public/brand/logo.svg` and it replaces the type wordmark in the nav automatically.

## [CONFIRM] with the client before launch

These show on the page as orange "CONFIRM" chips, so they can't be missed.

- [ ] Full weekly opening hours and closed days. Only "opens 8:30am Monday" is verified. (`site.ts` → `hours`)
- [ ] Prices and appointment lengths for all four services (`services.ts`)
- [ ] Exact skin treatments offered
- [ ] Exact flea treatments offered
- [ ] Breeds and sizes served, vaccination requirements, cancellation policy (`services.ts` → `policies`)
- [ ] Permission to feature the five Google reviews and owner replies
- [ ] Palette hex values against the official logo file (sampled by eye: orange `#EE7A1C`, plum `#3A1626`)
- [ ] Official logo file (`public/brand/logo.svg`)
- [ ] Acknowledgement of Country wording, if wanted (`site.ts` → `acknowledgementOfCountry`)
- [ ] Permission to use the four photos taken from the salon's Facebook and Instagram
- [ ] Things their own posts mention that the site doesn't claim yet. Confirm before adding any of them:
  - a mobile number, 0412 071 259, on recent flyers (the site uses (08) 7225 8800)
  - "Celebrating 12 years of Mima's Grooming"
  - Instagram bio: "Award Winner SA 2018, 2019, 2020" and "Winner Best Dog Groomer in Adel…"
  - new clients March to July 2027, small to medium breeds only; full grooms booked out until 15 Feb 2027
  - "Bath & Tidy" is the name the salon uses for Wash 'n' Dry
  - the Instagram bio says this is a new account and the old one was hacked
- [ ] Final domain (canonical and OG URLs assume `https://mimasgrooming.com.au`, set in `astro.config.mjs`)

## Notes for whoever picks this up

- Text is split into words at build time instead of with SplitText. This avoids a ~6 KB download and any layout shift, and it gives the same per-word control.
- Reduced motion: no comb wipe, no fur filter, no cursor, no Lenis and no pinned scroll. The Visit becomes a vertical stack, and entrances become plain fades.
- The map is click-to-load, so Google's iframe never slows the first paint.
- JS shipped: ~74 KB gzipped in total, including GSAP, ScrollTrigger, Draggable and Lenis. ScrollTrigger and Draggable load on demand.
- Lighthouse (mobile, production build, local): Performance 89, Accessibility 97, Best Practices 100, SEO 100. TBT is 0 ms and CLS is 0.005. LCP (~3.5 s on simulated slow 4G) is mostly font weight: the full Fraunces file is needed for the SOFT axis. The accessibility deduction is the orange display type on biscuit, which the brief keeps for headlines only (≥ 28px).
