import MovieData from "./MovieData";
import WatchMovieList from "./WatchMovieList";
import { average, sum } from "./utils";

export default function WatchList({
  children,
  watched,
  isOpen,
  selectedId,
  onAddWatched,
  onDeleteWatched,
  onMovieClick,
}) {
  const avgImdbRating = average(
    watched.map((movie) => (movie.imdbRating ? movie.imdbRating : 0))
  );
  const avgUserRating = average(
    watched.map((movie) => (movie.userRating ? movie.userRating : 0))
  );
  const sumRuntime = sum(
    watched.map((movie) => (movie.runtime ? movie.runtime : 0))
  );

  return (
    <div className="box">
      {children}

      {selectedId
        ? isOpen && (
            <MovieData
              selectedId={selectedId}
              onAddWatched={onAddWatched}
              onMovieClick={onMovieClick}
            />
          )
        : isOpen && (
            <>
              <div className="summary">
                <h2>Movies you watched</h2>
                <div>
                  <p>
                    <span>#️⃣</span>

                    <span>{watched.length} movies</span>
                  </p>
                  <p>
                    <span>⭐️</span>
                    <span>{avgImdbRating.toFixed(2)}</span>
                  </p>
                  <p>
                    <span>🌟</span>
                    <span>{avgUserRating.toFixed(2)}</span>
                  </p>
                  <p>
                    <span>⏳</span>
                    <span>{sumRuntime} min</span>
                  </p>
                </div>
              </div>

              <WatchMovieList
                watched={watched}
                onDeleteWatched={onDeleteWatched}
              />
            </>
          )}
    </div>
  );
}
