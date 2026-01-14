const Star = ({star,hover,rating,color,ratingClick, hoverEnter,hoverLeave}) => {
    return ( <span className= "star"
        style = {{
            color: star <= (hover||rating)? color : "gray" 
        }}
        onClick={ratingClick}
        onMouseEnter={hoverEnter} 
        onMouseLeave={hoverLeave}//here we are passing function from parent component to child component as prop
    >{"\u2605"}</span> );
}
 
export default Star;