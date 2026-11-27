# Fardous Nayeem Portfolio

A single-page portfolio built with Next.js (App Router). It is statically exported (`output: "export"`), so the build produces plain HTML/CSS/JS in `out/` that can be hosted anywhere.

## Setup

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm start          # serve out/ locally
```

Set the deployed URL so canonical links, Open Graph tags and the sitemap point to it:

```bash
cp .env.example .env.local   # then edit NEXT_PUBLIC_SITE_URL
```

## Editing content

All text, links, experience, education and projects live in `src/data/profile.ts`.
The downloadable CV is `public/Fardous_Nayeem_Resume.pdf`.
Project images are in `src/assets/projects/` (WebP, max 800px wide).

## Chatbot

The chat assistant is [Portfolio Bot](../portfolio-bot). Its answers come from `/knowledge.json`, which is generated from `src/data/profile.ts` at build time, so editing the profile updates the bot.

After retraining or rebuilding Portfolio Bot, copy its files into `public/portfolio-bot/`:

```bash
npm run bot:sync
```
