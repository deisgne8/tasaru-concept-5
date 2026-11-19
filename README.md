# TASARU Supplier Hub landing page

## CEER and Lucid supporting imagery — 16 November 2026

Fifteen distinct official-library images appear once each in existing image areas across the homepage, Suppliers, About, King Salman Automotive Cluster, TASARU Supplier Hub, and three editorial articles. No extra photo blocks or captions are added; original layout and image-frame dimensions are preserved. They show seating, cabin materials, console components, exterior details, structural-body and chassis cutaways, and a subdued side silhouette in supporting sections. Homepage and Suppliers component images use separate source photos. These images provide automotive ecosystem context and do not identify which suppliers manufactured the pictured parts. `assets/oem/sources.json` records each original, crop and placement. Hero and location-map imagery is unchanged. Capability photos crop within consistent frames: homepage carousel cards share one size per breakpoint, and supplier tabs reserve the tallest content height at the current width without using photo proportions to size the cards.

A responsive, dependency-free landing page built from the supplied TASARU brief.

## Preview

Run a local static server from this directory:

```powershell
python -m http.server 4173
```

Then open `http://localhost:4173`.

## Files

- `index.html` - semantic page structure and exact supplied content
- `styles.css` - responsive brand styling and motion
- `feedback.css` - selected concept sections and client feedback refinements
- `typography.css` - shared Forma DJR Arabic type sizes, weights and line spacing
- `script.js` - navigation, search, component carousel, map highlights, orbital motion, counters, and reveal behavior
- `client-feedback.md` - PDF comment mapping, verification, and outstanding link destinations
- `assets/` - supplied TASARU logo and original project imagery

The contact email is `info@tasarusupplierhub.sa`. All 17 inner pages are included. `page-suite.css` and `page-suite.js` provide additional layouts, supplier capability switching and media filters. Generated imagery is illustrative; prompts are in `assets/inner/generation-prompts.txt`. The enquiry form is not connected and does not send or save details. Social URLs and legal content remain pending.


## Internal-page photography update - 8 October 2026

All 17 internal pages use 57 distinct illustrative photographs generated with the built-in image-generation tool, guided by the supplied brand identity PDF photography references. No photo is repeated between internal-page placements. Supplier navigation and related-story links use compact logo/text cards.

Assets: `assets/inner-polished/`. Each photograph has a half-size 1x WebP and a native-detail @2x WebP (approximately 1680 x 936 pixels). The generator returned this native size despite larger requested dimensions; full-width heroes use the largest available raster. `manifest.json`, `page-map.json`, and `prompts.md` record sources, dimensions, placements, and generation prompts. `inner-imagery.css` provides scoped overlays and clean crops.

Verification: all 17 pages passed at 1440px and 390px, with zero missing images, browser errors, or horizontal overflow; foundation and supplier image switching passed. Homepage imagery is unchanged.
