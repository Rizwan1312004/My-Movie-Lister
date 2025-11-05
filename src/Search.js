import { useRef } from "react";
import { useKey } from "./useKey";

export default function Search({ query, setQuery, children }) {
  const inputEl = useRef(null);

  useKey("Enter", function () {
    if (document.activeElement === inputEl.current) return;

    inputEl.current.focus();
    setQuery("");
  });

  return (
    <>
      <div className="logo">
        <span role="img">🍿</span>
        <h1>MovieLister</h1>
      </div>
      <input
        className="search"
        type="search"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        ref={inputEl}
      />
      {children}
    </>
  );
}
