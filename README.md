# Midlands Bedrooms and Kitchens

Marketing site for Midlands Bedrooms and Kitchens — bespoke fitted wardrobes and kitchens in Leicester.

## Run locally in Cursor

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint |

## Project structure

```
├── public/          # Static assets (images, favicons, etc.)
├── scripts/         # Build and utility scripts
│   └── legacy/      # Archived static HTML/CSS/JS reference
├── src/
│   ├── app/         # Next.js App Router pages and global styles
│   ├── components/  # Page sections and interactive UI
│   └── lib/         # Gallery items, catalog data, and helpers
├── .env.example     # Environment variable template
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Stack

- [Next.js](https://nextjs.org/) 15 (App Router)
- React 19
- TypeScript
- Custom CSS (no Tailwind)
