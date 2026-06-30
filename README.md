# Space Explorer

A React single-page app for exploring space: NASA's daily astronomy pictures, a searchable image archive, and a feed of real upcoming rocket launches. Built as a university React assignment.

---

## Live Demo

space-explorer-gege.netlify.app
---

## Features

* **4 pages** — Home, Gallery, Launches, Favorites — connected with React Router
* **Two live external APIs**, called with Axios:

  * [NASA APOD API](https://api.nasa.gov/) — Astronomy Picture of the Day, single date or date range
  * [The Space Devs Launch Library](https://thespacedevs.com/llapi) — upcoming real rocket launches
* **localStorage** — saved favorite images persist across browser sessions
* **sessionStorage** — gallery date filters and launch filters persist for the current tab session
* **Dark / Light theme toggle**, remembered via localStorage
* **Georgian / English language toggle** with full UI translation
* **Modal dialogs** with focus handling, escape-to-close, and animations
* **Animations** throughout:

  * staggered card entrances
  * hero motion
  * loading spinner
  * modal transitions
* **Fully responsive** — tested from 320px mobile width up to desktop
* Built entirely with **functional components and hooks**:

  * `useState`
  * `useEffect`
  * `useContext`
  * `useCallback`
  * `useMemo`
  * custom hooks

---

## Tools & Technologies

* [React 19](https://react.dev/) — functional components + hooks
* [Vite](https://vite.dev/) — build tool and dev server
* [React Router v7](https://reactrouter.com/) — client-side routing
* [Axios](https://axios-http.com/) — API requests
* [Sass / SCSS](https://sass-lang.com/) — styling and theming
* Browser `localStorage` and `sessionStorage` APIs

---

## Project Structure

```bash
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

---

# Getting Started

## 1. Install Dependencies

```bash
npm install
```

---

## 2. Add Your NASA API Key

The app works out of the box with NASA's public `DEMO_KEY`, but that key is shared by everyone and gets rate-limited quickly.

Get your own free API key at:

`https://api.nasa.gov`

Then create a `.env` file in the project root:

```env
VITE_NASA_API_KEY=your_key_here
```

See `.env.example` for reference.

---

## 3. Run the Development Server

```bash
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

---

## 4. Build for Production

```bash
npm run build
npm run preview
```

---

# Deploying

This is a static Vite application, so it can be deployed on platforms like:

* Netlify
* Vercel
* GitHub Pages

### Netlify Deployment Steps

1. Push the repository to GitHub
2. Create a new Netlify site from the repository
3. Set:

   * Build command: `npm run build`
   * Publish directory: `dist`
4. Add the environment variable:

```env
VITE_NASA_API_KEY=your_key_here
```

---

# Screenshots

## Home — Dark Mode (English)

![Home page dark mode English](./screenshots/Home_Dark_ENG.png)

---

## Home — Dark Mode (Georgian)

![Home page dark mode Georgian](./screenshots/Home_Dark_GEO.png)

---

## Home — Light Mode (Georgian)

![Home page light mode Georgian](./screenshots/Home_Light_GEO.png)

---

## Gallery

![Gallery page](./screenshots/Gallery.png)

---

## Gallery — Loading State

![Gallery loading state](./screenshots/Gallery_Loading.png)

---

## Launches

![Launches page](./screenshots/Launches.png)

---

## Favorites

![Favorites page](./screenshots/Favorites.png)

---

# Notes

* The NASA APOD API may occasionally rate-limit the shared `DEMO_KEY`. Using a personal API key avoids this issue.
* The Launch Library API is free and keyless but can also become rate-limited during heavy usage. If launch data fails to load, wait a minute and refresh the page.
