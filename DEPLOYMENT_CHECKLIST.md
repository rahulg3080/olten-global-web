# Production Deployment Checklist — Olten Global

## 1. Staging vs. Production Canonical & Indexing Control
- **Staging (`oltenglobal.netlify.app`):** Set `NEXT_PUBLIC_SITE_URL=https://oltenglobal.netlify.app`. The app automatically emits `noindex, nofollow` in `<meta name="robots">`, `X-Robots-Tag`, and `robots.txt` (`Disallow: /`) so Google never flags staging as duplicate content.
- **Production (`oltenglobal.com`):** Set `NEXT_PUBLIC_SITE_URL=https://oltenglobal.com`. Canonical URLs, `og:url`, `sitemap.xml`, and `robots.txt` automatically switch to `https://oltenglobal.com` with indexing enabled.
- Once `oltenglobal.com` is live, configure a `301` redirect from `oltenglobal.netlify.app/*` → `https://oltenglobal.com/:splat` in `netlify.toml`.

## 2. Pre-Build & Code Quality
- [ ] Run `npm run typecheck` (`tsc --noEmit`) with zero TypeScript errors.
- [ ] Run `npm run lint` (`next lint`) and resolve any warnings.
- [ ] Run `npm run build` and verify all `/solutions/[slug]` and `/products/[slug]` routes compile as static (`●` SSG).

## 3. Replace Metric Placeholders Before Public Launch
- Review `src/data/catalog.ts` (`PROOF_METRICS`, `TESTIMONIALS`, and client `outcomeMetric` lines) to confirm exact client numbers are approved for public display.

## 4. Resend Email Deliverability
- [ ] Verify `oltenglobal.com` in Resend and publish **SPF**, **DKIM**, and **DMARC** DNS records.
- [ ] Set `RESEND_API_KEY`, `RESEND_FROM_EMAIL` (`Olten Global <notifications@oltenglobal.com>`), `B2B_INBOX_EMAIL` (`solutions@oltenglobal.com`), and `B2C_INBOX_EMAIL` (`support@oltenglobal.com`) in hosting environment variables.