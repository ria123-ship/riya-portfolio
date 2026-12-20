# Riya Singla Portfolio

Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, React Three Fiber, Recharts. Built for free-tier hosting on Vercel.

## 1. Run locally

Requires Node.js 18.18 or newer.

```bash
npm install
cp .env.example .env.local    # Windows: copy .env.example .env.local
npm run dev                   # http://localhost:3000
```

Production check:

```bash
npm run build
npm start
```

## 2. Edit your content

Everything you will want to change is in `src/content/site.ts`: links, summary, experience, skills, projects, certificates and services.

- Leave a link as `""` and its button disappears (no broken links). Add your GitHub URL in `site.links.github`.
- Photo: replace `public/images/riya.jpg` (square, at least 600 px).
- Resume: replace `public/Riya-Singla-Resume.pdf` (keep the file name or update `site.links.resume`).
- Projects: add `github`, `demo`, `media` (image under `public/images/projects/`) and a verified `impact` only when you have real details. GymFlow roadmap states are `planned`, `in-progress` or `done`; update them honestly as you build.
- The "Ask Riya's Portfolio" assistant answers only from this file, so it stays accurate when you update it.

## 3. Contact form email (free)

1. Create a free account at https://resend.com and make an API key.
2. Put it in `.env.local` as `RESEND_API_KEY`, and set `CONTACT_TO_EMAIL`.
3. Until you verify a domain, keep `CONTACT_FROM_EMAIL=Portfolio <onboarding@resend.dev>`. Resend may only deliver to the email that owns the Resend account in this mode, so use the same address for `CONTACT_TO_EMAIL`.

The form has validation, a honeypot field, a minimum fill time and per-IP rate limiting. If email is not configured, visitors see an error with your email address as a fallback.

## 4. Put it on GitHub

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo>.git
git push -u origin main
```

`.env.local` is git-ignored, so keys are never committed.

## 5. Deploy on Vercel (free Hobby plan)

1. Sign in at https://vercel.com with GitHub and click **Add New, Project**.
2. Import the repository. Framework preset is detected as Next.js. Click Deploy.
3. In **Settings, Environment Variables** add `NEXT_PUBLIC_SITE_URL` (your final URL, for example `https://riyasingla.com`), `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`. Redeploy after saving.

## 6. Custom domain

1. Buy a domain from any registrar.
2. In Vercel open **Settings, Domains**, add the domain.
3. Add the DNS records Vercel shows (an A record for the root domain and a CNAME for `www`) at your registrar.
4. Wait for DNS to propagate, then set `NEXT_PUBLIC_SITE_URL` to the new domain and redeploy so the sitemap, canonical URL and social previews use it.

## 7. After launch checklist

- Test the contact form in production and confirm the email arrives.
- Paste the URL into the LinkedIn Post Inspector to refresh the preview.
- Submit `/sitemap.xml` in Google Search Console.
- Add the portfolio link to LinkedIn, Naukri, GitHub and your email signature.

## Structure

```
src/app            layout, page, SEO files, API routes (contact, assistant)
src/components     one file per section
src/content        site.ts, the single source of content
src/lib            rate limiting and input cleaning
public             photo, resume
```

## Notes

- Playground data is synthetic and labelled as such.
- The resume PDF contains your phone number. Remove it from the PDF if you do not want it public.
- The in-memory rate limiter resets when the serverless function restarts. That is fine for a personal site. For stricter limits use Upstash Redis (free tier).
