# MeteoPulse Hub

A cross-platform mobile weather application built with **Expo SDK 54** and **React Native 0.76.0**, powered by the **Open-Meteo REST API**. MeteoPulse Hub uses a decoupled multi-screen stack and a single-fetch, parameter-passing data flow to keep navigation transitions instant and free of API key overhead.

---

## Architecture & Key Changes

- **Runtime & Framework:** **Expo SDK 54** with **React Native 0.76.0** pinned to prevent tree resolution conflicts inside virtualized list native modules.
- **Weather Data Layer:** **Open-Meteo REST API** for unauthenticated weather telemetry ingestion without API token validation latency.
- **Navigation & Gestures:** **React Native Gesture Handler** initialized at the top of `App.js` to keep gesture recognition off the JS thread during stack transitions.
- **Single-Fetch Data Flow:** `DashboardScreen` resolves location coordinates, fetches and normalizes telemetry once, and passes the resulting object via stack navigation `route.params` so secondary screens read directly from memory without extra network calls.

---

## Project Structure

```text
MeteoPulseHub/
├── App.js                  # Application entry point, gesture handler setup, and stack navigator
├── styles.js               # Centralized dark-mode design tokens and stylesheets
└── screens/
    ├── DashboardScreen.js  # Coordinate resolution, Open-Meteo ingestion, and main weather view
    ├── DetailsScreen.js    # Multi-variate weather metrics view reading route parameters
    └── SettingsScreen.js   # System preferences and configuration view
```

---

## Data Lifecycle

1. **Resolution:** `DashboardScreen` obtains spatial coordinates from device location or geocoding.
2. **Ingestion:** An asynchronous request fetches current weather parameters from Open-Meteo.
3. **Normalization:** Raw JSON is mapped into a structured JavaScript data object.
4. **Propagation:** The normalized object is passed down through navigation `route.params` when moving to secondary screens.
5. **Consumption:** `DetailsScreen` and `SettingsScreen` consume the passed data immediately from the navigation stack with zero extra fetch lag.

---

## Getting Started

### 1. Clean Environment & Install Dependencies

Run these steps in sequence from the project root to clear stale build artifacts and caches before installing:

```powershell
# 1. Remove build artifacts, lockfile, and .expo cache (Windows PowerShell)
Remove-Item -Recurse -Force node_modules, package-lock.json, .expo

# For Linux / macOS, use instead:
# rm -rf node_modules package-lock.json .expo

# 2. Force-clean npm cache
npm cache clean --force

# 3. Install dependencies with legacy peer resolution
npm install --legacy-peer-deps
```

### 2. Start the Dev Server

Launch Expo with a cleared bundler cache:

```bash
npx expo start --clear
```

---

## Design Tokens (`styles.js`)

MeteoPulse Hub uses a dark slate and sky-blue palette:

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `bgDark` | `#0F172A` | Primary application background canvas |
| `cardDark` | `#1E293B` | Card surfaces, modular cells, and grid boundaries |
| `Accent` | `#38BDF8` | Focus states, highlights, and informational callouts |
| `textPrimary` | `#F8FAFC` | Primary headings and high-contrast text |
| `textSecondary` | `#64748B` | Metadata, labels, and secondary descriptions |
| `Error` | `#EF4444` | Error states, alerts, and cache purge actions |

---

## Roadmap

- [ ] **Persistent Preferences:** Add local async storage so unit choices and app settings persist across restarts.
- [ ] **Global State Container:** Introduce lightweight global state management if telemetry needs grow beyond five stacked views.
- [ ] **Background Updates:** Schedule periodic background tasks to refresh weather data and trigger OS notifications.
