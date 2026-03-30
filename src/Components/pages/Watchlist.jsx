import { useContext } from "react";
import MovieContext from "../../Context";
import Card from "../Card";

function Watchlist() {
  const { watchlist } = useContext(MovieContext);

  console.log(watchlist);

  return (
    <>
    <div className="container mt-4">
      <h2>Your Watch-List</h2>
    </div>
      <div className="container mt-4">
        <div className="row">
          {watchlist.map((movie) => (
            <Card key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </>
  );
}

export default Watchlist;