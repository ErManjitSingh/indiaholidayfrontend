import { useEffect, useState, useRef } from 'react'
import './Navbar.css'
import SupportButton from './SupportButton'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [destinationsOpen, setDestinationsOpen] = useState(false)
  const [treksCategoriesOpen, setTreksCategoriesOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const treksMenuTimeoutRef = useRef(null)
  const destinationsMenuTimeoutRef = useRef(null)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
    if (isMenuOpen) {
      setDestinationsOpen(false)
      setTreksCategoriesOpen(false)
    }
  }

  useEffect(() => {
    const mq = window.matchMedia?.('(max-width: 1024px)')
    if (!mq) return

    const apply = () => setIsMobile(Boolean(mq.matches))
    apply()

    mq.addEventListener?.('change', apply)
    return () => {
      mq.removeEventListener?.('change', apply)
      if (treksMenuTimeoutRef.current) {
        clearTimeout(treksMenuTimeoutRef.current)
      }
      if (destinationsMenuTimeoutRef.current) {
        clearTimeout(destinationsMenuTimeoutRef.current)
      }
    }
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

  const months = [
    { name: 'January', icon: '❄️' },
    { name: 'February', icon: '🌨️' },
    { name: 'March', icon: '🌸' },
    { name: 'April', icon: '🌺' },
    { name: 'May', icon: '☀️' },
    { name: 'June', icon: '🌞' },
    { name: 'July', icon: '🌧️' },
    { name: 'August', icon: '⛈️' },
    { name: 'September', icon: '🍂' },
    { name: 'October', icon: '🍁' },
    { name: 'November', icon: '🌾' },
    { name: 'December', icon: '❄️' }
  ]

  const difficulties = [
    { name: 'Easy', icon: '🟢', color: '#4caf50' },
    { name: 'Easy - Moderate', icon: '🟡', color: '#ffc107' },
    { name: 'Moderate', icon: '🟠', color: '#ff9800' },
    { name: 'Moderate - Difficult', icon: '🔴', color: '#f44336' },
    { name: 'Difficult', icon: '⚫', color: '#212121' }
  ]

  const experiences = [
    { name: 'Family Treks', icon: '👨‍👩‍👧‍👦' },
    { name: 'Stargazing Treks', icon: '⭐' },
    { name: 'Senior Treks', icon: '👴' },
    { name: 'Adventure Therapy', icon: '🧘' },
    { name: 'Summer Camps', icon: '🏕️' }
  ]

  const seasons = [
    { name: 'Spring', icon: '🌷', gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)' },
    { name: 'Summer', icon: '☀️', gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)' },
    { name: 'Monsoon', icon: '🌧️', gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)' },
    { name: 'Autumn', icon: '🍂', gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)' },
    { name: 'Winter', icon: '❄️', gradient: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)' }
  ]

  const durations = [
    { name: '2 days', icon: '📅' },
    { name: '3 days', icon: '📆' },
    { name: '4 days', icon: '🗓️' },
    { name: '5 days', icon: '📋' },
    { name: '6 days', icon: '📊' },
    { name: '7+ days', icon: '📈' }
  ]

  const regions = [
    { name: 'Himachal Pradesh', icon: '⛰️' },
    { name: 'Uttarakhand', icon: '🏔️' },
    { name: 'Kashmir', icon: '❄️' },
    { name: 'Ladakh', icon: '🏔️' }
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
          onMouseEnter={!isMobile ? () => {
            if (destinationsMenuTimeoutRef.current) {
              clearTimeout(destinationsMenuTimeoutRef.current)
              destinationsMenuTimeoutRef.current = null
            }
            setDestinationsOpen(true)
            setTreksCategoriesOpen(false)
          } : undefined}
          onMouseLeave={!isMobile ? () => {
            destinationsMenuTimeoutRef.current = setTimeout(() => {
              setDestinationsOpen(false)
            }, 200)
          } : undefined}
        >
          {/* Use full path so links work even when user is on /treks pages */}
          <a
            href="/#destinations"
            className="nav-link"
            onClick={(e) => {
              if (!isMobile) return
              e.preventDefault()
              setDestinationsOpen((v) => !v)
              setTreksCategoriesOpen(false)
            }}
          >
            Destination
            <span className="dropdown-arrow">▼</span>
          </a>
          {destinationsOpen && (
            <ul 
              className="dropdown-menu"
              onMouseEnter={!isMobile ? () => {
                if (destinationsMenuTimeoutRef.current) {
                  clearTimeout(destinationsMenuTimeoutRef.current)
                  destinationsMenuTimeoutRef.current = null
                }
                setDestinationsOpen(true)
              } : undefined}
              onMouseLeave={!isMobile ? () => {
                destinationsMenuTimeoutRef.current = setTimeout(() => {
                  setDestinationsOpen(false)
                }, 200)
              } : undefined}
            >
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
        
        <li 
          className="nav-item dropdown"
          onMouseEnter={!isMobile ? () => {
            if (treksMenuTimeoutRef.current) {
              clearTimeout(treksMenuTimeoutRef.current)
              treksMenuTimeoutRef.current = null
            }
            setTreksCategoriesOpen(true)
            setDestinationsOpen(false)
          } : undefined}
          onMouseLeave={!isMobile ? () => {
            treksMenuTimeoutRef.current = setTimeout(() => {
              setTreksCategoriesOpen(false)
            }, 200)
          } : undefined}
        >
          <a
            href="/treks"
            className="nav-link"
            onClick={(e) => {
              if (!isMobile) return
              e.preventDefault()
              setTreksCategoriesOpen((v) => !v)
              setDestinationsOpen(false)
            }}
          >
            Treks by Categories
            <span className="dropdown-arrow">▼</span>
          </a>
          {treksCategoriesOpen && (
            <div 
              className="mega-menu"
              onMouseEnter={!isMobile ? () => {
                if (treksMenuTimeoutRef.current) {
                  clearTimeout(treksMenuTimeoutRef.current)
                  treksMenuTimeoutRef.current = null
                }
                setTreksCategoriesOpen(true)
              } : undefined}
              onMouseLeave={!isMobile ? () => {
                treksMenuTimeoutRef.current = setTimeout(() => {
                  setTreksCategoriesOpen(false)
                }, 200)
              } : undefined}
            >
              <div className="mega-menu-content">
                <div className="mega-menu-column">
                  <h3 className="mega-menu-title">
                    <span className="mega-menu-icon">📅</span>
                    Treks by Month
                  </h3>
                  <ul className="mega-menu-list">
                    {months.map((month, index) => (
                      <li key={index} className="mega-menu-item">
                        <a
                          href={`/treks?month=${month.name.toLowerCase()}`}
                          onClick={() => {
                            setTreksCategoriesOpen(false)
                            setIsMenuOpen(false)
                          }}
                        >
                          <span className="item-icon">{month.icon}</span>
                          <span className="item-text">{month.name}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mega-menu-column">
                  <h3 className="mega-menu-title">
                    <span className="mega-menu-icon">⚡</span>
                    Treks by Difficulty
                  </h3>
                  <ul className="mega-menu-list">
                    {difficulties.map((difficulty, index) => (
                      <li key={index} className="mega-menu-item">
                        <a
                          href={`/treks?difficulty=${difficulty.name.toLowerCase().replace(/\s+/g, '-')}`}
                          onClick={() => {
                            setTreksCategoriesOpen(false)
                            setIsMenuOpen(false)
                          }}
                          style={{ '--difficulty-color': difficulty.color }}
                        >
                          <span className="item-icon difficulty-icon">{difficulty.icon}</span>
                          <span className="item-text">{difficulty.name}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mega-menu-column">
                  <h3 className="mega-menu-title">
                    <span className="mega-menu-icon">🎯</span>
                    Treks by Experience
                  </h3>
                  <ul className="mega-menu-list">
                    {experiences.map((experience, index) => (
                      <li key={index} className="mega-menu-item">
                        <a
                          href={`/treks?experience=${experience.name.toLowerCase().replace(/\s+/g, '-')}`}
                          onClick={() => {
                            setTreksCategoriesOpen(false)
                            setIsMenuOpen(false)
                          }}
                        >
                          <span className="item-icon">{experience.icon}</span>
                          <span className="item-text">{experience.name}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mega-menu-column">
                  <h3 className="mega-menu-title">
                    <span className="mega-menu-icon">🌤️</span>
                    Treks by Season
                  </h3>
                  <ul className="mega-menu-list">
                    {seasons.map((season, index) => (
                      <li key={index} className="mega-menu-item">
                        <a
                          href={`/treks?season=${season.name.toLowerCase()}`}
                          onClick={() => {
                            setTreksCategoriesOpen(false)
                            setIsMenuOpen(false)
                          }}
                          style={{ '--season-gradient': season.gradient }}
                        >
                          <span className="item-icon season-icon">{season.icon}</span>
                          <span className="item-text">{season.name}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mega-menu-column">
                  <h3 className="mega-menu-title">
                    <span className="mega-menu-icon">⏱️</span>
                    Treks by Duration
                  </h3>
                  <ul className="mega-menu-list">
                    {durations.map((duration, index) => (
                      <li key={index} className="mega-menu-item">
                        <a
                          href={`/treks?duration=${duration.name.replace(/\s+/g, '-').replace('+', 'plus')}`}
                          onClick={() => {
                            setTreksCategoriesOpen(false)
                            setIsMenuOpen(false)
                          }}
                        >
                          <span className="item-icon">{duration.icon}</span>
                          <span className="item-text">{duration.name}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mega-menu-column">
                  <h3 className="mega-menu-title">
                    <span className="mega-menu-icon">🗺️</span>
                    Treks by Region
                  </h3>
                  <ul className="mega-menu-list">
                    {regions.map((region, index) => (
                      <li key={index} className="mega-menu-item">
                        <a
                          href={`/treks?region=${region.name.toLowerCase().replace(/\s+/g, '-').replace('&', 'and')}`}
                          onClick={() => {
                            setTreksCategoriesOpen(false)
                            setIsMenuOpen(false)
                          }}
                        >
                          <span className="item-icon">{region.icon}</span>
                          <span className="item-text">{region.name}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </li>
        
        <li className="nav-item">
          <a
            href="/#activities"
            className="nav-link"
            onClick={() => {
              setDestinationsOpen(false)
              setIsMenuOpen(false)
            }}
          >
            Activities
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
            </div>
          </li>
        )}
      </ul>
    </nav>
  )
}

export default Navbar
