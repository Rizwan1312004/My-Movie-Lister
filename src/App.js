import { useState } from "react";
import Search from "./Search";
import MovieList from "./MovieList";
import WatchList from "./WatchList";
import Loading from "./Loading";

import { useMovie } from "./useMovie";
import { useLocalStorage } from "./useLocalStorage";
import { useKey } from "./useKey";

export default function App() {
  const [watched, setWatched] = useLocalStorage("watched", []);
  return (
    <>
      <Main watched={watched} setWatched={setWatched} />
    </>
  );
}

function Main({ watched, setWatched }) {
  const [query, setQuery] = useState("");
  const [isOpen1, setIsOpen1] = useState(true);
  const [isOpen2, setIsOpen2] = useState(true);

  const [selectedId, setSelectedId] = useState(null);

  const handleMovieClick = (id) => {
    setSelectedId((selectedId) => (id === selectedId ? null : id));
  };

  useKey("Escape", () => setSelectedId(null));

  const handleAddWatched = (movie, id) => {
    setWatched((watched) => {
      const exists = watched.find((m) => m.imdbID === movie.imdbID);
      if (exists)
        return watched.map((m) => (m.imdbID === movie.imdbID ? movie : m));
      else return [...watched, movie];
    });
    setSelectedId((selectedId) => (id === selectedId ? null : id));
  };

  const { movies, isLoading, error } = useMovie(query);

  const handleDeleteWatched = (id) => {
    setWatched((watched) => watched.filter((movie) => movie.imdbID !== id));
  };

  return (
    <>
      <nav className="nav-bar">
        <Search query={query} setQuery={setQuery}>
          <ResCount movies={movies} />
        </Search>
      </nav>
      <main className="main">
        {isLoading && <Loading />}
        {!isLoading && !error && (
          <MovieList
            onMovieClick={handleMovieClick}
            movies={movies}
            isOpen={isOpen1}
          >
            <ToggleBtn isOpen={isOpen1} setIsOpen={setIsOpen1} />
          </MovieList>
        )}
        {error && <ErrorMessage error={error} />}

        <WatchList
          onAddWatched={handleAddWatched}
          watched={watched}
          isOpen={isOpen2}
          selectedId={selectedId}
          onDeleteWatched={handleDeleteWatched}
          onMovieClick={handleMovieClick}
        >
          <ToggleBtn isOpen={isOpen2} setIsOpen={setIsOpen2} />
        </WatchList>
      </main>
    </>
  );
}

function ResCount({ movies }) {
  return (
    <p className="num-results">
      Found <strong>{movies.length}</strong> results
    </p>
  );
}

function ToggleBtn({ isOpen, setIsOpen }) {
  return (
    <button className="btn-toggle" onClick={() => setIsOpen((open) => !open)}>
      {isOpen ? "–" : "+"}
    </button>
  );
}

function ErrorMessage({ error }) {
  return (
    <p className="error">
      <span>❌</span>
      {error}
    </p>
  );
}
