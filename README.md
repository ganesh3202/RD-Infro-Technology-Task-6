#  LeftoverAI

**LeftoverAI** is a sleek, AI-flavored recipe discovery web app that helps you figure out what to cook using the ingredients you already have in your fridge. Punch in your leftovers, and the app scores recipes by how well they match, explains *why* each one is a good fit, estimates nutrition, and helps you plan meals and shop for what's missing.

Built with React 19, Vite, Tailwind CSS v4, Framer Motion, and a dash of Three.js for a premium, animated "AI startup" aesthetic.

---

##  Features

- **AI Leftover Matching** — Enter the ingredients you have on hand and get a match percentage, confidence score, and a plain-English explanation of why a recipe fits (`src/utils/aiEngine.js`).
- **Recipe Search & Discovery** — Pulls live recipes from [TheMealDB](https://www.themealdb.com/api.php), ranking results by how many of your leftovers each recipe uses.
- **Trending & Surprise Me** — A rotating set of trending recipes on the homepage, plus a "Surprise Me" button that fetches a random recipe.
- **Simulated Nutrition Info** — Deterministic (seeded) calorie/protein/carb/fat/fiber/sugar estimates per recipe.
- **Favorites** — Save recipes you love for quick access later.
- **Meal Planner** — Drag recipes into a Monday–Sunday / Breakfast–Lunch–Dinner grid and see aggregated macro totals for your planned week.
- **Shopping List** — Auto-add a recipe's missing ingredients to a shopping list, check items off, and export the list as a `.txt` file.
- **Recent Searches** — Quickly re-run a past leftover search.
- **Light/Dark Theme** — Persisted via context + local storage.
- **Persistent State** — Leftovers, favorites, shopping list, meal plan, and recent searches all persist in `localStorage`.
- **Polished UI/UX** — Glassmorphism panels, gradient ambient glows, Framer Motion transitions, and a procedurally animated 3D food scene (tomato, egg, etc.) built with `@react-three/fiber` + `@react-three/drei`.

---

##  Tech Stack

| Category | Libraries |
|---|---|
| Framework | React 19, Vite 8 |
| Routing | React Router v7 |
| Styling | Tailwind CSS v4, PostCSS, Autoprefixer |
| Animation | Framer Motion, GSAP, Lenis (smooth scroll) |
| 3D | Three.js, @react-three/fiber, @react-three/drei |
| Data | Axios, TheMealDB public API |
| UX Extras | react-hot-toast, react-icons, react-countup, react-intersection-observer, swiper, lottie-react, qrcode |
| Linting | Oxlint |

---

##  Project Structure

```
food_web/
├── src/
│   ├── components/
│   │   ├── 3d/
│   │   │   ├── ParallaxImageDeck.jsx   # Parallax hero image stack
│   │   │   └── Scene3D.jsx             # Procedural animated 3D food models
│   │   ├── AiRecommendation.jsx        # Highlights the best AI-matched recipe with a "typing" effect
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx                  # Auto-hiding nav bar + theme toggle
│   │   ├── RecipeCard.jsx
│   │   ├── RecipeDetailsModal.jsx      # Full recipe modal (ingredients, steps, nutrition, video)
│   │   └── SearchSection.jsx           # Leftover ingredient chip input + search
│   ├── context/
│   │   ├── RecipeContext.jsx           # Global state: recipes, favorites, shopping list, meal planner
│   │   └── ThemeContext.jsx            # Light/dark mode
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Favorites.jsx
│   │   ├── MealPlanner.jsx
│   │   ├── ShoppingList.jsx
│   │   └── About.jsx
│   ├── utils/
│   │   └── aiEngine.js                 # Matching % + nutrition simulation logic
│   ├── App.jsx
│   └── main.jsx
├── public/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

---

##  Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
cd food_web
npm install
```

### Run in development

```bash
npm run dev
```

The app will be available at the local Vite dev URL (typically `http://localhost:5173`).

### Build for production

```bash
npm run build
```

Output is generated in `dist/`.

### Preview the production build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

---

##  External API

This project uses the free [TheMealDB API](https://www.themealdb.com/api.php) (test key `1`) for:
- Recipe categories (`categories.php`)
- Random/trending recipes (`random.php`)
- Filtering by ingredient (`filter.php?i=`)
- Full recipe lookups (`lookup.php?i=`)

No API key or `.env` file is required, since the app uses the public test endpoint. Note that `matchPercentage`, `confidenceScore`, and nutrition figures are computed client-side (`aiEngine.js`) rather than sourced from a real nutrition database or ML model — they're a deterministic simulation designed to *feel* like an AI recommendation engine.

---

## 📝 Notes

- All user data (leftovers, favorites, shopping list, meal plan, recent searches) is stored in the browser's `localStorage` — there is no backend or database, so data is per-browser and not synced across devices.
- The `dist/` folder in this repository is a pre-built output and can be regenerated at any time with `npm run build`.
