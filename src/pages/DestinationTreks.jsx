import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import './DestinationTreks.css'

function DestinationTreks() {
  const { destination } = useParams()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedMonth, setSelectedMonth] = useState(null)

  const destinationName = destination?.charAt(0).toUpperCase() + destination?.slice(1) || 'Destination'

  // Category data for different destinations
  const categories = {
    himachal: [
      { 
        title: 'Best Winter Treks (Jan-Feb)', 
        image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80',
        dateRange: 'Jan-Feb'
      },
      { 
        title: 'Recommended Treks for Beginners', 
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80',
        dateRange: 'Year Round'
      },
      { 
        title: 'Most Popular Summer Treks (May-Jun)', 
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
        dateRange: 'May-Jun'
      },
      { 
        title: 'Our Toughest Treks', 
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80',
        dateRange: 'Advanced'
      },
      { 
        title: 'Best Rhododendron Treks 2026 (Mar-Apr)', 
        image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=800&q=80',
        dateRange: 'Mar-Apr'
      },
      { 
        title: 'Off-beat Summer Treks 2026', 
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
        dateRange: 'May-Aug'
      },
      { 
        title: 'Monsoon Treks (Jul-Aug)', 
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80',
        dateRange: 'Jul-Aug'
      },
      { 
        title: 'Autumn Treks (Sep-Oct)', 
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80',
        dateRange: 'Sep-Oct'
      },
    ],
    uttarakhand: [
      { 
        title: 'Best Winter Treks (Jan-Feb)', 
        image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80',
        dateRange: 'Jan-Feb'
      },
      { 
        title: 'Valley of Flowers Treks', 
        image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=800&q=80',
        dateRange: 'Jul-Aug'
      },
      { 
        title: 'Recommended Treks for Beginners', 
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80',
        dateRange: 'Year Round'
      },
      { 
        title: 'Most Popular Summer Treks (May-Jun)', 
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
        dateRange: 'May-Jun'
      },
      { 
        title: 'Our Toughest Treks', 
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80',
        dateRange: 'Advanced'
      },
      { 
        title: 'Spring Treks (Mar-Apr)', 
        image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=800&q=80',
        dateRange: 'Mar-Apr'
      },
    ],
    kashmir: [
      { 
        title: 'Best Winter Treks (Jan-Feb)', 
        image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80',
        dateRange: 'Jan-Feb'
      },
      { 
        title: 'Great Lakes Treks', 
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
        dateRange: 'Jun-Sep'
      },
      { 
        title: 'Recommended Treks for Beginners', 
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80',
        dateRange: 'Year Round'
      },
      { 
        title: 'Most Popular Summer Treks (May-Jun)', 
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
        dateRange: 'May-Jun'
      },
    ],
    ladakh: [
      { 
        title: 'Best Winter Treks (Jan-Feb)', 
        image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80',
        dateRange: 'Jan-Feb'
      },
      { 
        title: 'High Altitude Treks', 
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80',
        dateRange: 'Jun-Sep'
      },
      { 
        title: 'Recommended Treks for Beginners', 
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80',
        dateRange: 'Year Round'
      },
      { 
        title: 'Most Popular Summer Treks (May-Jun)', 
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
        dateRange: 'May-Jun'
      },
      { 
        title: 'Our Toughest Treks', 
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80',
        dateRange: 'Advanced'
      },
    ],
  }

  const destinationCategories = categories[destination?.toLowerCase()] || []
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

  const handleSearch = (e) => {
    e.preventDefault()
    // Handle search logic here
    console.log('Searching for:', searchQuery)
  }

  return (
    <div className="destination-treks-page">
      {/* Hero Search Section */}
      <section className="treks-hero-search">
        <div className="treks-hero-container">
          <h1 className="treks-hero-title">Looking for a specific trek?</h1>
          <form className="treks-hero-search-form" onSubmit={handleSearch}>
            <input
              type="text"
              className="treks-hero-search-input"
              placeholder="Type a trek's name here"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="treks-hero-search-button" aria-label="Search treks">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
              </svg>
            </button>
          </form>
        </div>
      </section>

      {/* Main Content */}
      <section className="treks-main-content">
        <div className="treks-main-container">
          {/* Left Sidebar - Filters */}
          <aside className="treks-sidebar">
            <div className="treks-filter-section">
              <h3 className="treks-filter-title">Filter By Date</h3>
              <div className="treks-date-input-wrapper">
                <input
                  type="text"
                  className="treks-date-input"
                  placeholder="Select Date Range"
                  readOnly
                />
                <svg className="treks-date-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
              </div>
            </div>

            <div className="treks-filter-section">
              <h3 className="treks-filter-title">Filter By Categories</h3>
              <div className="treks-categories-subtitle">Treks by Month</div>
              <ul className="treks-month-list">
                {months.map((month) => (
                  <li key={month}>
                    <button
                      type="button"
                      className={`treks-month-item ${selectedMonth === month ? 'active' : ''}`}
                      onClick={() => setSelectedMonth(selectedMonth === month ? null : month)}
                    >
                      {month}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Right Content - Categories */}
          <main className="treks-content">
            <h2 className="treks-content-title">
              Explore Our Top Categories
              <span className="treks-title-underline"></span>
            </h2>
            <div className="treks-categories-grid">
              {destinationCategories.map((category, index) => (
                <Link
                  key={index}
                  to={`/${destination}/treks/category/${category.title.toLowerCase().replace(/\s+/g, '-')}`}
                  className="treks-category-card"
                >
                  <div className="treks-category-image-wrapper">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="treks-category-image"
                    />
                  </div>
                  <div className="treks-category-content">
                    <h3 className="treks-category-title">{category.title}</h3>
                    <div className="treks-category-date">{category.dateRange}</div>
                  </div>
                </Link>
              ))}
            </div>
          </main>
        </div>
      </section>
    </div>
  )
}

export default DestinationTreks
