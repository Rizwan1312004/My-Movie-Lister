export default function MovieList({ onMovieClick, movies, isOpen, children }) {
  return (
    <>
      <div className="box">
        {children}
        {isOpen && (
          <ul className="list list-movies">
            {movies?.map((movie) => (
              <li key={movie.imdbID} onClick={() => onMovieClick(movie.imdbID)}>
                <img src={movie.Poster} alt={`${movie.Title} poster`} />
                <div className="movie-info">
                  <h3>{movie.Title}</h3>
                  <p>
                    <span>🗓</span>
                    <span>{movie.Year}</span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
