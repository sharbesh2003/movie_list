import joker from '../assets/slide1-joker.jpg';
import blackpanther from '../assets/slide2-black-panther.jpg';
import batman from '../assets/slide3-batman.jpg';

function Slide() {
  return (
    <div id="carouselExample" className="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="4000" >
      <div className="carousel-inner">

        <div className="carousel-item active">
          <div className="vh-100 d-flex align-items-center text-white slide-bg" style={{ backgroundImage: `url(${joker})` }} >
            <div className="container">
              <h1 className="display-3 fw-bold">Joker</h1>
              <p className="lead">A dark psychological thriller.</p>
              <button className="btn btn-danger">Watch Now</button>
            </div>
          </div>
        </div>

        {/* Slide 2 */}
        <div className="carousel-item">
          <div className="vh-100 d-flex align-items-center text-white slide-bg" style={{ backgroundImage: `url(${blackpanther})` }} >
            <div className="container">
              <h1 className="display-3 fw-bold">Black Panther</h1>
              <p className="lead">Wakanda Forever!</p>
              <button className="btn btn-warning">Watch Now</button>
            </div>
          </div>
        </div>

        {/* Slide 3 */}
        <div className="carousel-item">
          <div className="vh-100 d-flex align-items-center text-white slide-bg" style={{ backgroundImage: `url(${batman})` }} >
            <div className="container">
              <h1 className="display-3 fw-bold">Batman</h1>
              <p className="lead">The Dark Knight rises.</p>
              <button className="btn btn-light">Watch Now</button>
            </div>
          </div>
        </div>

      </div>

      {/* Controls */}
      <button className="carousel-control-prev" data-bs-target="#carouselExample" data-bs-slide="prev" >
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button className="carousel-control-next" data-bs-target="#carouselExample" data-bs-slide="next" >
        <span className="carousel-control-next-icon"></span>
      </button>

    </div>
  );
}

export default Slide;