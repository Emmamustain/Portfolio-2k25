# Amina BS — Portfolio

A curated portfolio showcasing my work as a full‑stack web developer. I focus on building scalable, interactive experiences with clean architecture and refined UX. This site is where I share projects, notes, and ways to get in touch.

Old portfolio (2023): https://portfolio2k23-flax.vercel.app/

## What you’ll find

- Projects written in MDX with rich screenshots and technical write‑ups
- Case studies highlighting architecture, trade‑offs, and outcomes
- Notes/articles (MDX) on front‑end, back‑end, and tooling
- Light/Dark themes, accessible typography, and responsive layouts
- SEO‑friendly pages

## Tech stack

- Language: TypeScript
- Framework: Next.js 14 (App Router)
- Styling: Tailwind CSS
- UI: shadcn/ui
- Content: MDX powered by Velite
- Hosting & CI: Vercel

## About me

I’m a passionate web developer focused on building scalable, interactive experiences. With some freelance experience, I design responsive, accessible interfaces using React, Next.js, and Tailwind, and deliver reliable backends in Node.js and PHP. Curious by nature, I learn fast, collaborate closely from concept to deployment, and ship performant, maintainable software that feels effortless to use.

## Structure

Content is authored in MDX and organized by collections.

```text
root
├── content
│   ├── projects
│   └── diploma
│
├── public
├── src
│   ├── app
│   ├── components
│   └── config
└── velite.config.ts
```

Key configs:

- Site meta and SEO: `src/config/site.config.ts`
- Portfolio info (name, socials, links): `src/config/portfolio.config.ts`
- Experience/timeline: `src/config/experience.config.ts`

## Local development

```bash
# clone
git clone https://github.com/Emmamustain/portfolio
cd portfolio

# install
bun install

# run dev server
bun dev

# run velite (content dev)
bun velite dev
```

## SEO and performance

- Lighthouse 100/100 targets for SEO/Accessibility/Best Practices/Performance
- Dynamic Open Graph images per page/post
- Sitemap at `/sitemap.xml` and robots configuration
- Clean URLs and structured data where relevant

## Credit

- Built ontop of Rdsx.dev's work
