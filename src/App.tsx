import { useState } from 'react'
import './App.css'
import type {MediaProps} from "@/components/media.ts";

// Personal history and watchlist was exported from Trakt.tv
// watchlist items have a type: show | movie
import watchList from "./data/lists-watchlist.json"
// history items don't
import showsWatched from "./data/watched-shows.json"
import moviesWatched from "./data/watched-movies.json"
// therefore displaying history or watchlist will be based on whether key "type" is present.
// if true, it belongs to watchlist, else it belongs to history


import Layout from "@/components/Layout.tsx";
const mediaToDisplay: MediaProps[] = [
  ...watchList.map((item): MediaProps => {
    if (item.show) {
      return {
        title: item.show.title,
        year: item.show.year,
        type: "show",
        source: "watchlist",
        episodes: item.show.aired_episodes,
        imdbId: item.show.ids.imdb
      };
    }

    return {
      title: item.movie!.title,
      year: item.movie!.year,
      type: "movie",
      source: "watchlist",
      imdbId: item.movie!.ids.imdb
    };
  }),

  ...showsWatched.map((item): MediaProps => ({
    title: item.show.title,
    year: item.show.year,
    type: "show",
    source: "history",
    episodes: item.show.aired_episodes,
    imdbId: item.show.ids.imdb!
  })),

  ...moviesWatched.map((item): MediaProps => ({
    title: item.movie.title,
    year: item.movie.year,
    type: "movie",
    source: "history",
    imdbId: item.movie.ids.imdb
  }))
];

function App() {

  return (
    <>
      <Layout data={mediaToDisplay} />
    </>
  )
}

export default App
