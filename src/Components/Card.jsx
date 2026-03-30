import { useContext } from "react";
import MovieContext from "../Context";

function Card({ movie, onSelect }) {

  const { handleWatchlist, setFavorite } = useContext(MovieContext);
  

  return (
    <div className="col-xl-6 col-lg-6 col-md-12 mb-4">
      <div className="card shadow-sm h-100" style={{ cursor: "pointer" }} onClick={() => onSelect(movie)} >
        <div className="d-flex">

          <img src={movie.poster_path} alt="" style={{ width: "120px", height: "160px", objectFit: "contain" }} />

          <div className="p-2 flex-grow-1">
            <h6>{movie.original_title}</h6>
            <p><strong>Year:</strong> {movie.release_date}</p>
            <p className="text-truncate" style={{ maxWidth: "200px" }}>
              {movie.overview}
            </p>
            <div>
              <button className="btn btn-sm btn-dark me-2" onClick={(e) => {
                e.stopPropagation();
                handleWatchlist(movie);
              }} ><i class="bi bi-plus-square"></i> Watchlist</button>

              <button className="btn btn-sm btn-danger" onClick={(e) => {
                  e.stopPropagation();
                  setFavorite(prev => [...prev, movie]); // ✅
                }} ><i className="bi bi-heart"></i> Favorite </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Card;