import { useEffect, useState } from "react";
import Rating from "./Rating";
import Loading from "./Loading";

const KEY = "13ebc69d";
export default function MovieData({ selectedId, onAddWatched, onMovieClick }) {
  const [selectedMovie, setSelectedMovie] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSelect, setIsSelect] = useState(0);

  const {
    Title: title,
    Released: released,
    Genre: genre,
    Poster: poster,
    Runtime: runtime,
    Actors: actors,
    Director: director,
    imdbRating,
    Plot: plot,
  } = selectedMovie;

  const handleAdd = () => {
    const newWatchedMovie = {
      imdbID: selectedId,
      title,
      released,
      poster,
      userRating: isSelect,
      imdbRating: Number(imdbRating),
      runtime: Number(runtime.split(" ").at(0)),
    };

    onAddWatched(newWatchedMovie);
    setIsSelect(0);
  };

  useEffect(() => {
    const controller = new AbortController();
    async function fetchMovieDetails() {
      try {
        setIsLoading(true);
        const res = await fetch(
          `https://www.omdbapi.com/?apikey=${KEY}&i=${selectedId}`,
          { signal: controller.signal }
        );
        const data = await res.json();
        if (!controller.signal.aborted) setSelectedMovie(data);
      } catch (err) {
        if (err.name !== "AbortError") console.error(err);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }
    fetchMovieDetails();
    return () => controller.abort();
  }, [selectedId, setSelectedMovie]);

  useEffect(() => {
    if (!title) return;
    document.title = `Movie | ${title}`;

    return () => {
      document.title = "MovieLister";
    };
  }, [title]);

  return (
    <div className="details">
      {isLoading ? (
        <Loading />
      ) : (
        <header>
          <button className="btn-back" onClick={() => onMovieClick(null)}>
            ←
          </button>
          <img src={poster} alt={`Poster of ${title}`} />
          <div className="details-overview">
            <h2>{title}</h2>
            <p>
              {released} &bull; {runtime}
            </p>
            <p>{genre}</p>
            <p>
              <span>⭐</span>
              {imdbRating} IMDB Rating
            </p>
          </div>
        </header>
      )}
      <section>
        <Rating
          onAdd={handleAdd}
          isSelect={isSelect}
          setIsSelect={setIsSelect}
        />
        <p>
          <em>{plot}</em>
        </p>
        <p>Starring {actors}</p>
        <p>Directed by {director}</p>
      </section>
    </div>
  );
}
