import React, { useState } from "react";

const Rating = ({heading= "How was your experience?",color = "gold", feedbackMessages =["Terrible !", "Poor", "Average", "Good", "Excellent !"]}) => {
  const stars = Array.from({ length: 5 }, (_, index) => index + 1);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);


  return (
    <div className="rating-container">
      <h2>{heading}</h2>
      {/* {hover}
      {rating} */}
      <div className="stars">
        {stars.map((star) => (
          <span
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
            onClick={() => setRating(star)}
            key={star}
            className = "star"
            style={{
              color : star<= (hover ||rating)? color: "gray"
            }} //see stars returns value 1-5 and hover and state are also variables returning  values 0-5
            // when nothing is being hovered , hover gives value 0 and when nothing is clicked rating gives value 0
          >
            {"\u2605"}
          </span>
        ))}
      </div>
      {rating>0 && <p className = "feedback">{feedbackMessages[rating-1]}</p>}
    </div>
  );
};
export default Rating;

// mkae the text, color, feedback dynamic using props
//make star component and use it here 
