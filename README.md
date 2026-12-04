# CineScope – Movie & TV Discovery Application

CineScope is a responsive movie and TV show discovery application built with React. It allows users to explore popular movies and television shows, search for titles, view detailed information and manage a personal watchlist.

The application uses **The Movie Database (TMDB) API** to retrieve movie and television data.

## Features

### Movie discovery
- Browse popular movies.
- Filter movies by genre.
- Filter movies by minimum rating.
- View movie details, including genres, overview, production companies and cast.
- Browse user reviews.

### TV show discovery
- Browse popular TV shows.
- Filter TV shows by genre.
- Filter TV shows by minimum rating.
- View TV show details, including genres, creators, status, production companies, seasons and cast.
- Browse user reviews.

### Search
- Search for movies and TV shows using a single search interface.
- Display results for both media types.
- Navigate through paginated search results.
- Display loading skeletons while requests are being processed.
- Handle empty search results and API errors.

### Watchlist
- Add movies and TV shows to a personal watchlist.
- Remove individual titles from the watchlist.
- Persist watchlist data using browser local storage.
- Clear the entire watchlist with a confirmation prompt.

### Responsive design
- Mobile-first responsive layouts.
- Mobile navigation menu.
- Responsive movie and TV show grids.
- Adaptable page layouts for mobile, tablet and desktop.
- Responsive loading skeletons and review navigation.

## Technology stack

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| JavaScript (ES6+) | Application logic |
| Vite | Development server and build tooling |
| Tailwind CSS v4 | Responsive styling |
| React Router | Client-side navigation |
| React Context / useReducer | Shared application state |
| React Hooks | Component state and lifecycle management |
| TMDB API | Movie and TV show data |
| Local Storage | Watchlist persistence |

## Getting started

### Prerequisites

Before installing the application, ensure you have:

- Node.js installed.
- npm installed.
- A TMDB account and API key.

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

Navigate into the project directory:

```bash
cd cinescope
```

Replace `YOUR_REPOSITORY_URL` with your actual repository URL.

### 2. Install dependencies

```bash
npm install
```

### 3. Configure the TMDB API key

CineScope uses the TMDB API to retrieve movie and television information.

Create a `.env` file in the project root:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key
```

Replace `your_tmdb_api_key` with your own TMDB API key.

**Important:** Confirm that `VITE_TMDB_API_KEY` matches the environment variable name used in `src/services/tmdb.js`. If your service uses a different name, update the example accordingly.

Do not commit your actual `.env` file to Git.

### 4. Start the development server

```bash
npm run dev
```

Vite will provide a local development URL, usually:

```text
http://localhost:5173
```

Open the URL in your browser to use CineScope.

## Available scripts

The following are the standard Vite scripts. Check your `package.json` to confirm the exact scripts configured in your project.

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run preview` | Previews the production build locally |

To generate a production build:

```bash
npm run build
```

## Project structure

The following is an overview of the main application directories:

```text
cinescope/
│
├── public/
│
├── src/
│   │
│   ├── assets/
│   │
│   ├── components/
│   │   ├── common/
│   │   ├── movies/
│   │   └── tv/
│   │
│   ├── context/
│   │
│   ├── hooks/
│   │
│   ├── pages/
│   │
│   ├── services/
│   │   └── tmdb.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env
├── .gitignore
├── index.html
├── package.json
└── README.md
```

*This is a representative structure. Update it if your actual directory names or files differ.*

### Main directory responsibilities

| Directory | Responsibility |
|---|---|
| `components/common` | Shared components such as Navbar, Footer, Pagination, SkeletonGrid and ReviewCarousel |
| `components/movies` | Movie-related components, including MovieCard and MovieDetails |
| `components/tv` | TV-related components, including TVCard and TVDetails |
| `context` | Shared application state and context providers |
| `hooks` | Reusable custom React hooks, including watchlist functionality |
| `pages` | Main application pages such as Home, Search, TVShows and Watchlist |
| `services` | TMDB API requests and data retrieval |

## API integration

CineScope integrates with The Movie Database (TMDB) API to retrieve movie and television information.

API requests are organised in the TMDB service module, keeping external data retrieval separate from the page components.

The application uses API responses to display:

- Popular movies and TV shows.
- Movie and TV show search results.
- Genre information.
- Detailed movie and TV show information.
- Production companies.
- Cast and crew information.
- User reviews.

## State management

React state management is used to handle application data and user interactions.

- `useState` manages component-level state, including filters, search queries, pagination and loading states.
- `useEffect` handles API requests and synchronises component behaviour with state changes.
- React Context and `useReducer` manage shared application state.
- Custom hooks provide reusable functionality, including watchlist management.

The watchlist uses browser local storage to persist saved titles between page refreshes.

## Testing and responsive verification

The application has undergone manual responsive testing using Chrome DevTools.

| Viewport | Resolution | Status |
|---|---|---|
| Mobile | 375 × 812 | Passed |
| Tablet | 768 × 1024 | Pending |
| Desktop | 1440 × 900 | Pending |

Mobile testing covers:

- Navigation and page layout.
- Search form and results.
- Movie and TV show grids.
- Loading skeletons.
- Movie and TV details.
- Cast, seasons and reviews.
- Watchlist layout.
- Horizontal overflow.

Tablet and desktop testing should be completed before final release.

## Environment variables

The application requires a TMDB API key to retrieve external movie and television data.

| Variable | Description |
|---|---|
| `VITE_TMDB_API_KEY` | TMDB API key (confirm against the service implementation) |

Environment files containing API credentials should remain excluded from version control.

## Acknowledgements

Movie and television information is provided by [The Movie Database (TMDB)](https://www.themoviedb.org/).

This product uses the TMDB API but is not endorsed or certified by TMDB.

## Future improvements

Potential future enhancements include:

- Automated component and integration tests.
- Improved accessibility and keyboard navigation.
- Additional movie and TV show filtering options.
- Enhanced watchlist organisation.
- Further performance optimisation.
- Completion of tablet and desktop responsive testing.