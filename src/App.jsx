import Rating from "./components/Rating";



const App = () => {
  return (
    <div>
     <Rating
     color = "gold"
      heading = "Rate your service"
  feedbackMessages={['Hate it', 'Dislike it', 'Meh', 'Like it', 'Love it']}/>
    </div>
  );
};

export default App;
