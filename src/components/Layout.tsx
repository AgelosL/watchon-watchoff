import ListItem from "@/components/ListItem.tsx";
import type {MediaProps} from "@/components/media.ts";
import {useEffect, useState} from "react";

type LayoutProps = {
  data: MediaProps[];
}

const Layout = ({data}: LayoutProps) => {

  type Source = "history" | "watchlist";
  type Type = "shows" | "movies" | "both";
  type SortBy = "name" | "year";

  interface Filters {
    source: Source;
    type: Type;
    sortBy: SortBy;
  }

  const defaultFilters: Filters = {
    source: "history",
    type: "both",
    sortBy: "name"
  };

  const [filters, setFilters] = useState<Filters>(() => {
    try {
      const saved = localStorage.getItem("media-filters");
      return saved ? { ...defaultFilters, ...JSON.parse(saved) } : defaultFilters;
    } catch {
      return defaultFilters;
    }
  });

  useEffect(() => {
    localStorage.setItem("media-filters", JSON.stringify(filters));
  }, [filters]);

  const filteredData = data
      .filter(item => item.source === filters.source)
      .filter(item => filters.type === "both" || item.type === (filters.type === "movies" ? "movie" : "show"));

  return (
      <>
        <div className="flex flex-col gap-5 mb-8">

          <div>
            <h2 className="text-sm font-semibold text-gray-500 mb-2">Source</h2>
            <div className="inline-flex rounded-lg bg-gray-200 dark:bg-gray-800 p-1 gap-1">
              {(["history", "watchlist"] as Source[]).map(source => (
                  <button
                      key={source}
                      onClick={() => setFilters(prev => ({ ...prev, source }))}
                      className={`px-5 py-2 rounded-md text-sm font-medium capitalize transition-colors ${
                          filters.source === source
                              ? "bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm"
                              : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                      }`}
                  >
                    {source}
                  </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-gray-500 mb-2">Type</h2>
            <div className="inline-flex rounded-lg bg-gray-200 dark:bg-gray-800 p-1 gap-1">
              {(["both", "movies", "shows"] as Type[]).map(type => (
                  <button
                      key={type}
                      onClick={() => setFilters(prev => ({ ...prev, type }))}
                      className={`px-5 py-2 rounded-md text-sm font-medium capitalize transition-colors ${
                          filters.type === type
                              ? "bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm"
                              : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                      }`}
                  >
                    {type}
                  </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {filteredData.map(
              (listItem) => (
                  <ListItem
                      title={listItem.title}
                      year={listItem.year}
                      type={listItem.type}
                      source={listItem.source}
                      episodes={listItem.episodes}
                      imdbId={listItem.imdbId}
                  />
              ))}
        </div>
      </>
  )
}

export default Layout;