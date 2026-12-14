# WAYPOINT

Pakistan-focused travel planning app built with React + Vite. It runs fully in the browser:

- **No backend, no Firebase, no paid APIs.** All trips, itineraries, Adventure DNA, group votes,
  packing lists, expenses and memories are saved in the browser's LocalStorage
  (key `waypoint_app_state_v1`).
- Destination data (Hunza, Skardu, Swat, Naran & Kaghan, Chitral and more) lives in
  `src/data/*.js` as local JSON-style datasets.
- Smart planning features (Chaos Detector, What If Simulator, Plan B, Destination Match,
  Packing Assistant, Expense Splitter) are rule-based JavaScript in `src/utils/`.
- Currency is shown in Pakistani Rupees (Rs.).

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
npm run preview  # serves the production build
```

## Deploy to Cloudflare Pages (free)

1. Push this folder to a GitHub/GitLab repository.
2. In Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Build settings:
   - Framework preset: **Vite** (or None)
   - Build command: `npm run build`
   - Build output directory: `dist`
4. No environment variables are required.

Client-side routes (e.g. `/app/dashboard`) work on refresh without extra config: the build
has no top-level `404.html`, so Cloudflare Pages serves it as a single-page app and falls back
to `index.html`. Don't add a `/* /index.html 200` rule to `_redirects`; Pages flags it as an
infinite loop and ignores it.
