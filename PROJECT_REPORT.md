# WAYPOINT — Project Report

**From Travel Ideas to Real Adventures**
A free, offline-first travel planning web app for exploring Pakistan's northern valleys.

---

## 1. Overview

WAYPOINT helps travellers go from a vague idea ("somewhere in the mountains") to a realistic,
day-by-day trip plan. It works out the traveller's style with an **Adventure DNA** quiz, matches them
to Pakistani destinations, builds an editable itinerary, and then checks that plan for problems:
overpacked days, unrealistic travel times, budget overruns and bad weather.

The whole app runs in the browser. There is no backend, no login server, no database and no paid API,
so it costs nothing to host and keeps working without an internet connection once loaded.

| Item | Detail |
|---|---|
| Type | Single-page web application (SPA) |
| Focus | Domestic travel in Pakistan (Swat, Hunza, Skardu, Naran & Kaghan, Chitral) |
| Currency | Pakistani Rupees (Rs.) |
| Data storage | Browser LocalStorage |
| Hosting | Cloudflare Pages (free static hosting) |
| Running cost | Rs. 0 — no API keys, billing, or credit card needed |

---

## 2. Problem Statement

Planning a trip to Pakistan's northern areas usually means scattered research across blogs, social
media and word of mouth. Common problems:

- Itineraries that squeeze too much into one day and ignore mountain travel times.
- Budgets that are blown by transport, stays and activities that weren't added up in advance.
- No backup plan when rain, snow or a landslide closes a road (e.g. the Kalam road).
- Group trips where people want different things and nobody can agree.
- Forgetting essentials for cold, high-altitude destinations.

WAYPOINT brings all of these into one tool, using simple, transparent, rule-based logic.

---

## 3. Objectives

1. Recommend destinations that fit a traveller's personality, budget and group.
2. Let users build and edit a day-by-day itinerary with costs in Rs.
3. Automatically detect unrealistic plans and suggest fixes.
4. Simulate "what if" changes (budget, days, group size, weather) before committing.
5. Provide one-click backup plans for bad weather, road closures and fatigue.
6. Support group decisions, expense splitting and packing.
7. Run completely free, with all user data saved locally in the browser.

---

## 4. Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| UI framework | React 18 | Component-based interface |
| Build tool | Vite 7 | Fast dev server and production build |
| Routing | React Router 7 | Client-side page navigation |
| Styling | Tailwind CSS 3 | Utility-first styling and custom theme |
| Animation | Framer Motion | Page and card animations |
| Charts | Recharts | Budget and expense charts |
| Icons | Lucide React | Interface icons |
| Persistence | LocalStorage | Saves trips, preferences and memories |
| Data | Local JS datasets | Destinations, activities, culture guides |
| Logic | Plain JavaScript rule engines | Chaos detection, simulation, matching |
| Hosting | Cloudflare Pages | Free static hosting |

All dependencies are free, open-source packages.

---

## 5. System Architecture

```
┌────────────────────────────── Browser ──────────────────────────────┐
│                                                                      │
│   Pages (src/pages)  ──uses──▶  WaypointContext (global state)       │
│        ▲                             │            │                  │
│        │                             ▼            ▼                  │
│   Components            Rule engines (src/utils)  LocalStorage       │
│   (src/components)      • chaosEngine             (waypoint_app_     │
│                         • simulationEngine          state_v1)        │
│                         • companionEngines                           │
│                                   ▲                                  │
│                                   │                                  │
│                         Local datasets (src/data)                    │
│                         • waypointData • companionData               │
└──────────────────────────────────────────────────────────────────────┘
                 Served as static files from Cloudflare Pages
```

- **WaypointContext** holds the whole app state (trips, active trip, DNA answers, group, packing,
  expenses, memories) and exposes actions such as `createTrip`, `addActivity` and `switchToPlanB`.
- Every state change is written to LocalStorage automatically, and restored on page load.
- Rule engines are pure functions: they take a trip and return scores, warnings or a modified plan.

### Folder structure

```
waypoint-main/
├── index.html
├── package.json
├── public/images/          # Destination photos
└── src/
    ├── App.jsx             # Routes
    ├── main.jsx            # Entry point
    ├── index.css           # Tailwind + theme
    ├── components/         # AppShell, AuthModal, Illustrations, dialogs
    ├── context/            # WaypointContext (state + LocalStorage)
    ├── data/               # Destinations, trips, Plan B, culture guides
    ├── pages/              # 19 feature pages
    └── utils/              # Chaos, simulation and companion engines
```

