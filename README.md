# Four Laban

Full-stack minimalist scrollytelling dessert website for **Four Laban (Opp. Mandi Manzil, Karunagappally)**, cleanly split into separate **`client/`** (frontend) and **`server/`** (backend) folders — with multi-page routing (`Home`, `Our Nature`, `Desserts`, `Store Location`) and strict **MVC architecture** inside both folders.

## Folder Structure

```text
four laban/
├── package.json                  # Convenience workspace scripts
├── client/                       # React + Vite + Tailwind + GSAP frontend
│   ├── public/
│   │   └── images/
│   │       ├── herosection/      # 96 original PNG sequence frames (kept untouched)
│   │       ├── herosection-webp/ # Optimized WebP frames (~4.5 MB total) for 60 FPS canvas scrubbing
│   │       └── *.jpg             # Brand logo & high-key studio dessert photos
│   └── src/
│       ├── assets/logo.jpeg
│       ├── models/               # dessertModel.js, natureModel.js, locationModel.js
│       ├── controllers/          # useScrollVideoController.js (canvas frame scrub), useDessertController.js
│       └── views/
│           ├── components/       # Navbar.jsx, Footer.jsx
│           ├── pages/            # HomePage, OurNaturePage, DessertsPage, StoreLocationPage
│           └── sections/         # HomeHeroSection, OurNatureSection, DessertsSection, StoreLocationSection
└── server/                       # Node.js + Express backend
    ├── .env.example
    └── src/
        ├── models/               # dessertModel.js, natureModel.js, locationModel.js
        ├── controllers/          # dessertController.js, natureController.js, locationController.js
        ├── routes/               # apiRoutes.js
        └── server.js
```

## Frontend Routes (`client/`)

- `/` — Home (96-frame canvas scroll-scrubbed bowl assembly + 6 scroll-driven feature text beats + quick-navigation cards)
- `/our-nature` — Our Nature (4 philosophy pillars)
- `/desserts` — Desserts (category filter pills + tasting-note modal)
- `/store-location` — Store Location (info card + embedded Google Map)

## API Endpoints (`server/`)

- `GET /api/health` — Server status check
- `GET /api/desserts` — All desserts and categories (supports `?category=Qashtouta|Kunafa Bowls|Twin Sauces`)
- `GET /api/desserts/:id` — Single dessert tasting note
- `GET /api/nature` — Brand philosophy pillars
- `GET /api/location` — Store metadata & hero scroll beats

## Running Locally

```bash
# Terminal 1 — Start backend API (http://localhost:5000)
npm run dev:server

# Terminal 2 — Start frontend Vite server (http://localhost:5173, proxies /api -> :5000)
npm run dev:client
```

## Production Build

```bash
# Builds client/dist and serves it through Express on port 5000 (with SPA fallback)
npm run build
npm start
```
