import type {MediaProps} from "@/components/media.ts";

const ListItem = ({title, year, type, episodes, imdbId} : MediaProps) => {
  return (
      <div className="rounded border border-black m-1 p-4">
        <h3>{title}</h3>
        <p>{year ? year : "Unreleased"} · {type === "show" ? "Show" : "Movie"}</p>

        {type === "show" && (
            <p>{episodes} episodes</p>
        )}

        <a
            href={`https://www.imdb.com/title/${imdbId}/`}
            target="_blank"
        >
          IMDb
        </a>
      </div>
  );
}

export default ListItem;