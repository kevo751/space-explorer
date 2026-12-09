import { Link } from 'react-router-dom'
import './FeatureCard.css'

function FeatureCard({ title, description, to }) {
  return (
    <div className="feature-card">
      <h3 className="feature-card__title">{title}</h3>
      <p className="feature-card__text">{description}</p>
      <Link to={to} className="feature-card__link">
        Explore &rarr;
      </Link>
    </div>
  )
}

export default FeatureCard