import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        <Link className="navbar-brand" to="/">Navbar</Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto gap-lg-4 text-center">

            <li className="nav-item">
              <Link to="/" className="nav-link">Home</Link>
            </li>

            <li className="nav-item">
              <Link to="/movies" className="nav-link">Movies</Link>
            </li>

            <li className="nav-item">
              <Link to="/watchlist" className="nav-link">Watch-List</Link>
            </li>

            <li className="nav-item">
              <Link to="/favorite" className="nav-link">Favorite</Link>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;