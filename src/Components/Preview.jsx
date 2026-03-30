import React from 'react'

function Preview({ selectedMovie, handleWatchlist, handleFavorite }) {

  return (
    <div className="col-lg-6 col-md-12 mt-3 mt-lg-0">
      {selectedMovie ? (
        <div className="card p-3 shadow" style={{ height: "80vh", overflowY: "auto" }} >
          <h3>{selectedMovie.original_title}</h3>

          <img src={selectedMovie.poster_path} className="img-fluid mb-3" style={{ maxHeight: "300px", objectFit: "contain" }} />

          <p><strong>Release:</strong> {selectedMovie.release_date}</p>

          <p>{selectedMovie.overview}</p>

          <div>
            <button className="btn btn-sm btn-dark me-2" onClick={() => handleWatchlist(selectedMovie)} >
              Watchlist
            </button>

            <button className="btn btn-sm btn-danger" onClick={() => handleFavorite(selectedMovie)} >
              Favorite
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center mt-5">
          <h5>Select a movie to preview</h5>
        </div>
      )}
    </div>
  )
}

export default Preview