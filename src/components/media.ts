export interface MediaProps {
  title: string;
  year: number | null;
  type: "movie" | "show";
  source?: "history" | "watchlist";
  episodes?: number;
  imdbId: string;
}