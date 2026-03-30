import { useContext, useState } from "react";
import MovieContext from "../../Context";
import Card from "../Card";
import Preview from "../Preview";

function Movies() {
  const { movies } = useContext(MovieContext);
  const [selectedMovie, setSelectedMovie] = useState(null);

  function handleWatchlist(movie) {
  setWatchlist(prev => [...prev, movie]);
}

  return (
    <div className="container-fluid mt-4">
      <div className="row">

        <div className="col-lg-6 col-md-12">
          <div className="row">
            {movies.map((movie) => (
              <Card key={movie.id} movie={movie} onSelect={setSelectedMovie} setwatchlist={handleWatchlist} />
            ))}
          </div>
        </div>

        <Preview selectedMovie={selectedMovie}/>

      </div>
    </div>
  );
}

export default Movies;