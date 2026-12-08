# Montgomery Family European Vacation — Jan 8–15, 2027 (PWA)

> *"Look Kids, Big Ben! Parliament! (And The Green at University of Bradford!)"*

Mobile-first, iPhone Safari–optimized Progressive Web App built for **Operation Drop Off Wathen IV** (Yorkshire Move-In & London Getaway, January 8–15, 2027), engineered for intermittent cruise ship Wi-Fi and one-tap decision sharing.

## Highlights

- **Live EST Decision Countdowns (`America/New_York`)**: Pinned top urgency bar + all 7 staged deadlines ticking in `DDd HHh MMm SSs` (anchored to ISO-8601 EST timestamps so timers stay accurate across cruise time zones).
- **Zero-Backend One-Tap Sharing**: Persists Nikki's selections in `localStorage` and compiles a crisp summary for **iMessage (`sms:`)**, **Email (`mailto:`)**, and **Copy to Clipboard**.
- **Privacy Locked**: Nikki's SkyMiles appears strictly masked as `••••••8375` across the entire repository and build bundle.
- **Dedicated Wathen IV Move-In Mode Tab**: Official ISEP arrival rules (Mon, Jan 11, 2027), Crimson Heathrow eGates protocol, The Green housing details (bedding included, £50 deposit), £1,140 GBP meal stipend timeline, interactive Bradford campus map, and student checklist.
- **Cruise-Optimized Hybrid Media & Maps**: 4 custom editorial photos optimized to lightweight WebP (`quality: 82`, `1400px` max width) with JPEG fallbacks, plus a responsive offline SVG transit corridor map and interactive Leaflet (OpenStreetMap) pin maps with native Apple & Google Maps deep links.
- **Offline PWA (`vite-plugin-pwa`)**: Precaches HTML, JS, CSS, SVG maps, and WebP images for instant offline use via iPhone Safari **Share → Add to Home Screen**.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Preview

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

This project is pre-configured with `base: './'` in `vite.config.ts` and an automated workflow in `.github/workflows/deploy.yml`.

1. Create a new GitHub repository (e.g., `england-2027`).
2. Push this folder to the `main` branch:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial Montgomery Family England 2027 PWA"
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In your GitHub repo, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. The workflow runs automatically and publishes your PWA to `https://<your-username>.github.io/<repo-name>/`.
