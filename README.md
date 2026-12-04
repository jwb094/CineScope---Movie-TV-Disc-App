# CineScope – Movie & TV Discovery Application

CineScope is a responsive movie and TV discovery application built with React and powered by [The Movie Database (TMDB) API](https://www.themoviedb.org/documentation/api).

The application allows users to discover popular movies and television shows, search across both media types, explore detailed information, and maintain a personal watchlist.

## Features

### Movie Discovery
- Browse popular movies using data from TMDB.
- Filter movies by genre.
- Filter movies by minimum rating.
- View movie details, including overview, genres, production companies, cast and reviews.

### TV Show Discovery
- Browse popular television shows.
- Filter TV shows by genre.
- Filter TV shows by minimum rating.
- View TV show details, including overview, genres, creators, status, production companies, seasons, cast and reviews.

### Search
- Search for movies and television shows using a unified search.
- Display results for both media types.
- Navigate through paginated search results.

### Watchlist
- Add and remove movies and TV shows from a personal watchlist.
- Persist watchlist data using browser localStorage.
- Clear the entire watchlist with a confirmation prompt.

### User Interface
- Responsive layouts for different screen sizes.
- Navigation with mobile menu support.
- Reusable movie and TV show cards.
- Skeleton loading components.
- Review carousel.
- Responsive pagination.

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Component-based user interface |
| JavaScript (ES6+) | Application logic |
| Vite 8 | Development server and build tooling |
| Tailwind CSS 4 | Styling and responsive layouts |
| React Router 7 | Application routing |
| React Context API | Shared watchlist state |
| React useReducer | Watchlist state management |
| React Hooks | State and reusable application logic |
| Lucide React | Icons |
| Oxlint | Code linting |
| TMDB API | Movie and TV show data |
| localStorage | Persistent browser-side watchlist storage |

## Project Structure

```text
src/
├── App.jsx
├── main.jsx
├── index.css
├── assets/
├── components/
│   ├── README.md
│   ├── cast/
│   ├── common/
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── Pagination.jsx
│   │   ├── ReviewCarousel.jsx
│   │   ├── SkeletonCard.jsx
│   │   ├── SkeletonGrid.jsx
│   │   └── WatchlistButton.jsx
│   ├── movies/
│   │   ├── MovieCard.jsx
│   │   └── MovieDetails.jsx
│   ├── tv/
│   │   ├── TVCard.jsx
│   │   └── TVDetails.jsx
│   └── watchlist/
├── context/
│   ├── README.md
│   └── WatchlistContext.jsx
├── hooks/
│   ├── README.md
│   └── useWatchlist.js
├── pages/
│   ├── About.jsx
│   ├── Home.jsx
│   ├── MoviePage.jsx
│   ├── Search.jsx
│   ├── TVPage.jsx
│   ├── TVShows.jsx
│   └── Watchlist.jsx
├── reducers/
│   ├── README.md
│   └── watchlistReducer.js
├── services/
│   └── tmdb.js
├── styles/
│   └── global.css
└── utils/
    ├── README.md
    └── date.js
```

### Directory Responsibilities

- `components/` – Reusable UI components organised by feature.
- `components/common/` – Shared components, including navigation, pagination, loading placeholders and reviews.
- `components/movies/` – Movie-specific cards and detail components.
- `components/tv/` – TV-specific cards and detail components.
- `components/cast/` – Components related to cast information.
- `components/watchlist/` – Watchlist-specific components.
- `context/` – React Context for shared watchlist state.
- `hooks/` – Custom React hooks.
- `pages/` – Application pages and route-level views.
- `reducers/` – Reducer logic for managing watchlist state.
- `services/` – TMDB API configuration and request functions.
- `styles/` – Global application styles.
- `utils/` – Shared utility functions.
- `assets/` – Static application assets.

`App.jsx` provides the main application structure and routing, while `main.jsx` is the React entry point.

## Getting Started

### Prerequisites

Before running the application, ensure you have installed:

- [Node.js](https://nodejs.org/) v22.12.0 or later (Node.js v22.16.0 used during development).
- npm v11.12.0 (included with Node.js).
- A TMDB account and API Read Access Token.

### Installation

1. Clone the repository:

```bash
git clone https://github.com/jwb094/CineScope---Movie-TV-Disc-App
```

2. Navigate into the project directory:

```bash
cd CineScope-Movie-TV-Discovery-Application
```

3. Install dependencies:

```bash
npm install
```

### Environment Configuration

Create a `.env` file in the project root.

Copy the contents of `.env.example` into your new `.env` file:

```env
VITE_TMDB_ACCESS_TOKEN=your_tmdb_access_token
```

Replace `your_tmdb_access_token` with your own TMDB API Read Access Token.

The application uses this environment variable to authenticate requests to the TMDB API.

**Important:** Vite exposes environment variables prefixed with `VITE_` to client-side code. Consequently, this token is accessible in the browser and should not be considered a confidential server-side secret. A backend API proxy would be a suitable future improvement if the token needs to be kept private.

### Running the Application

Start the development server:

```bash
npm run dev
```

Vite will provide a local development URL in the terminal, usually:

```text
http://localhost:5173
```

Open the displayed URL in your browser.

## Available Scripts

The following scripts are configured in `package.json`:

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Creates an optimised production build. |
| `npm run lint` | Runs Oxlint to check the codebase. |
| `npm run preview` | Locally previews the production build. |

To check the production build:

```bash
npm run build
```

To run the linter:

```bash
npm run lint
```

To preview the production build:

```bash
npm run preview
```

## TMDB API Integration

CineScope uses the TMDB API to retrieve movie and television data.

API configuration and request handling are centralised in:

```text
src/services/tmdb.js
```

The service uses the TMDB API v3 base URL:

```text
https://api.themoviedb.org/3
```

Requests are authenticated using a Bearer token supplied through the `VITE_TMDB_ACCESS_TOKEN` environment variable.

The shared request helper handles API requests, checks HTTP responses and supports request cancellation through `AbortController`.

The service provides functions for:

- Retrieving popular movies and TV shows.
- Retrieving movie and TV genres.
- Filtering movies and TV shows.
- Retrieving movie and TV details.
- Retrieving cast information.
- Retrieving reviews.
- Searching across movies and TV shows.

For more information, visit the [TMDB API documentation](https://developer.themoviedb.org/docs).

## State Management

The watchlist uses React Context and the `useReducer` hook to manage shared application state.

The implementation is organised across:

- `context/WatchlistContext.jsx` – Provides shared watchlist state.
- `reducers/watchlistReducer.js` – Handles watchlist state updates.
- `hooks/useWatchlist.js` – Provides a reusable hook for accessing watchlist functionality.

Watchlist data is persisted in browser localStorage, allowing users to retain their selections between visits using the same browser.

## Testing and Validation

The application has undergone manual functional checks and responsive layout reviews during development.

### Responsive Testing

The following viewport sizes were used for responsive reviews:

| Device category | Viewport | Status |
|---|---|---|
| Mobile | 375 × 812 | Core pages tested |
| Tablet | 768 × 1024 | Pending |
| Desktop | 1440 × 900 | Pending |

Mobile testing was completed successfully for the Home, Search, TV Shows, Movie Details and TV Details pages.

The Watchlist page still requires a final mobile viewport check.

### Code Quality and Build

The project includes Oxlint for static code analysis and Vite for production builds.

Run the following commands to check the project:

```bash
npm run lint
npm run build
```

There is currently no dedicated automated test script configured in `package.json`.

## Future Improvements

Potential areas for further development include:

- Introduce a backend API proxy to protect the TMDB access token.
- Add automated component and integration tests.
- Complete tablet and desktop responsive testing.
- Improve error handling and API failure feedback.
- Explore additional discovery and filtering functionality.

## Acknowledgements

Movie and television data is provided by [The Movie Database (TMDB)](https://www.themoviedb.org/).

This product uses the TMDB API but is not endorsed or certified by TMDB.

TMDB attribution and logo usage should follow the [TMDB branding guidelines](https://www.themoviedb.org/about/logos-attribution).