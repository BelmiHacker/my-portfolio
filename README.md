# Belmiro Kayru — portfolio

A single-page portfolio built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4. It presents selected iOS and macOS work for software engineering roles.

## Run it locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Local changes do not update the public website.

## Where to make changes

| File | What it controls |
| --- | --- |
| `data/site.ts` | Name, role, bio facts, contact links, navigation, and visible skills |
| `data/projects.ts` | Project order, descriptions, tags, and images |
| `data/experience.ts` | Experience entries and their photos |
| `components/Hero.tsx` | First screen and its calls to action |
| `components/ProjectCard.tsx` | How each project is displayed |
| `components/Achievements.tsx` | The conference achievement and presentation photo |
| `components/About.tsx`, `components/Experience.tsx`, `components/Contact.tsx` | The remaining page sections |
| `app/page.tsx` | Section order on the homepage |
| `app/layout.tsx` | Document shell and search result metadata |
| `app/globals.css` | Global colors, fonts, and styles |
| `public/` | Images referenced by paths such as `/projects/nanti-showcase-16x9.webp` |

The page follows a simple data flow: an object in `data/projects.ts` is passed from `Work.tsx` to `ProjectCard.tsx`, which renders the card. To change a project, edit its data first. You normally do not need to duplicate card markup.

Each project has a `title`, `category`, `description`, `tags`, `image`, and `imageAlt`. Add `links` only when a real demo, repository, or case study is available. Keep descriptions specific and verifiable; an honest account of a technical decision is more useful than an invented impact number.

## A small learning path

1. **Start with data.** Change one project description in `data/projects.ts` and watch the page update during `npm run dev`.
2. **Follow the React props.** In `components/Work.tsx`, `projects.map(...)` sends each project to `ProjectCard`. The `Project` interface in `data/projects.ts` tells TypeScript which fields a card can use.
3. **Read the responsive styles.** A Tailwind class such as `sm:grid-cols-2` means two columns at the `sm` breakpoint and above. Without that prefix, the cards stay in one column on smaller screens.
4. **Trace an image.** The project data stores a path under `public/`. `next/image` loads it in `ProjectCard.tsx`; the parent has `relative` positioning so an image with `fill` has a box to occupy.

Try removing a required field from a project temporarily and run `npx tsc --noEmit`. The resulting error shows how TypeScript protects the connection between content and components. Restore the field afterward.

## Checks before publishing

```bash
npx tsc --noEmit
npm run lint
npm run build
```

`tsc` catches mismatches such as a component reading a profile field that no longer exists. ESLint catches code quality issues. The build checks whether Next.js can create a production site. In restricted local environments, Turbopack can be blocked from binding to a port; `npm run build -- --webpack` uses Next.js's documented Webpack fallback for a local build check.

## Publishing

Check changes with `git diff` and `git status`, commit the intended files, then push to the GitHub branch configured as Vercel's production branch. A connected Vercel project normally deploys that push automatically. Verify the deployment status and commit in **Vercel Dashboard → Project → Deployments → Production** before assuming the live URL has updated.

## Ideas for stronger project stories

For each featured project, collect a short demo or screenshots, the problem it solves, your specific contribution, one difficult engineering decision, and a real outcome or lesson. That material can later become a case study without changing the homepage structure.