---

## 6. Features

### Planning
| Feature | Route | What it does |
|---|---|---|
| Landing page | `/` | Introduction, starter journeys, entry to the demo |
| Adventure DNA | `/dna` | 5-question quiz producing a travel archetype (e.g. "The Thrill Seeker") and trait scores |
| My Trips | `/app/trips` | Create, switch, load and delete trips |
| Trip Dashboard | `/app/dashboard` | Trip summary, budget, health score, readiness, interactive valley map |
| Itinerary Builder | `/app/itinerary` | Add, remove, reorder and move activities between days; edit costs |
| Destination Match | `/app/discover` | Ranks Pakistani destinations against the user's DNA, budget and group |

### Smart planning (rule-based)
| Feature | Route | What it does |
|---|---|---|
| Chaos Detector | `/app/chaos` | Scores trip health out of 100; flags overpacked days, tight transit, budget overruns; one-click auto-fix |
| What If Simulator | `/app/simulator` | Tests changes in budget, days, travellers and weather (rain, snow, fog) and shows the cost difference |
| Plan B Generator | `/app/plan-b` | Swaps in ready-made alternatives for mountain rain, Kalam road closure or a slow recovery day; restore original anytime |
| Surprise Me | `/app/surprise` | Suggests hidden gems, food stops and viewpoints by destination, time and budget |

### Group travel
| Feature | Route | What it does |
|---|---|---|
| Group Decision Arena | `/app/group` | Members vote love / maybe / skip on suggestions; builds a consensus itinerary |
| Travel Compatibility | `/app/compatibility` | Compares group members' interests, pace and budget; highlights conflicts and compromises |
| Expense Splitter | `/app/expenses` | Logs shared costs and calculates who owes whom |

### Travel essentials
| Feature | Route | What it does |
|---|---|---|
| Packing Assistant | `/app/packing` | Generates a packing list from destination, activities and weather |
| Travel Readiness | `/app/readiness` | Readiness score from bookings, documents and packing progress |
| Culture Guide | `/app/culture` | Customs, etiquette, Urdu/Pashto phrases and local food for the destination |
| Adventure Passport | `/app/passport` | Offline trip notes and emergency contacts (Rescue 1122, Police 15) |

### Memories
| Feature | Route | What it does |
|---|---|---|
| Memory Lane | `/app/memories` | Photos, journal entries, stamps and highlights per trip |
| Trip Timeline | `/app/timeline` | 8-step journey from "idea created" to "memories collected" |

---

## 7. Core Logic

### 7.1 Chaos Detector (`src/utils/chaosEngine.js`)
Starts each trip at 100 and deducts points for:
- overpacked days (too many activities),
- activities whose times overlap,
- zero or too-tight transit time between zones,
- days that leave almost no downtime,
- estimated total cost exceeding the budget.

It returns a score, a list of issues with suggested fixes, and an `autoFixItinerary` function that
rebalances overloaded days.

### 7.2 Travel-Time Reality Check (`src/utils/companionEngines.js`)
A distance/time table between Swat zones (e.g. Mingora → Malam Jabba ≈ 40 km / 75 min,
Madyan → Kalam ≈ 45 km / 90 min) is compared with the transit time the user planned, and
unrealistic hops are flagged.

### 7.3 What If Simulator (`src/utils/simulationEngine.js`)
Applies the user's changes to a copy of the trip:
- shorter trips drop later days; longer trips add relaxed bonus stops,
- budget cuts replace expensive activities with cheaper equivalents,
- weather rules swap exposed activities (chairlift, jeep safari, ridge photography) for indoor or
  lower-valley options,
- group size scales per-person costs.

The result can be applied to the real trip with one click.

### 7.4 Destination Match
Each destination in `companionData.js` lists matching personalities, interests, budget tier and
suitable group types. Destinations are scored against the user's Adventure DNA and ranked.

### 7.5 Expense Splitter
Totals each person's payments and share of each expense, then calculates net balances and the
smallest set of transfers needed to settle up (greedy matching of debtors to creditors).

---

## 8. Data Persistence

- All state is stored under one LocalStorage key: `waypoint_app_state_v1`.
- Saved automatically whenever anything changes; restored when the page loads.
- **Safe loading:** invalid JSON, missing fields, wrong data types, or a missing active trip are
  handled gracefully. Bad entries are dropped and defaults are used instead of crashing.
