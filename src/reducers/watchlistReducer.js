 export const initialState = {
   watchlist: [],
 };

export function watchlistReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_WATCHLIST":
      return {
         ...state,
         watchlist: state.watchlist.some(
           (item) =>
             item.id === action.payload.id &&
             item.media_type === action.payload.media_type
         )
          ? state.watchlist
           : [...state.watchlist, action.payload],
      };
    case "REMOVE_FROM_WATCHLIST":
      return {
        ...state,
        watchlist: state.watchlist.filter(
           (item) =>
             item.id !== action.payload.id ||
             item.media_type !== action.payload.media_type
        ),
      };
     case "CLEAR_WATCHLIST":
      return {
        ...state,
        watchlist: [],
      };
      case "SET_WATCHLIST":
      return {
        ...state,
        watchlist: action.payload,
      };
    default:
      return state;
  }
 }