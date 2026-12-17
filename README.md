# Abdullah Khan - Portfolio

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide React

## Setup
1. Install Node.js 18.18+ and run `npm install`
2. `npm run dev` and open http://localhost:3000
3. `npm run build && npm start` for production

## Before you deploy
Edit `lib/data.ts`:
- `site.linkedin`, `site.github` and `site.url` are placeholders; replace them with your real links and domain.
- Email and phone come from your CV (abdullahwork2512@gmail.com). Your design reference used abdullahkhan@gmail.com; change it if that is the one you want.
- Digital Faaz, Python Tech and Soft Tech show dates only; add roles and bullet points in the `experience` array.

## Structure
- `app/` pages: Home, About, Projects, Projects/[slug], Experience, Playground, Contact, plus sitemap and robots
- `app/template.tsx` page transitions; `components/Hero.tsx` parallax scene; `components/Timeline.tsx` scroll-drawn timeline
- `lib/data.ts` all content (projects, experience, skills)
- `public/Abdullah_Khan_Resume.pdf` linked from the Resume button
- Colours live in `tailwind.config.ts` (cream, sand, apricot, ink)

## Deploy
Push to GitHub and import into Vercel; no environment variables needed. The contact form opens a pre-filled email draft.
