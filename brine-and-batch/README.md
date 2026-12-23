# Brine & Batch — Production Web + App Starter

A fast, static-exported Next.js + Tailwind CSS web utility for home fermentation, pre-configured with 5 SEO preset pages, a local batch tracker, a Pro waitlist modal, sitemap generation, and Capacitor readiness for iOS & Android.

## 5-Minute Local Run
1. Unzip this folder and open it in your terminal:
   ```bash
   npm install
   npm run dev
   ```
2. Open `http://localhost:3000`.

## 5-Minute Live Deploy (Free on Vercel)
1. Create a free repo on GitHub and push this folder.
2. Log into [Vercel](https://vercel.com) → **Add New Project** → import your GitHub repo → click **Deploy**.
3. Connect your domain (e.g., `brineandbatch.com`) in Vercel → **Settings → Domains**.

## Waitlist Form (Already Connected)
The Pro Waitlist modal in `src/components/BrineCalculator.tsx` is wired up using `@formspree/react` with your Formspree form ID (`mpprobpb`). Submissions include the user's email plus hidden context (`source` preset and `saltPct`).

## Phase 3: Wrap for iOS & Android (Capacitor)
Once your website has organic traffic:
```bash
npm run build
npm install @capacitor/core @capacitor/cli @capacitor/ios @capacitor/android
npx cap add ios
npx cap add android
npx cap sync
```
