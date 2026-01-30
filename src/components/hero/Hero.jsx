import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-heading">
            Explore India with Honest Travel Blogs, Tips & Custom Tours
          </h1>
          <div className="hero-buttons">
            <button className="hero-button primary">
              Read Blog
            </button>
            <button className="hero-button secondary">
              View Packages
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
