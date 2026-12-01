# Portfolio Website

Personal portfolio for [Martin Janev](https://martinjanev.github.io/portfolio-page/) — computer science student showcasing projects, research, and experience.

## Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 4

## Development

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Local dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build |
| `npm run lint` | ESLint |
| `npm run format` | Prettier write |

Pushing to `master` deploys to GitHub Pages via `.github/workflows/deploy.yml`.

## Updating content

Edit the data files under `src/components/data/`:

- `AboutData.ts` — bio and tech stack
- `ExperienceData.ts` — work and education
- `VolunteeringData.ts` — volunteering roles and one-off events
- `ResearchData.ts` — papers (commented-out entries are hidden until ready)
- `ProjectData.ts` — projects (`featured: true` shows a card, the rest go in a short list)
- `ContactData.ts` — email, CV and social links

Section layout and UI live under `src/components/sections/`.

## Deployment

The site is configured for GitHub Pages at `/portfolio-page` (see `vite.config.ts` `base`). Every push to `master` deploys automatically via GitHub Actions (`.github/workflows/deploy.yml`). To deploy manually:

```bash
npm run deploy
```
