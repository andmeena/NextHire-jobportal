# Nexthire — interactive animated job portal

A single-page job board built with **React 18 + TypeScript + Vite**, with motion handled by
**Framer Motion**. No backend: the job data is seeded in `src/data/jobs.ts`, and saved roles plus
submitted applications persist in `localStorage`.

## Running it

```bash
cd job-portal
npm install
npm run dev
```

Vite prints a local URL (default `http://localhost:5173`) and opens it.

| Script              | What it does                                   |
| ------------------- | ---------------------------------------------- |
| `npm run dev`       | Dev server with hot reload                     |
| `npm run build`     | Typechecks, then builds to `dist/`             |
| `npm run preview`   | Serves the built `dist/` locally               |
| `npm run typecheck` | `tsc --noEmit`, no build                       |

Requires Node 18 or newer.

## What's in it

**Browsing and filtering**

- Search across role title, company, summary and tags
- Filter by location, employment type, work mode, experience level and minimum pay
- Sort by relevance (featured first), newest, or top pay
- Paged results with a "Load more" button, and an empty state that offers to clear filters

**Applying**

- Click any card to open a detail drawer with responsibilities, requirements and perks
- A three-step apply wizard — details, experience, review — with per-step validation
- Submitted applications are tracked on their own tab with a status pill

**Shortlisting**

- Heart any role to save it; the nav badge and Saved tab update immediately
- Saves and applications survive a page reload

**Interface**

- Dark and light themes, remembered between visits
- Drifting aurora background, rotating hero headline, counting stat numbers
- Spring-animated layout shifts when results are filtered or re-sorted
- Skeleton shimmer on first load, toast notifications, keyboard support (Enter to open a card,
  Escape to close overlays)
- `prefers-reduced-motion` is respected throughout

## Layout

```
src/
  App.tsx                  Shell: nav, hero, tab panels, overlays
  main.tsx                 Entry point
  types.ts                 Job, Application, Filters and the filter option lists
  data/jobs.ts             14 seeded roles across 5 companies
  context/JobContext.tsx   All app state: filters, saves, applications, toasts
  lib/
    filterJobs.ts          Pure filter + sort + active-filter-count helpers
    validateApplication.ts Pure per-step form validation
  hooks/                   useLocalStorage, useTheme, useCountUp, useScrolled,
                           useLockBodyScroll, useEscapeKey
  components/              Navbar, Hero, SearchBar, FilterPanel, JobList, JobCard,
                           JobDetailDrawer, ApplyModal, SavedPanel, ApplicationsPanel,
                           CompanyMarquee, Toasts, SkeletonList, Reveal, Aurora,
                           ThemeToggle, Icons, Footer
  styles/global.css        Design tokens, both themes, every component's styling
```

The logic in `src/lib/` is deliberately free of React so it can be unit-tested directly — the
context and the apply wizard both call into it, so there's one source of truth for filtering
and for validation.

## Things worth knowing

- Salaries are in lakhs per annum (`salaryMin`/`salaryMax` are numbers like `32`, rendered as
  `₹32–48L`). Swap the formatting in `JobCard.tsx` and `JobDetailDrawer.tsx` for another currency.
- The first load shows skeletons for 900 ms on purpose, to stand in for a real fetch. The timer is
  in `JobContext.tsx` — drop it when you wire up an API.
- Company logos are glyphs plus a per-company accent colour, so there are no image assets to host.
- One deliberate note in `App.tsx`: the tab panels are keyed but **not** wrapped in
  `AnimatePresence`. The panels contain their own `AnimatePresence mode="popLayout"`, and nesting
  the two can leave the outgoing panel waiting on children that never finish exiting, which stalls
  the tab switch. Keep it as it is unless you restructure the inner presence trees.

## Adding a job

Append an entry to `JOBS` in `src/data/jobs.ts`. The `Job` type in `src/types.ts` lists every field;
locations and the company strip derive themselves from the data, so nothing else needs touching.
