import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import './TriundTrek.css'

import triundHero1 from '../../../img/triund_trek_1.jpg'
import triundHero2 from '../../../img/triund_trek_2.webp'
import triundHero3 from '../../../img/triund_trek_3.webp'
import triundHero4 from '../../../img/triund_trek.jpg'

function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function TriundTrek() {
  const heroSlides = useMemo(
    () => [
      {
        src: triundHero1,
        alt: 'Triund Trek campsite view',
      },
      {
        src: triundHero2,
        alt: 'Triund Trek mountain view',
      },
      {
        src: triundHero3,
        alt: 'Triund Trek trail view',
      },
      {
        src: triundHero4,
        alt: 'Triund Trek welcome sign view',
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

      {/* Key facts (Indiahikes-style icon grid) */}
      <section className="triund-specs" aria-label="Key trek information">
        <div className="triund-container">
          <div className="triund-specsGrid">
            <div className="triund-spec">
              <div className="triund-spec__icon" aria-hidden="true">📶</div>
              <div>
                <div className="triund-spec__label">Trek Difficulty</div>
                <div className="triund-spec__value">Moderate</div>
              </div>
            </div>
            <div className="triund-spec">
              <div className="triund-spec__icon" aria-hidden="true">⏱️</div>
              <div>
                <div className="triund-spec__label">Trek Duration</div>
                <div className="triund-spec__value">2 days / ~9 km</div>
              </div>
            </div>
            <div className="triund-spec">
              <div className="triund-spec__icon" aria-hidden="true">⛰️</div>
              <div>
                <div className="triund-spec__label">Highest Altitude</div>
                <div className="triund-spec__value">~9,350 ft</div>
              </div>
            </div>
            <div className="triund-spec">
              <div className="triund-spec__icon" aria-hidden="true">👥</div>
              <div>
                <div className="triund-spec__label">Suitable For</div>
                <div className="triund-spec__value">10 years and above</div>
              </div>
            </div>

            <div className="triund-spec">
              <div className="triund-spec__icon" aria-hidden="true">📍</div>
              <div>
                <div className="triund-spec__label">Basecamp</div>
                <div className="triund-spec__value">McLeod Ganj</div>
              </div>
            </div>
            <div className="triund-spec">
              <div className="triund-spec__icon" aria-hidden="true">⛺</div>
              <div>
                <div className="triund-spec__label">Accommodation</div>
                <div className="triund-spec__value">Tents</div>
              </div>
            </div>
            <div className="triund-spec">
              <div className="triund-spec__icon" aria-hidden="true">🏃</div>
              <div>
                <div className="triund-spec__label">Fitness Criteria</div>
                <div className="triund-spec__value">5 km in 40 mins</div>
              </div>
            </div>
            <div className="triund-spec">
              <div className="triund-spec__icon" aria-hidden="true">🧳</div>
              <div>
                <div className="triund-spec__label">Pickup Details</div>
                <div className="triund-spec__value">McLeod Ganj (morning)</div>
              </div>
            </div>

            <div className="triund-spec">
              <div className="triund-spec__icon" aria-hidden="true">🕓</div>
              <div>
                <div className="triund-spec__label">Dropoff Details</div>
                <div className="triund-spec__value">McLeod Ganj (afternoon)</div>
              </div>
            </div>
            <div className="triund-spec">
              <div className="triund-spec__icon" aria-hidden="true">🎒</div>
              <div>
                <div className="triund-spec__label">Gear Rentals</div>
                <div className="triund-spec__value">Available</div>
              </div>
            </div>
            <div className="triund-spec">
              <div className="triund-spec__icon" aria-hidden="true">🧥</div>
              <div>
                <div className="triund-spec__label">Cloakroom</div>
                <div className="triund-spec__value">Available</div>
              </div>
            </div>
            <div className="triund-spec">
              <div className="triund-spec__icon" aria-hidden="true">🐴</div>
              <div>
                <div className="triund-spec__label">Offloading</div>
                <div className="triund-spec__value">Available</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main content + fee box (right sticky) */}
      <section className="triund-body">
        <div className="triund-container triund-contentGrid">
          <article className="triund-article">
            <div className="triund-backRow">
              <Link to="/" className="triund-backLink">
                ← Back to Home
              </Link>
            </div>

            <h2 className="triund-article__title">A ridge walk to one of Himachal’s best panoramas</h2>
            <p className="triund-p">
              Triund is loved for its quick access, safe trail, and big-mountain views. In just a few hours from
              McLeod Ganj, you reach a wide ridge where the Dhauladhar range rises dramatically in front of you.
            </p>
            <p className="triund-p triund-p--spaced">
              If you want a short Himalayan trek that still feels like an adventure—sunset views, a cozy campsite, and
              a refreshing descent—Triund is a perfect pick.
            </p>

            <div className="triund-highlight">
              <div className="triund-highlight__icon" aria-hidden="true">
                ❄
              </div>
              <div className="triund-highlight__text">
                Watch here:{' '}
                <a className="triund-highlight__link" href="https://www.youtube.com" target="_blank" rel="noreferrer">
                  What the Triund Trek looks like in winter
                </a>
              </div>
            </div>

            <img className="triund-article__img" src={triundHero2} alt="Triund Trek view" />

            <section id="itinerary" className="triund-section triund-section--flat">
              <h2 className="triund-h2">Itinerary</h2>

              <div className="triund-itinerary">
                <div className="triund-day">
                  <div className="triund-day__badge">Day 1</div>
                  <div className="triund-day__content">
                    <div className="triund-day__title">McLeod Ganj → Triund Top</div>
                    <ul className="triund-ul">
                      <li>Start from McLeod Ganj / Dharamkot (morning).</li>
                      <li>Forest trail + gradual ascent with viewpoints.</li>
                      <li>Reach Triund by afternoon, sunset over the Dhauladhars.</li>
                      <li>Overnight stay in tents.</li>
                    </ul>
                  </div>
                </div>

                <div className="triund-day">
                  <div className="triund-day__badge">Day 2</div>
                  <div className="triund-day__content">
                    <div className="triund-day__title">Sunrise → Return to McLeod Ganj</div>
                    <ul className="triund-ul">
                      <li>Sunrise view + breakfast.</li>
                      <li>Descend back to Dharamkot / McLeod Ganj.</li>
                      <li>Trip ends by afternoon.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            <section id="inclusions" className="triund-section triund-section--flat">
              <h2 className="triund-h2">Inclusions &amp; Exclusions</h2>

              <div className="triund-twoCol">
                <div className="triund-box triund-box--good">
                  <div className="triund-box__title">Inclusions</div>
                  <ul className="triund-ul triund-ul--tight">
                    <li>Experienced trek leader / local guide.</li>
                    <li>Accommodation in tents (sharing).</li>
                    <li>Sleeping bag + sleeping mat (if provided by organizer).</li>
                    <li>Meals during the trek (Dinner Day 1 to Breakfast Day 2).</li>
                    <li>Basic first-aid and support.</li>
                  </ul>
                </div>

                <div className="triund-box triund-box--bad">
                  <div className="triund-box__title">Exclusions</div>
                  <ul className="triund-ul triund-ul--tight">
                    <li>Travel to/from McLeod Ganj.</li>
                    <li>Personal expenses (snacks, tips, shopping).</li>
                    <li>Personal trek gear (shoes, jacket, headlamp, etc.).</li>
                    <li>Offloading / mule / porter charges (optional).</li>
                    <li>Insurance (optional add-on).</li>
                  </ul>
                </div>
              </div>
            </section>

            <section id="faq" className="triund-section triund-section--flat">
              <h2 className="triund-h2">FAQ</h2>

              <div className="triund-faq">
                <details className="triund-faqItem">
                  <summary className="triund-faqQ">Is Triund Trek good for beginners?</summary>
                  <div className="triund-faqA">
                    Yes. The trail is well-marked and the climb is steady. If you can walk continuously for 2–3 hours,
                    you can comfortably do Triund with basic preparation.
                  </div>
                </details>

                <details className="triund-faqItem">
                  <summary className="triund-faqQ">What is the best time to do Triund Trek?</summary>
                  <div className="triund-faqA">
                    March–June and September–December are great for clear views. During monsoon (Jul–Aug) the trail can
                    be slippery; in peak winter there can be snow.
                  </div>
                </details>

                <details className="triund-faqItem">
                  <summary className="triund-faqQ">What should I pack?</summary>
                  <div className="triund-faqA">
                    Trek shoes, warm layers, rain jacket, headlamp, water bottle, sunscreen, cap, basic medicines, and
                    a small daypack. Avoid carrying heavy bags.
                  </div>
                </details>

                <details className="triund-faqItem">
                  <summary className="triund-faqQ">Is mobile network available?</summary>
                  <div className="triund-faqA">
                    Network is patchy. You may get intermittent signal at some points, but don’t depend on it. Carry
                    cash and keep emergency contacts informed before you start.
                  </div>
                </details>

                <details className="triund-faqItem">
                  <summary className="triund-faqQ">Are toilets available on the trek?</summary>
                  <div className="triund-faqA">
                    Basic toilets are usually available at the campsite/near stalls depending on season. Carry toilet
                    paper and follow leave-no-trace guidelines.
                  </div>
                </details>
              </div>
            </section>

            <section id="photos" className="triund-section triund-section--flat">
              <h2 className="triund-h2">Photos</h2>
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
          </article>

          <aside className="triund-fee">
            <div className="triund-feeCard" aria-label="Trek fee">
              <div className="triund-feeCard__head">
                <div className="triund-feeCard__title">Trek Fee</div>
                <button type="button" className="triund-feeCard__heart" aria-label="Save trek">
                  ♡
                </button>
              </div>

              <div className="triund-feeCard__priceRow">
                <div className="triund-feeCard__currency">₹</div>
                <div className="triund-feeCard__price">2,999</div>
              </div>

              <div className="triund-feeCard__small">+ 5% GST</div>

              <div className="triund-feeCard__sectionTitle">Optional Additions</div>
              <ul className="triund-feeCard__list">
                <li>₹450 Trek insurance</li>
                <li>₹800 Offloading (per bag)</li>
                <li>₹250 Rental (trek pole / jacket)</li>
              </ul>

              <button type="button" className="triund-feeCard__notify">
                Notify me of future dates
              </button>

              <div className="triund-feeCard__links">
                <a href="#inclusions">Inclusions &amp; Exclusions</a>
                <a href="#faq">FAQ</a>
                <a href="#itinerary">Itinerary</a>
                <a href="#photos">Photos</a>
              </div>

              <div className="triund-feeCard__footer">Select date to register</div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}

