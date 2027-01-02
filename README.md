# Reinhart Barus

My personal portfolio: who I am, what I have worked on, and how to reach me.

**Live:** https://reinhartbarus.vercel.app

![Portfolio home page](docs/preview.png)

## Features

- Sections for experience, education, projects, certifications, tech stack and contact
- Command menu (`Ctrl K` or `⌘ K`) to jump to a section, project or link
- GitHub contribution graph that works with mouse and keyboard, refreshed every 6 hours
- Pixel ruler that follows the cursor on wide screens
- Light and dark theme
- Generated social share image, sitemap and robots file

## Built with

Next.js 16, React 19, TypeScript, Tailwind CSS, next-themes, Lucide and React Icons. Contribution data comes from [github-contributions-api](https://github.com/grubersjoe/github-contributions-api).

## Run locally

Requires Node.js 20.9 or later.

```bash
git clone https://github.com/ReintB/reinhart-barus.git
cd reinhart-barus
npm install
npm run dev
```

Open http://localhost:3000. No environment variables are needed.

## Where things are

| Path | Contents |
| --- | --- |
| `app/data.ts` | Links, experience, projects and other content |
| `app/page.tsx` | Page layout and the tech stack list |
| `app/contributions.tsx` | GitHub contribution graph |
| `app/ruler.tsx` | Pixel ruler |
| `app/ui.tsx` | Interactive interface parts, including the command menu |
