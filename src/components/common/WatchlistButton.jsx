import { useWatchlist } from "../../hooks/useWatchlist";

export default function WatchlistButton({ item, mediaType, title }) {
  const { watchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();
  const isInWatchlist = watchlist.some(
    (watchlistItem) =>
      watchlistItem.id === item.id &&
      watchlistItem.media_type === mediaType,
  );

  function handleWatchlistClick() {
    if (isInWatchlist) {
      removeFromWatchlist(item.id, mediaType);
    } else {
      addToWatchlist({ ...item, media_type: mediaType });
    }
  }

  return (
    <button
      type="button"
      aria-label={
        isInWatchlist
          ? `Remove ${title} from watchlist`
          : `Add ${title} to watchlist`
      }
      onClick={handleWatchlistClick}
      className="w-full rounded bg-blue-600 px-2 py-2 text-sm text-white transition-colors hover:bg-blue-700 sm:text-base"
    >
      {isInWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
    </button>
  );
}
