# Portfolio — Project Handoff Plan

## What This Project Is
Personal developer portfolio for **Hassen Mejri** — a Senior Software Engineer.
Built with **Vite + React + TypeScript + Tailwind CSS 3 + Framer Motion**.
Deployed on **Vercel** (auto-deploys on every `git push` to main).

---

## Current Status: ⚠️ Code Updated — Needs `npm install` + `git push`

**Important**: The following packages were added to `package.json` but `npm install` has NOT been run yet because the AI agent's sandbox has no network access. The user must run the install manually in their terminal.

### New Packages to Install (run this first!)
```bash
cd /Users/Apple/projects/portfolio
npm install react-type-animation @mdx-js/rollup gray-matter remark-frontmatter remark-mdx-frontmatter @tailwindcss/typography
```

---

## What Was Changed (Not Yet Live)

### 1. `src/components/HeroSection.tsx`
- Added **TypeAnimation** typewriter that cycles through:
  `"Senior Software Engineer"` → `"TypeScript Expert"` → `"Full-Stack Developer"` → `"Open Source Contributor"`
- Added a **"Read Blog"** button alongside the existing CTA buttons

### 2. `src/components/ProjectsSection.tsx`
- Added **category filter bar**: `All | Full-Stack | Frontend | AI / Tools`
- Added **Live 🟢 badge** on deployed projects
- Added **🔒 Private badge** on private repos (`ftpl`, `bl`)
- Links (GitHub + Live Demo) are now **always visible** — no longer hidden behind hover
- Added two new projects: **Interactive Kanban Board** and **TypeScript AI Chat**
- Each project card now shows its category tag

### 3. `src/AppRouter.tsx`
- Added `/blog` route → `BlogListPage`
- Added `/blog/:slug` route → `BlogPostPage`

### 4. `src/components/Header.tsx`
- Added **Blog** link to the nav (uses `react-router-dom` `<Link>` for client-side routing)

### 5. `vite.config.ts`
- Added `@mdx-js/rollup` plugin with frontmatter support for blog posts

### 6. New Files Created
| File | Description |
|---|---|
| `src/pages/BlogListPage.tsx` | Blog index page at `/blog` |
| `src/pages/BlogPostPage.tsx` | Individual post page at `/blog/:slug` |
| `src/posts/typescript-tips.mdx` | Pre-written blog post: "5 TypeScript Tips Every Developer Should Know" |
| `src/posts/cloudflare-workers-ai.mdx` | Pre-written blog post: "Building a Free AI Chatbot with Cloudflare Workers AI" |

---

## Next Steps for an Agent to Complete

### Step 1: Install Dependencies (USER must run — no network in sandbox)
```bash
cd /Users/Apple/projects/portfolio
npm install react-type-animation @mdx-js/rollup gray-matter remark-frontmatter remark-mdx-frontmatter @tailwindcss/typography
```

### Step 2: Verify Build
```bash
npm run build
```
Fix any TypeScript errors before proceeding.

### Step 3: Update Project Live URLs
Once kanban-board and ai-chat-interface are deployed to Cloudflare Pages, update the placeholder URLs in `src/components/ProjectsSection.tsx`:
- `"Interactive Kanban Board"` → set real `liveUrl` and `githubUrl`
- `"TypeScript AI Chat"` → set real `liveUrl` and `githubUrl`

### Step 4: Push to Vercel
```bash
git add .
git commit -m "feat: add blog section, typewriter hero, upgraded project cards with filters"
git push
```
Vercel will automatically build and deploy.

---

## Future Enhancements
- **More blog posts** — add new `.mdx` files to `src/posts/` and register them in `BlogListPage.tsx` and `BlogPostPage.tsx`
- **Blog search** — add a search bar to filter blog posts by title/tag
- **Dark/light toggle** — portfolio is currently dark-only
- **Open Graph meta tags** — add per-page SEO meta for better social sharing
- **GitHub activity section** — embed a live GitHub contribution graph
