import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import './TriundTrek.css'

import fallbackHero from '../../../img/honeymoon-tour-package.jpg'

function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function TriundTrek() {
  const heroSlides = useMemo(
    () => [
      {
        src: fallbackHero,
        alt: 'Triund Trek trail in the Himalayas',
      },
      // You can replace/add more Triund photos later.
      {
        src: fallbackHero,
        alt: 'Triund Trek mountain views',
      },
    ],
    [],
  )

  const [slideIdx, setSlideIdx] = useState(0)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') setSlideIdx((i) => (i - 1 + heroSlides.length) % heroSlides.length)
      if (e.key === 'ArrowRight') setSlideIdx((i) => (i + 1) % heroSlides.length)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [heroSlides.length])

  const slide = heroSlides[slideIdx]

  return (
    <main className="triund-page">
      <section className="triund-hero" aria-label="Triund Trek hero">
        <img className="triund-hero__img" src={slide.src} alt={slide.alt} />
        <div className="triund-hero__overlay" />

        <button
          type="button"
          className="triund-hero__nav triund-hero__nav--left"
          aria-label="Previous photo"
          onClick={() => setSlideIdx((i) => (i - 1 + heroSlides.length) % heroSlides.length)}
        >
          ‹
        </button>
        <button
          type="button"
          className="triund-hero__nav triund-hero__nav--right"
          aria-label="Next photo"
          onClick={() => setSlideIdx((i) => (i + 1) % heroSlides.length)}
        >
          ›
        </button>

        <div className="triund-hero__content">
          <div className="triund-hero__kicker">Himachal Pradesh</div>
          <h1 className="triund-hero__title">TRIUND TREK</h1>
          <p className="triund-hero__subtitle">A beginner-friendly Himalayan trek with stunning Dhauladhar views</p>
        </div>
      </section>

      {/* Floating action buttons (right side) */}
      <div className="triund-fab" aria-label="Quick actions">
        <button type="button" className="triund-fab__btn" onClick={() => scrollToId('itinerary')}>
          Itinerary
        </button>
        <button type="button" className="triund-fab__btn" onClick={() => scrollToId('photos')}>
          Photos
        </button>
      </div>

      <section className="triund-body">
        <div className="triund-container">
          <div className="triund-breadcrumb">
            <Link to="/" className="triund-breadcrumb__link">
              Home
            </Link>
            <span className="triund-breadcrumb__sep">/</span>
            <span className="triund-breadcrumb__current">Triund Trek</span>
          </div>

          <div className="triund-grid">
            <article className="triund-card">
              <h2 className="triund-h2">Overview</h2>
              <p className="triund-p">
                Triund Trek is one of the most popular short treks near McLeod Ganj (Dharamshala). It’s perfect for
                first-time trekkers, with a steady climb through forest trails and a rewarding ridge-top campsite.
              </p>
              <div className="triund-facts">
                <div className="triund-fact">
                  <div className="triund-fact__label">Difficulty</div>
                  <div className="triund-fact__value">Moderate</div>
                </div>
                <div className="triund-fact">
                  <div className="triund-fact__label">Duration</div>
                  <div className="triund-fact__value">2 Days / 1 Night</div>
                </div>
                <div className="triund-fact">
                  <div className="triund-fact__label">Base</div>
                  <div className="triund-fact__value">McLeod Ganj</div>
                </div>
                <div className="triund-fact">
                  <div className="triund-fact__label">Best season</div>
                  <div className="triund-fact__value">Mar–Jun, Sep–Dec</div>
                </div>
              </div>
            </article>

            <aside className="triund-side">
              <div className="triund-sideCard">
                <div className="triund-sideCard__title">Quick Contact</div>
                <div className="triund-sideCard__text">Need help choosing dates or planning the trek?</div>
                <a className="triund-sideCard__cta" href="tel:+910000000000">
                  Call Now
                </a>
                <a className="triund-sideCard__cta triund-sideCard__cta--ghost" href="mailto:support@indiaholidaydestination.com">
                  Email Us
                </a>
              </div>
            </aside>
          </div>

          <section id="itinerary" className="triund-section">
            <h2 className="triund-h2">Itinerary</h2>

            <div className="triund-itinerary">
              <div className="triund-day">
                <div className="triund-day__badge">Day 1</div>
                <div className="triund-day__content">
                  <div className="triund-day__title">McLeod Ganj → Triund Top</div>
                  <ul className="triund-ul">
                    <li>Start from McLeod Ganj / Dharamkot (morning).</li>
                    <li>Forest trail + gradual ascent with viewpoints.</li>
                    <li>Reach Triund by afternoon, enjoy sunset over the Dhauladhars.</li>
                    <li>Overnight stay at campsite.</li>
                  </ul>
                </div>
              </div>

              <div className="triund-day">
                <div className="triund-day__badge">Day 2</div>
                <div className="triund-day__content">
                  <div className="triund-day__title">Sunrise → Return to McLeod Ganj</div>
                  <ul className="triund-ul">
                    <li>Early sunrise viewpoint and breakfast.</li>
                    <li>Descend back to Dharamkot / McLeod Ganj.</li>
                    <li>Trip ends by afternoon.</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section id="photos" className="triund-section">
            <h2 className="triund-h2">Photos</h2>
            <p className="triund-p">Add your Triund trek photos here. Right now it uses a placeholder image.</p>
            <div className="triund-photos">
              {heroSlides.map((p, i) => (
                <button
                  key={`${p.alt}-${i}`}
                  type="button"
                  className="triund-photo"
                  onClick={() => setSlideIdx(i)}
                  aria-label={`Open photo ${i + 1}`}
                >
                  <img src={p.src} alt={p.alt} />
                </button>
              ))}
            </div>
          </section>
        </div>
      </section>

      {/* Bottom advisor bar (like screenshot) */}
      <section className="triund-advisor" aria-label="Trek advisor banner">
        <div className="triund-advisor__inner">
          <div className="triund-advisor__left">
            <div className="triund-advisor__title">Have questions? Speak to our expert Trek Advisors</div>
          </div>
          <div className="triund-advisor__right">
            <div className="triund-advisor__text">
              We can help you choose the right trek. Share your fitness level and preferred months to get the best
              plan.
            </div>
            <a className="triund-advisor__link" href="tel:+910000000000">
              Request a Callback
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

