import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './TriundTrek.css'
import TrekDetailSkeleton from '../../../components/skeleton/TrekDetailSkeleton'

import triundHero1 from '../../../img/triund_trek_1.jpg'
import triundHero2 from '../../../img/triund_trek_2.webp'
import triundHero3 from '../../../img/triund_trek_3.webp'
import triundHero4 from '../../../img/triund_trek.jpg'

function renderBoldMd(text) {
  // Supports simple markdown bold: **like this**
  const parts = String(text ?? '').split('**')
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={`b-${i}`}>{part}</strong>
    ) : (
      <span key={`t-${i}`}>{part}</span>
    ),
  )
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

  const [isPageLoading, setIsPageLoading] = useState(true)
  const [slideIdx, setSlideIdx] = useState(0)
  const [isHeroPaused, setIsHeroPaused] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [isTabsStuck, setIsTabsStuck] = useState(false)
  const [isAboutExpanded, setIsAboutExpanded] = useState(false)
  const [isQueryOpen, setIsQueryOpen] = useState(false)
  const [queryForm, setQueryForm] = useState({ name: '', phone: '', email: '', trekDate: '' })
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false)
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0)
  const [headerH, setHeaderH] = useState(0)
  const [isReviewFormOpen, setIsReviewFormOpen] = useState(true)
  const [reviewForm, setReviewForm] = useState({ name: '', rating: 5, comment: '' })
  const tabsSentinelRef = useRef(null)
  const queryNameRef = useRef(null)

  // Show a full-page skeleton until hero media is decoded/loaded.
  useEffect(() => {
    let cancelled = false

    const minDelay = new Promise((r) => window.setTimeout(r, 3000)) // Minimum 3 seconds loading time
    const loadOne = (src) =>
      new Promise((resolve) => {
        const img = new Image()
        img.src = src
        const done = () => resolve()

        if (typeof img.decode === 'function') {
          img.decode().then(done).catch(done)
          return
        }

        img.onload = done
        img.onerror = done
      })

    Promise.all([minDelay, ...heroSlides.map((s) => loadOne(s.src))]).then(() => {
      if (cancelled) return
      setIsPageLoading(false)
    })

    return () => {
      cancelled = true
    }
  }, [heroSlides])

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!mq) return
    const apply = () => setPrefersReducedMotion(Boolean(mq.matches))
    apply()
    mq.addEventListener?.('change', apply)
    return () => mq.removeEventListener?.('change', apply)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) return
    if (isPageLoading) return
    if (isHeroPaused || isQueryOpen) return
    const id = window.setInterval(() => {
      setSlideIdx((i) => (i + 1) % heroSlides.length)
    }, 5200)
    return () => window.clearInterval(id)
  }, [heroSlides.length, isHeroPaused, isQueryOpen, isPageLoading, prefersReducedMotion])

  useEffect(() => {
    if (isPageLoading) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (isPhotoModalOpen) closePhotoModal()
        if (isQueryOpen) setIsQueryOpen(false)
      }
      if (isQueryOpen) return
      if (isPhotoModalOpen) {
        if (e.key === 'ArrowLeft') setSelectedPhotoIndex((i) => (i - 1 + heroSlides.length) % heroSlides.length)
        if (e.key === 'ArrowRight') setSelectedPhotoIndex((i) => (i + 1) % heroSlides.length)
        return
      }
      if (e.key === 'ArrowLeft') setSlideIdx((i) => (i - 1 + heroSlides.length) % heroSlides.length)
      if (e.key === 'ArrowRight') setSlideIdx((i) => (i + 1) % heroSlides.length)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [heroSlides.length, isPageLoading, isQueryOpen, isPhotoModalOpen])

  useEffect(() => {
    if (!isQueryOpen && !isPhotoModalOpen) return
    // Prevent background scroll while modal is open
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    // Focus first field for faster booking
    if (isQueryOpen) {
      const t = setTimeout(() => queryNameRef.current?.focus?.(), 0)
      return () => {
        clearTimeout(t)
        document.body.style.overflow = prevOverflow
      }
    }

    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [isQueryOpen, isPhotoModalOpen])

  // Keep a CSS var in sync with the sticky header height (so sticky tabs don't overlap the header).
  useEffect(() => {
    const root = document.documentElement
    const headerEl = document.querySelector('.header')

    const update = () => {
      const h = headerEl ? Math.ceil(headerEl.getBoundingClientRect().height) : 0
      setHeaderH(h)
      root.style.setProperty('--ihd-header-h', `${h}px`)
    }

    update()

    const ro = globalThis.ResizeObserver ? new ResizeObserver(update) : null
    if (ro && headerEl) ro.observe(headerEl)
    window.addEventListener('resize', update)

    return () => {
      if (ro) ro.disconnect()
      window.removeEventListener('resize', update)
      root.style.removeProperty('--ihd-header-h')
    }
  }, [])

  // Add a "stuck" class for visual polish (shadow/blur) only when tabs are actually sticky.
  useEffect(() => {
    if (isPageLoading) return
    const sentinel = tabsSentinelRef.current
    if (!sentinel || !globalThis.IntersectionObserver) return

    const topOffset = (Number.isFinite(headerH) ? headerH : 0) + 8

    const io = new IntersectionObserver(
      ([entry]) => setIsTabsStuck(!entry.isIntersecting),
      {
        root: null,
        threshold: 0,
        rootMargin: `-${topOffset}px 0px 0px 0px`,
      },
    )

    io.observe(sentinel)
    return () => io.disconnect()
  }, [headerH, isPageLoading])

  const todayISO = new Date().toISOString().slice(0, 10)

  const openQuery = () => setIsQueryOpen(true)
  const closeQuery = () => setIsQueryOpen(false)
  const openPhotoModal = (index) => {
    setSelectedPhotoIndex(index)
    setIsPhotoModalOpen(true)
  }
  const closePhotoModal = () => setIsPhotoModalOpen(false)

  const onSubmitQuery = (e) => {
    e.preventDefault()
    // No backend wired yet: keep it simple and confirm to the user.
    // You can later replace this with an API call / WhatsApp / email integration.
    window.alert('Thanks! Your booking query has been received. We will contact you shortly.')
    setIsQueryOpen(false)
    setQueryForm({ name: '', phone: '', email: '', trekDate: '' })
  }

  const onSubmitReview = (e) => {
    e.preventDefault()
    // No backend wired yet: keep it simple and confirm to the user.
    window.alert('Thank you for your review! Your review has been submitted and will be published after moderation.')
    setReviewForm({ name: '', rating: 5, comment: '' })
  }

  if (isPageLoading) {
    return <TrekDetailSkeleton />
  }

  return (
    <main className="triund-page">
      <section className="triund-hero" aria-label="Triund Trek hero">
        <div
          className="triund-hero__slides"
          onMouseEnter={() => setIsHeroPaused(true)}
          onMouseLeave={() => setIsHeroPaused(false)}
          onFocusCapture={() => setIsHeroPaused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setIsHeroPaused(false)
          }}
        >
          {heroSlides.map((s, i) => (
            <img
              key={s.src}
              className={`triund-hero__slide ${i === slideIdx ? 'triund-hero__slide--active' : ''}`}
              src={s.src}
              alt={s.alt}
              loading={i === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
          ))}
        </div>
        <div className="triund-hero__overlay" />

        <button
          type="button"
          className="triund-hero__nav triund-hero__nav--left"
          aria-label="Previous photo"
          onClick={() => setSlideIdx((i) => (i - 1 + heroSlides.length) % heroSlides.length)}
        >
          <svg className="triund-hero__navIcon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
              d="M15 18l-6-6 6-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button
          type="button"
          className="triund-hero__nav triund-hero__nav--right"
          aria-label="Next photo"
          onClick={() => setSlideIdx((i) => (i + 1) % heroSlides.length)}
        >
          <svg className="triund-hero__navIcon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
              d="M9 6l6 6-6 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <div className="triund-hero__content">
          <div className="triund-hero__panel">
            <div className="triund-hero__kicker">Himachal Pradesh</div>
            <h1 className="triund-hero__title">TRIUND TREK</h1>
            <p className="triund-hero__subtitle">A beginner-friendly Himalayan trek with stunning Dhauladhar views</p>

            <div className="triund-hero__details">
              <div className="triund-hero__detail">
                <span className="triund-hero__detailLabel">
                  <span className="triund-hero__detailIcon" aria-hidden="true">⏱️</span>
                  Duration
                </span>
                <span className="triund-hero__detailValue">2 days / ~9 km</span>
              </div>
              <div className="triund-hero__detail">
                <span className="triund-hero__detailLabel">
                  <span className="triund-hero__detailIcon" aria-hidden="true">📍</span>
                  Location
                </span>
                <span className="triund-hero__detailValue">McLeod Ganj, Dharamshala</span>
              </div>
            </div>
          </div>
        </div>
      </section>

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
                <div className="triund-spec__value">Karthani</div>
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
          
          </div>
        </div>
      </section>

      {/* Main content + fee box (right sticky) */}
      <section className="triund-body">
        <div className="triund-container triund-contentGrid">
          <article className="triund-article">
            {/* Sticky tabs: become sticky only after reaching this section */}
            <div ref={tabsSentinelRef} className="triund-tabsSentinel" aria-hidden="true" />
            <div className={`triund-tabsWrap ${isTabsStuck ? 'triund-tabsWrap--stuck' : ''}`}>
              <nav className="triund-tabs" aria-label="Triund trek sections">
                <a className="triund-tab" href="#itinerary">
                  Itinerary
                </a>
                <a className="triund-tab" href="#inclusions">
                  Inclusions
                </a>
                <a className="triund-tab" href="#faq">
                  FAQ
                </a>
                <a className="triund-tab" href="#reviews">
                  Reviews
                </a>
                <a className="triund-tab" href="#photos">
                  Photos
                </a>
                <a className="triund-tab triund-tab--primary" href="#trek-fee">
                  TRIUND TREK
                </a>
              </nav>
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

              <div className="triund-itin">
                <div className="triund-itinTop" role="list" aria-label="Itinerary quick facts">
                  <div className="triund-itinStat" role="listitem">
                    <div className="triund-itinStat__label">Total duration</div>
                    <div className="triund-itinStat__value">2 Days / 1 Night</div>
                  </div>
                  <div className="triund-itinStat" role="listitem">
                    <div className="triund-itinStat__label">Trek distance</div>
                    <div className="triund-itinStat__value">8–9 km (one way)</div>
                  </div>
                  <div className="triund-itinStat" role="listitem">
                    <div className="triund-itinStat__label">Highest altitude</div>
                    <div className="triund-itinStat__value">~9,350 ft</div>
                  </div>
                  <div className="triund-itinStat" role="listitem">
                    <div className="triund-itinStat__label">Best start time</div>
                    <div className="triund-itinStat__value">7:00–9:00 AM</div>
                  </div>
                </div>

                <ol className="triund-timeline" aria-label="Day-by-day itinerary">
                  <li className="triund-timelineItem">
                    <div className="triund-timelineDot" aria-hidden="true" />
                    <div className="triund-timelineCard">
                      <div className="triund-timelineHead">
                        <div className="triund-timelineDay">Day 1</div>
                        <div className="triund-timelineTitleRow">
                          <h3 className="triund-timelineTitle">McLeod Ganj → Triund Top</h3>
                          <span className="triund-timelineTag">Camp</span>
                        </div>
                        <div className="triund-timelineChips" aria-label="Day 1 stats">
                          <span className="triund-chip">🥾 8–9 km</span>
                          <span className="triund-chip">⏱ 4–6 hrs</span>
                          <span className="triund-chip">📈 Steady ascent</span>
                        </div>
                      </div>

                      <ul className="triund-check" aria-label="Day 1 plan">
                        <li>Start from McLeod Ganj / Dharamkot in the morning.</li>
                        <li>Walk through oak &amp; rhododendron forests (well-marked trail).</li>
                        <li>Short rest stops at tea shops (Magic View Café area).</li>
                        <li>Reach Triund by afternoon; enjoy sunset on the ridge.</li>
                        <li>Overnight stay in tents.</li>
                      </ul>

                      <div className="triund-tip">
                        <strong>Pro tip:</strong> Carry 2L water, a rain layer, and warm clothing for the campsite night.
                      </div>
                    </div>
                  </li>

                  <li className="triund-timelineItem">
                    <div className="triund-timelineDot" aria-hidden="true" />
                    <div className="triund-timelineCard">
                      <div className="triund-timelineHead">
                        <div className="triund-timelineDay">Day 2</div>
                        <div className="triund-timelineTitleRow">
                          <h3 className="triund-timelineTitle">Sunrise → Return to McLeod Ganj</h3>
                          <span className="triund-timelineTag triund-timelineTag--return">Return</span>
                        </div>
                        <div className="triund-timelineChips" aria-label="Day 2 stats">
                          <span className="triund-chip">🥾 8–9 km</span>
                          <span className="triund-chip">⏱ 3–5 hrs</span>
                          <span className="triund-chip">📉 Descent</span>
                        </div>
                      </div>

                      <ul className="triund-check" aria-label="Day 2 plan">
                        <li>Catch sunrise views from the ridge.</li>
                        <li>Breakfast at campsite (seasonal availability).</li>
                        <li>Descend back to Dharamkot / McLeod Ganj.</li>
                        <li>Trip ends by afternoon.</li>
                      </ul>

                      <div className="triund-tip">
                        <strong>Pro tip:</strong> Keep a buffer for breaks and photo stops—descent is faster but knees can feel it.
                      </div>
                    </div>
                  </li>
                </ol>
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

            <section className="triund-section triund-section--flat" aria-label="About Triund Trek">
              <h2 className="triund-h2">About Triund Trek</h2>

              <div id="triund-about-content">
              <p className={`triund-p ${isAboutExpanded ? '' : 'triund-aboutClamp'}`}>
                {renderBoldMd(
                  "The **Triund Trek** is one of the most popular and beginner-friendly Himalayan treks located near **McLeod Ganj in Dharamshala, Himachal Pradesh**. This scenic trek takes you to an altitude of approximately **2,850 meters (9,350 feet)** and offers breathtaking panoramic views of the **Dhauladhar mountain range** on one side and the lush **Kangra Valley** on the other. Covering a distance of around **8–9 kilometers one way**, the Triund trek can be comfortably completed in **4 to 6 hours**, making it an ideal choice for first-time trekkers, solo travelers, and weekend adventure enthusiasts.",
                )}
              </p>

              {isAboutExpanded && (
                <>
                  <p className="triund-p triund-p--spaced">
                    {renderBoldMd(
                      "Starting from **McLeod Ganj or Dharamkot**, the Triund trekking route passes through dense forests of **oak and rhododendron**, with well-defined trails and gradual ascents. The final stretch becomes slightly steep, rewarding trekkers with stunning views at the Triund top. Along the route, trekkers can find small tea shops such as the famous **Magic View Café**, which adds convenience and rest points during the hike. Due to its accessibility and natural beauty, the Triund trek is often considered one of the **best short treks in Himachal Pradesh**.",
                    )}
                  </p>

                  <p className="triund-p triund-p--spaced">
                    {renderBoldMd(
                      "The **best time to visit Triund Trek** is from **March to June** and **September to November**, when the weather remains pleasant and the mountain views are clear. During these months, daytime temperatures range between **10°C to 25°C**, while nights can be cooler, especially at the campsite. The trek is also popular in winter from **December to February** for snow lovers, though snowfall makes the trail more challenging and suitable only for experienced trekkers. The monsoon season from **July to August** is generally avoided due to slippery paths and the risk of landslides.",
                    )}
                  </p>

                  <p className="triund-p triund-p--spaced">
                    {renderBoldMd(
                      "Overnight stay at Triund is usually done through **camping**, with tents available at the top or arranged through local tour operators. Basic food facilities such as tea, maggi, and simple meals are available seasonally, but trekkers are advised to carry sufficient water, warm clothing, and essential supplies. No special trekking permit is required for the Triund trek, which further adds to its popularity among travelers looking for a hassle-free Himalayan trekking experience.",
                    )}
                  </p>

                  <p className="triund-p triund-p--spaced">
                    {renderBoldMd(
                      "Overall, the **Triund Trek in Dharamshala** is a perfect blend of adventure, natural beauty, and ease of access. With its short duration, moderate difficulty level, and stunning sunrise and sunset views, it stands out as a must-do trek for anyone planning a trip to **McLeod Ganj or Dharamshala** and searching for the **best trekking experience in Himachal Pradesh**.",
                    )}
                  </p>
                </>
              )}
              </div>

              <button
                type="button"
                className="triund-readMoreBtn"
                onClick={() => setIsAboutExpanded((v) => !v)}
                aria-expanded={isAboutExpanded}
                aria-controls="triund-about-content"
              >
                {isAboutExpanded ? 'Read less' : 'Read more'}
              </button>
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

            <section id="reviews" className="triund-section triund-section--flat">
              <h2 className="triund-h2">Reviews &amp; Ratings</h2>
              
              {/* Simple Rating Summary */}
              <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-4xl font-heading font-bold text-orange-600">4.8</div>
                    <div className="flex items-center gap-0.5 mt-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span key={star} className="text-sm text-yellow-400">★</span>
                      ))}
                    </div>
                    <div className="text-xs text-gray-600 mt-1">247 reviews</div>
                  </div>
                </div>
              </div>

              {/* Reviews List - Show only 2 (Above Write Review) */}
              <div className="mb-6 space-y-4">
                {[
                  {
                    name: 'Rajesh Kumar',
                    rating: 5,
                    date: '2 weeks ago',
                    text: 'Amazing experience! The trek was well-organized and the guide was very helpful. The views from Triund top are absolutely breathtaking. Highly recommend for beginners.'
                  },
                  {
                    name: 'Priya Sharma',
                    rating: 5,
                    date: '1 month ago',
                    text: 'Perfect weekend getaway! The campsite was clean and the food was good. Sunrise views were magical. The trail is moderate and suitable for first-time trekkers.'
                  }
                ].map((review, index) => (
                  <div key={index} className="p-4 bg-white rounded-lg border border-gray-200">
                    <div className="flex items-start gap-3 mb-2">
                      <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-heading font-semibold text-sm">
                        {review.name.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-heading font-semibold text-gray-900 text-sm">{review.name}</h4>
                          <span className="text-xs text-gray-500">{review.date}</span>
                        </div>
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <span 
                              key={star} 
                              className={`text-xs ${star <= review.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                            >
                              ★
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed ml-13">{review.text}</p>
                  </div>
                ))}
              </div>

              {/* Review Form - Always Open */}
              <div className="p-5 bg-white rounded-lg border border-gray-200">
                <h3 className="font-heading text-lg font-semibold text-gray-900 mb-4">Write a Review</h3>
                <form onSubmit={onSubmitReview} className="space-y-4">
                  <div>
                    <input
                      type="text"
                      value={reviewForm.name}
                      onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                      placeholder="Your Name"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-sm"
                      required
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewForm({ ...reviewForm, rating: star })}
                          className={`text-base ${star <= reviewForm.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <textarea
                      value={reviewForm.comment}
                      onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                      placeholder="Write your review..."
                      rows="3"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none resize-none text-sm"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-heading font-semibold rounded-lg transition-colors text-sm"
                  >
                    Submit Review
                  </button>
                </form>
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
                    onClick={() => openPhotoModal(i)}
                    aria-label={`Open photo ${i + 1}`}
                  >
                    <img src={p.src} alt={p.alt} />
                  </button>
                ))}
              </div>
            </section>
          </article>

          <aside id="trek-fee" className="triund-fee">
            <div className="triund-feeCard" aria-label="Trek fee">
              <div className="triund-feeCard__head">
                <div className="triund-feeCard__title">TRIUND TREK</div>
                <button type="button" className="triund-feeCard__heart" aria-label="Save trek">
                  ♡
                </button>
              </div>

              <div className="triund-feeCard__priceRow">
                <div className="triund-feeCard__currency">₹</div>
                <div className="triund-feeCard__price">999</div>
                <div className="triund-feeCard__perPerson">per person</div>
              </div>

              <div className="triund-feeCard__small">No additional charges</div>
              <div className="triund-feeCard__discount">Group discount: 20% off for groups</div>

              <button type="button" className="triund-feeCard__notify" onClick={openQuery}>
                Query now for booking
              </button>

              <div className="triund-feeCard__links">
                <a href="#inclusions">Inclusions &amp; Exclusions</a>
                <a href="#faq">FAQ</a>
                <a href="#reviews">Reviews</a>
                <a href="#itinerary">Itinerary</a>
                <a href="#photos">Photos</a>
              </div>

              <div className="triund-feeCard__footer">Share your details to book your slot</div>
            </div>

            <div className="triund-relatedTreks">
              <h3 className="triund-relatedTreks__title">Related Treks</h3>
              <ul className="triund-relatedTreks__list">
                <li>
                  <Link to="/#treks" className="triund-relatedTreks__link">Hampta Pass Trek</Link>
                  <span className="triund-relatedTreks__meta">Manali · Difficult</span>
                </li>
                <li>
                  <Link to="/#treks" className="triund-relatedTreks__link">Kheerganga Trek</Link>
                  <span className="triund-relatedTreks__meta">Parvati Valley · Moderate</span>
                </li>
                <li>
                  <Link to="/#treks" className="triund-relatedTreks__link">Bhrigu Lake Trek</Link>
                  <span className="triund-relatedTreks__meta">Manali · Moderate</span>
                </li>
                <li>
                  <Link to="/#treks" className="triund-relatedTreks__link">Beas Kund Trek</Link>
                  <span className="triund-relatedTreks__meta">Manali · Moderate</span>
                </li>
                <li>
                  <Link to="/#treks" className="triund-relatedTreks__link">Kareri Lake Trek</Link>
                  <span className="triund-relatedTreks__meta">Kangra · Moderate</span>
                </li>
              </ul>
              <Link to="/#treks" className="triund-relatedTreks__all">View all Himachal treks →</Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Bottom booking bar */}
      <div className="triund-bookbar" role="region" aria-label="Book Triund Trek">
        <div className="triund-bookbar__inner">
          <div className="triund-bookbar__price">
            <div className="triund-bookbar__from">From</div>
            <div className="triund-bookbar__amount">
              <span className="triund-bookbar__currency">₹</span>999
              <span className="triund-bookbar__perPerson"> per person</span>
            </div>
            <div className="triund-bookbar__tax">No additional charges • 20% group discount</div>
          </div>

          <button type="button" className="triund-bookbar__btn" onClick={openQuery}>
            Query Now
          </button>
        </div>
      </div>

      {isQueryOpen && (
        <div className="triund-modalOverlay" role="presentation" onClick={closeQuery}>
          <div
            className="triund-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Booking query form"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="triund-modal__head">
              <div className="triund-modal__title">Query now for booking</div>
              <button type="button" className="triund-modal__close" onClick={closeQuery} aria-label="Close">
                ×
              </button>
            </div>

            <form className="triund-form" onSubmit={onSubmitQuery}>
              <label className="triund-field">
                <span className="triund-field__label">Name</span>
                <input
                  ref={queryNameRef}
                  type="text"
                  name="name"
                  value={queryForm.name}
                  onChange={(e) => setQueryForm((s) => ({ ...s, name: e.target.value }))}
                  placeholder="Your name"
                  required
                />
              </label>

              <label className="triund-field">
                <span className="triund-field__label">Phone No</span>
                <input
                  type="tel"
                  name="phone"
                  value={queryForm.phone}
                  onChange={(e) => setQueryForm((s) => ({ ...s, phone: e.target.value }))}
                  placeholder="10-digit mobile number"
                  inputMode="numeric"
                  autoComplete="tel"
                  required
                />
              </label>

              <label className="triund-field">
                <span className="triund-field__label">Email</span>
                <input
                  type="email"
                  name="email"
                  value={queryForm.email}
                  onChange={(e) => setQueryForm((s) => ({ ...s, email: e.target.value }))}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </label>

              <label className="triund-field">
                <span className="triund-field__label">Trek Date</span>
                <input
                  type="date"
                  name="trekDate"
                  value={queryForm.trekDate}
                  onChange={(e) => setQueryForm((s) => ({ ...s, trekDate: e.target.value }))}
                  min={todayISO}
                  required
                />
              </label>

              <button type="submit" className="triund-form__submit">
                Submit Query
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Photo Modal */}
      {isPhotoModalOpen && (
        <div className="triund-photoModalOverlay" role="presentation" onClick={closePhotoModal}>
          <div
            className="triund-photoModal"
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="triund-photoModal__header">
              <span className="triund-photoModal__counter">
                {selectedPhotoIndex + 1} / {heroSlides.length}
              </span>
              <button
                type="button"
                className="triund-photoModal__close"
                onClick={closePhotoModal}
                aria-label="Close photo viewer"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d="M18 6L6 18M6 6l12 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </header>
            <div className="triund-photoModal__body">
              <button
                type="button"
                className="triund-photoModal__nav triund-photoModal__nav--left"
                onClick={(e) => { e.stopPropagation(); setSelectedPhotoIndex((i) => (i - 1 + heroSlides.length) % heroSlides.length); }}
                aria-label="Previous photo"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d="M15 18l-6-6 6-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div className="triund-photoModal__content">
                <img
                  src={heroSlides[selectedPhotoIndex].src}
                  alt={heroSlides[selectedPhotoIndex].alt}
                  className="triund-photoModal__img"
                />
              </div>
              <button
                type="button"
                className="triund-photoModal__nav triund-photoModal__nav--right"
                onClick={(e) => { e.stopPropagation(); setSelectedPhotoIndex((i) => (i + 1) % heroSlides.length); }}
                aria-label="Next photo"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

