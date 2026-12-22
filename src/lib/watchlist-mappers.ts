
import type {
  WatchItem,
  WatchStatus,
} from "@/app/(watchlist)/watchlist/components/WatchCard";

/** Shape of a row coming back from Supabase or GET /api/watchlist. */
export interface WatchlistRow {
  id: string;
  title: string;
  type: "movie" | "tv";
  genre?: string | null;
  year?: string | null;
  plot?: string | null;
  poster?: string | null;
  backdrop?: string | null;
  tmdb_id?: string | null;
  runtime?: number | null;
  tmdb_rating?: number | null;
  rating?: number | null;
  favorite?: boolean | null;
  notes?: string | null;
  created_at?: string | null;

  /** The real 3-way status: 'watching' | 'watched' | 'want_to_watch' */
  watch_status?: string | null;
  /** Legacy boolean, still written by updateWatchlistItem. Fallback only. */
  watched?: boolean | null;
}


export function fromDbStatus(
  watchStatus: string | null | undefined,
  watched: boolean | null | undefined
): WatchStatus {
  switch ((watchStatus ?? "").toLowerCase()) {
    case "watching":
      return "Watching";
    case "watched":
      return "Watched";
    case "want_to_watch":
      return "Want to Watch";
    default:
      return watched ? "Watched" : "Want to Watch";
  }
}

export function rowToWatchItem(row: WatchlistRow): WatchItem {
  return {
    id:          row.id,
    title:       row.title,
    genre:       row.genre       ?? "",
    status:      fromDbStatus(row.watch_status, row.watched),
    rating:      row.rating      ?? 0,
    poster:      row.poster      ?? "",
    backdrop:    row.backdrop    ?? "",
    type:        row.type,
    year:        row.year        ?? "",
    plot:        row.plot        ?? "",
    tmdb_id:     row.tmdb_id     ?? "",
    runtime:     row.runtime     ?? 0,
    tmdb_rating: row.tmdb_rating ?? 0,
    favorite:    row.favorite    ?? false,
    notes:       row.notes       ?? "",
    created_at:  row.created_at  ?? "",
  };
}