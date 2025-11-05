import { useState } from "react";
import "./App.js";

// ------------------ Sample Data ------------------

export default function Rating({ onAdd, isSelect, setIsSelect }) {
  const [rating, setRating] = useState(0);

  return (
    <div className="rate-container">
      <div className="rating-stars">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((l) => (
          <span
            onMouseEnter={() => setRating(l)}
            onMouseLeave={() => setRating(isSelect)}
            onClick={() => setIsSelect(l)}
            style={{
              color: l <= (rating || isSelect) ? "gold" : "gray",
              transition: "color 0.2s ease",
            }}
          >
            {l <= isSelect ? "⭐" : "✰"}
          </span>
        ))}
        <p> {rating}</p>
      </div>
      {isSelect > 0 ? (
        <div className="add-btn" onClick={onAdd}>
          +Add to list
        </div>
      ) : (
        ""
      )}
    </div>
  );
}
