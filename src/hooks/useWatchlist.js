import { useWatchlistContext } from "../context/WatchlistContext";

// Custom hook to manage the watchlist state and dispatch actions
export function useWatchlist() {
  const { state, dispatch } = useWatchlistContext();
// Function to add an item to the watchlist
  function addToWatchlist(item) {
    dispatch({ type: "ADD_TO_WATCHLIST", payload: item });
  }
// Function to remove an item from the watchlist
  function removeFromWatchlist(id, mediaType) {
    dispatch({
      type: "REMOVE_FROM_WATCHLIST",
      payload: { id, media_type: mediaType },
    });
  }
// Function to clear the entire watchlist
  function clearWatchlist() {
    dispatch({ type: "CLEAR_WATCHLIST" });
  }
// Return the current watchlist state and the functions to modify it
  return {
    watchlist: state.watchlist,
    addToWatchlist,
    removeFromWatchlist,
    clearWatchlist,
  };
}

