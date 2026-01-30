import './Logo.css'
import logoImage from '../../img/logo.png'
import { Link } from 'react-router-dom'

function Logo() {
  return (
    <div className="logo">
      <Link
        to="/"
        className="logo-link"
        aria-label="Go to home page"
        onClick={() => {
          // Ensure we land at the top when navigating back to home.
          window.scrollTo(0, 0)
        }}
      >
        <img src={logoImage} alt="Gtrip Logo" className="logo-image" />
      </Link>
    </div>
  )
}

export default Logo
