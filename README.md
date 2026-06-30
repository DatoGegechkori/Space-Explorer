# Space Explorer 🚀

A React single-page app for exploring space: NASA's daily astronomy pictures, a searchable image
archive, and a feed of real upcoming rocket launches. Built as a university React assignment.

## Live demo

> _Add your deployed link here once published, e.g. `https://your-site.netlify.app`_

## Features

- **4 pages** — Home, Gallery, Launches, Favorites — connected with React Router
- **Two live external APIs**, called with Axios:
  - [NASA APOD API](https://api.nasa.gov/) — Astronomy Picture of the Day, single date or date range
  - [The Space Devs Launch Library](https://thespacedevs.com/llapi) — upcoming real rocket launches
- **localStorage** — saved favorite images persist across browser sessions
- **sessionStorage** — gallery date filters and launch filters persist for the current tab session
- **Dark / Light theme toggle**, remembered via localStorage
- **Georgian / English language toggle** (full UI translation)
- **Modal dialogs** with focus handling, escape-to-close, and animations
- **Animations** throughout: staggered card entrances, hero motion, loading spinner, modal transitions
- **Fully responsive** — tested down to 320px mobile width up through desktop
- Built entirely with **functional components and hooks** (`useState`, `useEffect`, `useContext`,
  `useCallback`, `useMemo`, plus custom hooks)

## Tools & technologies

- [React 19](https://react.dev/) (functional components + hooks)
- [Vite](https://vite.dev/) — build tool / dev server
- [React Router v7](https://reactrouter.com/) — client-side routing
- [Axios](https://axios-http.com/) — API requests
- [Sass/SCSS](https://sass-lang.com/) — styling, with CSS custom properties for theming
- Browser `localStorage` / `sessionStorage` APIs — no backend or database

## Project structure

```
src/
  components/     reusable UI pieces (Navbar, Modal, Loader, cards, ...)
  context/        React Context providers (Theme, Language, Favorites)
  hooks/          custom hooks for consuming context
  i18n/           translation strings (English / Georgian)
  pages/          one file per route (Home, Gallery, Launches, Favorites, NotFound)
  services/       Axios API layer (spaceApi.js)
  styles/         global SCSS (variables, base reset, animations)
  App.jsx         router + context provider setup
  main.jsx        app entry point
```

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Add your NASA API key

The app works out of the box with NASA's public `DEMO_KEY`, but that key is shared by everyone
and gets rate-limited quickly. Get your own free key (instant, no approval needed) at
**https://api.nasa.gov**, then create a `.env` file in the project root:

```
VITE_NASA_API_KEY=your_key_here
```

(see `.env.example`)

### 3. Run the dev server

```bash
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

### 4. Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

## Deploying

This is a static Vite app, so it deploys to any static host (Netlify, Vercel, GitHub Pages, etc.).
For Netlify:

1. Push this repo to GitHub
2. Create a new Netlify site from the repo
3. Build command: `npm run build` — Publish directory: `dist`
4. Add an environment variable `VITE_NASA_API_KEY` in Netlify's site settings with your key

## Screenshots

## Screenshots

### Home (Dark, English)
![Home page dark mode English](./screenshots/Home_Dark_ENG.png)

### Home (Dark, Georgian)
![Home page dark mode Georgian](./screenshots/Home_Dark_GEO.png)

### Home (Light, Georgian)
![Home page light mode Georgian](./screenshots/Home_Light_GEO.png)

### Gallery
![Gallery page](./screenshots/Gallery.png)

### Gallery (Loading state)
![Gallery loading state](./screenshots/Gallety_Loading.png)

### Launches
![Launches page](./screenshots/Launches.png)

### Favorites
![Favorites page](./screenshots/Favorites.png)

## Notes

- The NASA APOD API occasionally rate-limits the shared `DEMO_KEY`; using a personal key (see
  above) avoids this.
- The Launch Library API is free and keyless but also rate-limited for anonymous use; if launch
  data fails to load, wait a minute and refresh.
