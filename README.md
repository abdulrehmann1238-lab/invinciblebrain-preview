# Invincible Brain — Preview Prototype

A frontend-only multi-page website prototype for **Invincible Brain**, exploring neuroscience, brain health, cognitive performance, and human potential.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite 6**
- **Tailwind CSS**
- **React Router v6**
- **Framer Motion** + **Lucide React**

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Netlify

This repository includes a pre-configured `netlify.toml` with:
- Build command: `npm run build`
- Publish directory: `dist`
- Node.js version: `20`
- SPA `/* -> /index.html 200` fallback for React Router routes
- Security and static asset caching headers

Import the repository directly in Netlify and deploy with default detected settings.
