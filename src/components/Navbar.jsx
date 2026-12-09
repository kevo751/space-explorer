import { Link, NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <header className="navbar">
      <nav className="navbar__inner">
        <Link to="/" className="navbar__brand">
          Space Explorer
        </Link>
        <ul className="navbar__links">
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/daily-photo">Daily Photo</NavLink></li>
          <li><NavLink to="/mars-rovers">Mars Rovers</NavLink></li>
          <li><NavLink to="/asteroids">Asteroids</NavLink></li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar