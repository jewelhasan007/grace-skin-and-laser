# Grace Skin and Laser — Next.js Sample Homepage

Premium sample homepage for **Grace Skin and Laser** (Gulshan 2, Dhaka), built for
Jewel Hasan / WebMagpie to show Dr. Syeda Maria Adnin (@skinfix.maria). This is a **sample
design — not the official site**, and it is set to `noindex`.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

Requires Node 18.18+ (built and verified on Node 24). No dependencies beyond
Next.js and React.

## What is inside

- Next.js App Router + TypeScript, one premium responsive page
- Laser Treat-inspired (lasertreat.com.bd) colour/UX system, customised
  for Grace — deep teal #0B4A44 / bright teal #26B7A4 / cream #F6F3EE /
  navy ink / gold accents, Plus Jakarta Sans headlines with Cormorant
  Garamond logo and italic accent words. Inspired patterns only; no text,
  images, logo or exact layout copied.
- Sticky white header (phone, WhatsApp, pill Book button), full-bleed
  photographic hero with teal scrim, white quick-booking strip card
  (sample, non-submitting; WhatsApp link to the clinic's public number),
  honest credentials trust bar (verified facts only), floating WhatsApp
  button (desktop), sticky mobile Call / Book / WhatsApp bar
- Interactive "Find your concern" category pills, FAQ accordion, subtle
  scroll reveal (respects `prefers-reduced-motion`)
- Sections: hero, booking strip, trust bar, concerns, services menu
  (injectables, skin, laser incl. HIFU, hair, IV/wellness, bridal &
  dentistry), about Dr. Syeda Maria Adnin, branded-slide carousel
  ("The Grace standard" — swipe/arrows/dots/keyboard, no autoplay),
  Why Grace dark-teal band, Inside Grace gallery, Doctor's Gallery
  (Dr. Syeda Maria Adnin in pictures), learn-before-you-treat, review
  placeholders, FAQ, booking, final CTA, footer
- Sample booking strip and form that send and store nothing

## Before any real launch — replace these

1. **Photos** in `public/images/`: real photos of Dr. Maria and the clinic
   from her and Grace's Instagram (supplied by Jewel, 28 Dec 2026) — hero
   studio portrait, white-coat portrait, conference/educator photo, saree
   portrait, outdoor and community-event photos, skincare close-up — plus
   earlier real crops from the @graceskinandlaserbd grid (clinic interior,
   HydraFacial, LED mask, microneedling device, laser device, hair
   assessment, Arka backstage skin prep). Used only for this private sample
   shown to the clinic owner. Confirm permission or replace with original
   high-resolution photos before any public launch. One generated
   placeholder remains where no clean real photo fit: `service-iv.jpg`
   (IV & Wellness card); nobody in it is Dr. Maria or a real patient. No
   patient before/after or testimonial photos were used. The carousel
   slides (`carousel-1…5-*.jpg`: meet the doctor, areas of
   specialization, what makes her different, why patients feel safe, DM
   to book) are Grace's own branded Instagram graphics supplied by Jewel
   on 28 Dec 2026, shown full-frame for this private sample — confirm
   permission or replace before any public launch.
2. **Reviews** are `[Add real review here]` placeholders — add real patient
   reviews only, with permission.
3. **Booking form** is a non-submitting sample. Connect it to a real booking
   flow (or keep call/DM booking) before launch.
4. Remove the `noindex` robots setting in `app/layout.tsx` and the
   "Sample design" footer note only when this becomes the official site.
5. Confirm phone, address, services and credentials with the clinic, and add
   prices/hours only if the clinic provides them (none are shown in the sample
   because none were verified).

Public details used (checked 28 Dec 2026, from Grace's and Dr. Maria's
public Facebook posts facebook.com/DrSyedaMariaAdnin and
facebook.com/graceskinandlaser, and Instagram @skinfix.maria /
@graceskinandlaserbd): Grace Skin and Laser, Ventura Mall Level 5 beside
Pink City, Gulshan 2, Dhaka; phone 01335 990044; email hello@graceskinandlaser.com; Dr. Syeda Maria Adnin's
public credentials and five years' clinical experience; services publicly
shown (Botox, fillers, threads, skin boosters, HydraFacial, peels,
microneedling, laser hair removal, HIFU ultrasound skin lifting, BBL, LED, Exosome Hair Therapy, IV drip
therapy, Bridal Skin Reset, dentistry). No prices, reviews, hours or
patient photos/testimonials were copied — none verified for reuse.
