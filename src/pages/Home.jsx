import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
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
  )
}

export default Home