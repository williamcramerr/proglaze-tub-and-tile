# ProGlaze Tub & Tile — Bilingual Liquid Glass Static Website

Fast, mobile-first, single-page bilingual (**English / Español MX**) website built for QR-code visitors from business cards, flyers, and truck magnets—featuring a pointer-reactive **Liquid Glass** interface layered over lightweight WebP architectural bath, tile, shower, and countertop photography.

## Highlights

- **3-Second Mobile Contact:** Above-the-fold oval logo, headline, and side-by-side **Call Now / Llamar Ahora** (`tel:+19152401612`) and **Text for a Quote / Enviar Mensaje** (`sms:+19152401612`) buttons, plus a floating Liquid Glass mobile action dock.
- **Full Bilingual Toggle (`EN | ES`):** Zero-reload switch between English and Mexican Spanish across every heading, service, interactive widget, form label, and live SMS template.
- **Interactive Surface & Glaze Studio:** Tap any of the 7 refinishing services to view restoration details, preview 5 high-gloss finish swatches (*Gloss White, Soft Biscuit, Classic Almond, Mist Gray, Light Stone Fleck*), and add them straight to the quote builder.
- **Interactive Refinish vs. Full Replacement Comparison:** Toggle visual comparison meters between spray refinishing and full tear-out replacement.
- **Zero-Backend Quick Estimate + Live SMS Preview:** Live-updating text bubble pre-filled to `(915) 240-1612`, with a 2-line config swap to Formspree or Web3Forms in `app.js`.
- **One-Tap Save Contact (vCard):** Downloads `ProGlaze-Tub-and-Tile.vcf` directly into iOS/Android Contacts.

## Project Structure

```text
proglaze-tub-and-tile/
├── index.html                      # Single-page site (EN/ES, SEO, OG tags, optional gallery)
├── styles.css                      # Mobile-first Liquid Glass & architectural photo theme
├── app.js                          # EN/ES toggle, interactive studios, SMS/endpoint form, vCard
├── ProGlaze_Oval_Logo_HighRes.png  # Oval logo (swap in your own file anytime)
├── favicon.ico                     # Multi-size favicon generated from the logo
├── assets/
│   ├── bg/                         # Lightweight WebP section backdrops (~160 KB total)
│   │   ├── hero-bath.webp
│   │   ├── tile-sheen.webp
│   │   ├── shower-spa.webp
│   │   └── countertop-vanity.webp
│   ├── favicon-32x32.png
│   ├── favicon-192x192.png
│   ├── apple-touch-icon.png
│   └── og-image.png                # 1200x630 preview card for SMS/WhatsApp/social links
└── scripts/
    └── build_icons.py              # Regenerates favicons + og-image.png from the logo
```

## Preview Locally

No build step or Node dependencies are required:

```bash
python3 -m http.server 8080
# or
npx serve .
```

Then open `http://localhost:8080`.

## Swapping Your Own Logo File

1. Replace `ProGlaze_Oval_Logo_HighRes.png` in the project root with your final PNG file (keeping the same filename).
2. Regenerate the favicons and Open Graph share card automatically:

```bash
python3 scripts/build_icons.py
```

## Enabling the Before & After Gallery

1. Place real job photos in `assets/gallery/` (for example, `job-1-before.jpg` and `job-1-after.jpg`).
2. Open `index.html`, find `6. OPTIONAL BEFORE & AFTER GALLERY`, and uncomment the `<section id="gallery">` block.
3. Responsive Liquid Glass card styling and EN/ES `Before`/`After` labels are already built in.

## Switching From SMS to Formspree or Web3Forms (Optional)

By default, submitting the **Get a Quick Quote** form opens the visitor's SMS app pre-filled to **(915) 240-1612** with zero backend cost.

To switch to email/dashboard submissions later, edit `FORM_CONFIG` at the top of `app.js`:

```js
const FORM_CONFIG = {
  mode: 'endpoint',
  smsPhone: '+19152401612',
  endpointUrl: 'https://formspree.io/f/YOUR_FORM_ID', // or 'https://api.web3forms.com/submit'
  web3formsAccessKey: '', // Only needed for Web3Forms
};
```

## Live Site & Free Hosting

- **Live URL (Vercel):** https://proglaze-tub-and-tile.vercel.app/
- **GitHub Pages Mirror:** https://williamcramerr.github.io/proglaze-tub-and-tile/
- **Vercel / Cloudflare Pages / Netlify:** Connected to `williamcramerr/proglaze-tub-and-tile` with **no build command** and output directory `/` (root). `vercel.json` configures `cleanUrls` and immutable caching headers for `/assets/*`.

> **Moving to a custom domain later?** Replace `https://proglaze-tub-and-tile.vercel.app/` in `index.html` (`canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD), `robots.txt`, and `sitemap.xml`, then regenerate your QR codes with one command:
>
> ```bash
> python3 scripts/generate_qr.py https://your-custom-domain.com
> ```

## Print-Ready QR Codes (Permanent, Zero Subscription)

Located in `assets/qr/`:
- `proglaze-qr-teal.svg` — Scalable vector QR code in ProGlaze Deep Ocean Teal (`#0D7377`)
- `proglaze-qr-bw.svg` — High-contrast black & white vector QR code
- `proglaze-qr-teal-2000px.png` — 2000×2000 (300 DPI) print-ready PNG
- `proglaze-qr-print-card.png` — Branded bilingual flyer/magnet graphic with logo, QR code, and `(915) 240-1612`

## Adding a Draggable Before & After Slider Pair

1. Take a **Before** and **After** photo from the same standing angle and save them to `assets/gallery/job-3-before.webp` and `assets/gallery/job-3-after.webp`.
2. Open `index.html`, find `OPTIONAL DRAGGABLE BEFORE & AFTER SLIDER CARD` inside `#gallery`, and uncomment the `<article>` block. Touch dragging, mouse wiping, keyboard arrows, and EN/ES `Before`/`After` badges work automatically.
