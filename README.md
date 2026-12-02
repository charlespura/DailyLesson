# Daily Lessons

A learning journal of software development lessons, built with **React + TypeScript + Vite + Tailwind CSS**.

- **Lessons**: Day 1 to Day 4 notes (SDLC, Agile & Scrum, Git & GitHub, Requirements Analysis), plus the Day 5 to 20 curriculum
- **Quizzes**: one question at a time, with optional per-question timers, keyboard shortcuts (A–D, Enter), a score, and an answer review
- **Labs**: class activities rebuilt as interactive demos (contact form, JS functions, responsive layout, login validation, JSON users, Palengke Kiosk CRUD)
- **My Journey**: a JDVP reflection form that autosaves and can be printed
- Progress tracking, dark mode, search and filters. Progress is saved in the browser (localStorage).

## Development

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check + production build to dist/
npm run preview   # preview the production build
```

## Deploying to GitHub Pages

`.github/workflows/deploy.yml` builds and deploys the site on every push to `main`.

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` (or run the workflow manually from the **Actions** tab).

The site will be at `https://<user>.github.io/<repo>/`. The app uses a relative base path and hash routing, so it works under any repository name and deep links survive a page refresh.

## Adding content

- Lessons and quizzes: `src/data/lessons.ts` (move a day from `upcoming` into `lessons`)
- Labs: `src/data/labs.ts` and a component in `src/labs/`, registered in `src/pages/LabPage.tsx`
