import React, { useState } from "react";

const Rating = () => {
  const stars = Array.from({ length: 5 }, (_, index) => index + 1);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
const feedback =["Terrible !", "Poor", "Average", "Good", "Excellent !"];

  return (
    <div className="rating-container">
      <h2>Rate Your experience</h2>
      {/* {hover}
      {rating} */}
      <div className="stars">
        {stars.map((star) => (
          <span
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
            onClick={() => setRating(star)}
            key={star}
            className={`star ${star <= (hover || rating) ? "active" : ""}`} //see stars returns value 1-5 and hover and state are also variables returning  values 0-5
            // when nothing is being hovered , hover gives value 0 and when nothing is clicked rating gives value 0
          >
            {"\u2605"}
          </span>
        ))}
      </div>
      {rating>0 && <p className = "feedback">{feedback[rating-1]}</p>}
    </div>
  );
};
export default Rating;
