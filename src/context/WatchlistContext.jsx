import { createContext, useContext, useReducer, useEffect } from "react";

import { watchlistReducer, initialState } from "../reducers/watchlistReducer";

// Function to initialize the watchlist state from localStorage
function initializeWatchlist() {
  // Attempt to load the watchlist from localStorage
  try {
    // Retrieve the stored watchlist from localStorage
    const storedWatchlist = localStorage.getItem("watchlist");
    // If there's no stored watchlist, return the initial state
    if (storedWatchlist === null) {
      return initialState;
    }
    // Parse the stored watchlist and validate its structure
    const watchlist = JSON.parse(storedWatchlist);
    // Validate that the parsed watchlist is an array of objects with the expected properties
    // Check if the parsed watchlist is an array
    // check if every item is an object
    // check every item has an ID
    if (
      !Array.isArray(watchlist) ||
      !watchlist.every(
        (item) =>
          item !== null &&
          typeof item === "object" &&
          "id" in item &&
          typeof item.media_type === "string",
      )
    ) {
      throw new TypeError("Saved watchlist data is invalid.");
    }

    return { ...initialState, watchlist };
  } catch (error) {
    // If there's an error (e.g., JSON parsing error), log it and return the initial state
    console.error("Failed to load saved watchlist data:", error);
    return initialState;
  }
}

// Create a context for the watchlist state and dispatch function
export const WatchlistContext = createContext(undefined);

// WatchlistProvider component to wrap the application and provide the watchlist state and dispatch function
export function WatchlistProvider({ children }) {
  // Use useReducer to manage the watchlist state and dispatch function
  const [state, dispatch] = useReducer(
    watchlistReducer,
    initialState,
    initializeWatchlist,
  );

  // Save watchlist to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem("watchlist", JSON.stringify(state.watchlist));
    } catch (error) {
      console.error("Failed to save watchlist data:", error);
    }
  }, [state.watchlist]);

  return (
    <WatchlistContext.Provider value={{ state, dispatch }}>
      {children}
    </WatchlistContext.Provider>
  );
}

// Custom hook to use the WatchlistContext
export function useWatchlistContext() {
  const context = useContext(WatchlistContext);

  if (!context) {
    throw new Error(
      "useWatchlistContext must be used within a WatchlistProvider",
    );
  }

  return context;
}
