# Europe 2027 — Yorkshire & London Travel Brochure (PWA)

An understated, editorial mobile-first travel brochure Progressive Web App prepared for the Montgomery Family journey (**January 8–15, 2027**): University of Bradford spring arrival, a three-night Leeds base, and a winter getaway in London.

## Features

- **Editorial Brochure Design**: Refined light-weight typography (`Cormorant Garamond` + `Plus Jakarta Sans`), warm alabaster linen canvas, hairline divisions, and restrained pine/charcoal accents.
- **Live EST Milestone Timers (`America/New_York`)**: Pinned top header and all seven staged deadlines ticking in `DDd HHh MMm SSs` regardless of device timezone.
- **Zero-Backend One-Tap Sharing**: Persists selections in `localStorage` and compiles a clean summary for iMessage (`sms:`), Email (`mailto:`), and Copy to Clipboard.
- **Privacy Locked**: Nikki's SkyMiles appears exclusively as `••••••8375` across the entire repository and compiled bundle.
- **Standalone Wathen IV Move-In Dossier**: Official Mon Jan 11 ISEP arrival details, Heathrow staffed Border Force protocol, The Green housing information, £1,140 GBP meal stipend timeline, interactive Bradford campus map, and student checklist.
- **Offline PWA (`vite-plugin-pwa`)**: Precaches all editorial WebP/JPEG photography, SVG corridor schematic, and assets for seamless offline reading on iPhone Safari.

## Live URL

Published via GitHub Actions (`.github/workflows/deploy.yml`) with relative `base: './'` so it works cleanly at:
`https://wathenmontgomery-spec.github.io/Europe-2027/`
