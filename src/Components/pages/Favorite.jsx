import { useContext } from "react";
import MovieContext from "../../Context";
import Card from "../Card";

function Favorite() {
  const { favorite } = useContext(MovieContext);

  return (
    <>
    <div className="container mt-4">
      <h2>Your Favorite</h2>
    </div>
    <div className="container mt-4">
      <div className="row">
        {favorite.map(movie => (
          <Card key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
    </>
  );
}

export default Favorite;