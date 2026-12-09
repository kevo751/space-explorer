import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <>
      <section className="hero">
        <p className="hero__eyebrow">Powered by NASA open data</p>
        <h1 className="hero__title">Explore the universe</h1>
        <p className="hero__text">
          Browse the astronomy picture of the day, scroll through photos taken
          by Mars rovers, and track asteroids passing near Earth.
        </p>
        <Link to="/daily-photo" className="hero__button">
          See the daily photo
        </Link>
      </section>

      <section className="features">
        <h2 className="features__title">Explore More</h2>

        <div className="features__grid">
          <div className="features__card">
            <h3 className="features__card-title">Daily Photo</h3>
            <p className="features__card-text">
              NASA's astronomy picture of the day, with the story behind it.
            </p>
            <Link to="/daily-photo" className="features__card-button">
              Explore &rarr;
            </Link>
          </div>

          <div className="features__card">
            <h3 className="features__card-title">Mars Rovers</h3>
            <p className="features__card-text">
              Browse photos taken by rovers on the surface of Mars.
            </p>
            <Link to="/mars-rovers" className="features__card-button">
              Explore &rarr;
            </Link>
          </div>

          <div className="features__card">
            <h3 className="features__card-title">Asteroids</h3>
            <p className="features__card-text">
              Track asteroids passing near Earth and learn about their orbits.
            </p>
            <Link to="/asteroids" className="features__card-button">
              Explore &rarr;
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home