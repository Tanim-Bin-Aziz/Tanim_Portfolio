# Tanim Bin Aziz — Portfolio

Next.js (App Router) + TypeScript + Tailwind CSS v4 diye banano personal portfolio.
Live: https://tanim-bin-aziz.vercel.app

## Folder structure

```
src/
├─ app/
│  ├─ layout.tsx          # fonts, metadata, theme anti-flash script
│  ├─ page.tsx            # shudhu section gulo compose kore
│  ├─ sitemap.ts          # sitemap.xml
│  └─ globals.css         # shob design token + class
├─ components/
│  ├─ Header.tsx          # avatar + name + location
│  ├─ ThemeToggle.tsx     # dark/light toggle (Client)
│  ├─ SocialLinks.tsx     # header row + footer pill — duitai ekhan theke
│  ├─ About.tsx           # description
│  ├─ Experience.tsx      # timeline + See more (Client)
│  ├─ Projects.tsx        # project card + Show more (Client)
│  ├─ GithubActivity.tsx  # real contribution grid (Server)
│  ├─ Skills.tsx          # skill badges
│  ├─ Contact.tsx         # footer pill + copyright
│  ├─ BottomNav.tsx       # floating nav (Client)
│  ├─ RevealScript.tsx    # scroll-reveal animation (Client)
│  ├─ SmoothScroll.tsx    # Lenis smooth scroll (Client)
│  └─ icons/index.tsx     # inline SVG icon
├─ data/                  # site, projects, experiences, skills, GitHub snapshot
├─ lib/                   # GitHub contribution fetch + grid
└─ types/index.ts         # shob interface
```

## Commands

```bash
npm install
npm run dev           # http://localhost:3000
npm run build         # production build
npm run lint
npm run typecheck
npm run sync:github   # GitHub snapshot update kore
```

## Customize korar jaygagulo

- Role, location, avatar path, social links: `src/data/site.ts`
- Name, website, GitHub link: GitHub profile theke ashe (`npm run sync:github`)
- Projects: `src/data/projects.ts`
- Experience: `src/data/experiences.ts`
- Skills: `src/data/skills.ts`, logo gulo `public/logos/` e
- Avatar: `public/images/` e — chobi bodlale notun filename dao, noile purono ta cache theke dekhay
- Resume: `public/resume/`

GitHub contribution data live fetch hoy; network fail korle `src/data/github-snapshot.json` use hoy.
