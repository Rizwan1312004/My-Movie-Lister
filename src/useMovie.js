import { useEffect, useState, useMemo, useCallback } from "react";

const KEY = "13ebc69d";
const BASE_URL = "https://www.omdbapi.com/";
const DEBOUNCE_DELAY = 500;

const constructUrl = (query, page) =>
  `${BASE_URL}?apikey=${KEY}&s=${encodeURIComponent(query)}&page=${page}`;

const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

export function useMovie(query) {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchMovies = useCallback(
    async (signal) => {
      try {
        setIsLoading(true);
        setError("");

        const firstRes = await fetch(constructUrl(query, 1), { signal });

        if (!firstRes.ok) {
          throw new Error("Failed to fetch movies");
        }

        const firstData = await firstRes.json();

        if (firstData.Response === "False") {
          setError(firstData.Error || "Movie not Found");
          setMovies([]);
          return;
        }

        const totalResults = parseInt(firstData.totalResults) || 0;
        const totalPages = Math.min(Math.ceil(totalResults / 10), 10);
        let allMovies = [...firstData.Search];

        if (totalPages > 1) {
          const additionalPages = await Promise.all(
            Array.from({ length: totalPages - 1 }, (_, i) =>
              fetch(constructUrl(query, i + 2), { signal })
                .then((res) =>
                  res.ok ? res.json() : Promise.reject("Failed to fetch")
                )
                .then((data) => (data.Response === "True" ? data.Search : []))
                .catch(() => [])
            )
          );

          allMovies = [...allMovies, ...additionalPages.flat()];
        }

        setMovies(allMovies);
        setError("");
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(
            err.message === "Failed to fetch" ? "You are offline" : err.message
          );
          console.error("Movie fetch error:", err);
        }
      } finally {
        setIsLoading(false);
      }
    },
    [query]
  );

  useEffect(() => {
    const controller = new AbortController();

    if (!query || query.length < 3) {
      setMovies([]);
      setError("");
      setIsLoading(false);
      return;
    }

    const debouncedFetch = debounce(() => {
      fetchMovies(controller.signal);
    }, DEBOUNCE_DELAY);

    debouncedFetch();

    return () => controller.abort();
  }, [query, fetchMovies]);

  return useMemo(
    () => ({
      movies,
      isLoading,
      error,
    }),
    [movies, isLoading, error]
  );
}