- Older saved trips that point to renamed image files are remapped automatically.
- If the browser blocks storage (e.g. strict privacy mode), the app still runs in memory.
- "Reset demo data" in the sidebar restores the default Swat Valley demo workspace.

> Data stays on the user's own device. It is not synced between browsers or devices.

---

## 9. Pakistan Localization

- Default demo trip: **Swat Valley Adventure** (5 days, Rs. 30,000 budget): Mingora bazaar,
  Swat Museum & Butkara Stupa, Malam Jabba, Kalam, Ushu Forest, Mahodand Lake, Madyan,
  Marghazar and Fizagat.
- Starter journeys: **Skardu & Deosai Starlight Pass** and a Kyoto international sample.
- Destination catalogue: Hunza, Skardu & Kachura, Naran & Kaghan, Swat & Malam Jabba,
  Chitral & Kalash Valleys.
- Food: chapli kabab, Kabuli pulao, Swat River trout, chapshuro, walnut cake, kahwa, doodh patti.
- Phrases: Assalam-o-Alaikum, Shukriya, Manana (Pashto), Bohat khoobsurat.
- Currency shown as **Rs.** with standard thousands separators (e.g. Rs. 28,500).
- Emergency numbers: Rescue **1122**, Police **15**.

---

## 10. Migration from Firebase

The project was cleaned of all Firebase and paid Google Cloud dependencies.

| Before | After |
|---|---|
| Firebase Hosting (`firebase.json`, `.firebaserc`, `.firebase/` cache) | Cloudflare Pages (free) |
| — | No Firebase SDK, Auth, Firestore, Functions, Gemini or Google Maps were in use; none remain |
| Basic LocalStorage loading | Hardened LocalStorage with validation and fallbacks |
| Manali / Ladakh (India) demo content, `en-IN` formatting, +91 / 112 numbers | Swat / Skardu (Pakistan) content, Rs. formatting, 1122 / 15 |
| `vite` installed only indirectly | `vite` declared in `devDependencies` |

The only remaining external resource is **Google Fonts** (free, no key or billing), used for the
app's typography.

---

## 11. Running the Project

**Requirements:** Node.js 20.19+ (Node 22 recommended; see `.nvmrc`).

```bash
npm install       # install dependencies
npm run dev       # start dev server at http://localhost:5173
npm run build     # production build into dist/
npm run preview   # preview the production build
```

---

## 12. Deployment (Cloudflare Pages)

1. Push the repository to GitHub.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → choose the repo.
3. Settings:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variables: none
4. Deploy. Deep links such as `/app/dashboard` work on refresh because Pages serves projects
   without a `404.html` as single-page apps.

---

## 13. Testing Summary

| Check | Result |
|---|---|
| `npm install` | Pass |
| `npm run build` | Pass (one non-blocking "large bundle" warning) |
| All 19 routes render | Pass, no console errors |
| Direct deep-link refresh | Pass |
| Create trip → reload → still there | Pass |
| Edit itinerary (cost + reorder) → reload → saved | Pass |
| Corrupt LocalStorage JSON | Falls back to demo, no crash |
| Legacy / partially invalid saved data | Loads safely, invalid entries dropped |
| Search for Firebase / Gemini / Maps / Indian content | None found |

---

## 14. Limitations

- Data is saved per browser; clearing browser data deletes saved trips.
- "Log In" is a local profile form, not real authentication.
- Costs, distances and travel times are illustrative planning estimates, not live prices or traffic.
- The valley map is an illustrated diagram, not a real geographic map.
- Some destination photos are generic mountain images rather than photos of the exact location.
- The JavaScript bundle is about 1 MB (≈ 283 KB gzipped); it could be split for faster first load.

---

## 15. Future Enhancements

- Optional cloud sync and real accounts using a free-tier backend.
- Real maps with Leaflet + OpenStreetMap.
- Free weather forecasts for live Plan B triggers.
- Export itinerary to PDF and share links for group members.
- More destinations: Neelum, Fairy Meadows, Kumrat, Murree, Gwadar, Lahore heritage trails.
- Urdu language interface.
- Installable PWA for full offline use on phones.
- Code-splitting to reduce the initial bundle size.

---

## 16. Conclusion

WAYPOINT turns travel planning for Pakistan's northern valleys into a guided, visual process:
discover your travel style, pick a destination, build a plan, stress-test it, and keep memories,
all in one place. With Firebase removed and everything running in the browser, the project is free
to host, needs no API keys or billing, and is ready to deploy on Cloudflare Pages.
