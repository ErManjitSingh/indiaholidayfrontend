import { useEffect, useState } from 'react'
import './Navbar.css'
import SupportButton from './SupportButton'
import SigninButton from './SigninButton'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [destinationsOpen, setDestinationsOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
    if (isMenuOpen) setDestinationsOpen(false)
  }

  useEffect(() => {
    const mq = window.matchMedia?.('(max-width: 1024px)')
    if (!mq) return

    const apply = () => setIsMobile(Boolean(mq.matches))
    apply()

    mq.addEventListener?.('change', apply)
    return () => mq.removeEventListener?.('change', apply)
  }, [])

  const destinationsItems = [
    'Himachal Pradesh',
    'Ladakh',
    'Kashmir',
    'Spiti Valley',
    'Rajasthan',
    'Uttrakhand',
    'Manali',
    'Tamilnadu',
    'Sikkim',
    'Meghalaya'
  ]

  return (
    <nav className="navbar">
      <button 
        className="menu-toggle" 
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        <span className={isMenuOpen ? 'hamburger open' : 'hamburger'}>
          <span></span>
          <span></span>
          <span></span>
        </span>
      </button>
      
      <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
        <li 
          className="nav-item dropdown"
          onMouseEnter={!isMobile ? () => setDestinationsOpen(true) : undefined}
          onMouseLeave={!isMobile ? () => setDestinationsOpen(false) : undefined}
        >
          {/* Use full path so links work even when user is on /treks pages */}
          <a
            href="/#destinations"
            className="nav-link"
            onClick={(e) => {
              if (!isMobile) return
              e.preventDefault()
              setDestinationsOpen((v) => !v)
            }}
          >
            Destination
            <span className="dropdown-arrow">▼</span>
          </a>
          {destinationsOpen && (
            <ul className="dropdown-menu">
              {destinationsItems.map((item, index) => (
                <li key={index}>
                  <a
                    href={`/#${item.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => {
                      setDestinationsOpen(false)
                      setIsMenuOpen(false)
                    }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </li>
        
        <li className="nav-item">
          <a
            href="/#treks"
            className="nav-link"
            onClick={() => {
              setDestinationsOpen(false)
              setIsMenuOpen(false)
            }}
          >
            Treks
          </a>
        </li>
        
        <li className="nav-item">
          <a
            href="/#travel-tips"
            className="nav-link"
            onClick={() => {
              setDestinationsOpen(false)
              setIsMenuOpen(false)
            }}
          >
            Travel Tips
          </a>
        </li>

        {isMobile && (
          <li className="nav-item nav-actions">
            <div className="nav-actionsRow">
              <SupportButton
                onClick={() => {
                  setDestinationsOpen(false)
                  setIsMenuOpen(false)
                }}
              />
              <SigninButton
                onClick={() => {
                  setDestinationsOpen(false)
                  setIsMenuOpen(false)
                }}
              />
            </div>
          </li>
        )}
      </ul>
    </nav>
  )
}

export default Navbar
