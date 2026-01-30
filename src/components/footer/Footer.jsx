import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="site-footer-background"></div>
      <div className="site-footer-container">
        {/* Main Footer Content */}
        <div className="site-footer-main">
          {/* Brand Section */}
          <div className="site-footer-brand">
            <div className="site-footer-logo">
              <span className="site-footer-logo-icon">🏔️</span>
              <span className="site-footer-logo-text">India Holiday Destination</span>
            </div>
            <p className="site-footer-tagline">
              Discover breathtaking destinations and thrilling treks across India. Your perfect adventure starts here.
            </p>
            <div className="site-footer-social">
              <a href="#" className="site-footer-social-link" aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="site-footer-social-link" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="#" className="site-footer-social-link" aria-label="Twitter">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a href="#" className="site-footer-social-link" aria-label="YouTube">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="site-footer-column">
            <h3 className="site-footer-column-title">
              <span className="site-footer-icon">🔗</span>
              Quick Links
            </h3>
            <nav className="site-footer-nav">
              <Link to="/" className="site-footer-link">Home</Link>
              <a href="#destinations" className="site-footer-link">Destinations</a>
              <a href="#treks" className="site-footer-link">Treks</a>
              <Link to="/himachal/treks" className="site-footer-link">Himachal Treks</Link>
              <Link to="/uttarakhand/treks" className="site-footer-link">Uttarakhand Treks</Link>
              <Link to="/kashmir/treks" className="site-footer-link">Kashmir Treks</Link>
              <Link to="/ladakh/treks" className="site-footer-link">Ladakh Treks</Link>
            </nav>
          </div>

          {/* Destinations */}
          <div className="site-footer-column">
            <h3 className="site-footer-column-title">
              <span className="site-footer-icon">📍</span>
              Popular Destinations
            </h3>
            <nav className="site-footer-nav">
              <Link to="/himachal/treks" className="site-footer-link">Himachal Pradesh</Link>
              <Link to="/uttarakhand/treks" className="site-footer-link">Uttarakhand</Link>
              <Link to="/kashmir/treks" className="site-footer-link">Kashmir</Link>
              <Link to="/ladakh/treks" className="site-footer-link">Ladakh</Link>
              <a href="#destinations" className="site-footer-link">View All</a>
            </nav>
          </div>

          {/* Contact & Support */}
          <div className="site-footer-column">
            <h3 className="site-footer-column-title">
              <span className="site-footer-icon">📞</span>
              Contact Us
            </h3>
            <div className="site-footer-contact">
              <div className="site-footer-contact-item">
                <svg className="site-footer-contact-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <a href="tel:+917649999544" className="site-footer-contact-link">+91 76499 99544</a>
              </div>
              <div className="site-footer-contact-item">
                <svg className="site-footer-contact-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <span>info@indiaholidaydestination.com</span>
              </div>
              <div className="site-footer-contact-item">
                <svg className="site-footer-contact-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>New Delhi, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="site-footer-newsletter">
          <div className="site-footer-newsletter-content">
            <h3 className="site-footer-newsletter-title">📧 Stay Updated</h3>
            <p className="site-footer-newsletter-text">Get the latest travel tips and exclusive offers</p>
            <form className="site-footer-newsletter-form">
              <input
                type="email"
                placeholder="Enter your email"
                className="site-footer-newsletter-input"
              />
              <button type="submit" className="site-footer-newsletter-button">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="site-footer-bottom">
          <div className="site-footer-bottom-content">
            <p className="site-footer-copyright">
              © {year} India Holiday Destination. All rights reserved.
            </p>
            <div className="site-footer-legal">
              <a href="#" className="site-footer-legal-link">Privacy Policy</a>
              <span className="site-footer-legal-separator">•</span>
              <a href="#" className="site-footer-legal-link">Terms of Service</a>
              <span className="site-footer-legal-separator">•</span>
              <a href="#" className="site-footer-legal-link">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
