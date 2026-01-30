import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './TriundTrek.css'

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

  const [slideIdx, setSlideIdx] = useState(0)
  const [isTabsStuck, setIsTabsStuck] = useState(false)
  const [isAboutExpanded, setIsAboutExpanded] = useState(false)
  const [headerH, setHeaderH] = useState(0)
  const tabsSentinelRef = useRef(null)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') setSlideIdx((i) => (i - 1 + heroSlides.length) % heroSlides.length)
      if (e.key === 'ArrowRight') setSlideIdx((i) => (i + 1) % heroSlides.length)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [heroSlides.length])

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
  }, [headerH])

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
                <a className="triund-tab" href="#photos">
                  Photos
                </a>
                <a className="triund-tab triund-tab--primary" href="#trek-fee">
                  Trek Fee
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

          <aside id="trek-fee" className="triund-fee">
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

      {/* Bottom booking bar */}
      <div className="triund-bookbar" role="region" aria-label="Book Triund Trek">
        <div className="triund-bookbar__inner">
          <div className="triund-bookbar__price">
            <div className="triund-bookbar__from">From</div>
            <div className="triund-bookbar__amount">
              <span className="triund-bookbar__currency">₹</span>2,999
            </div>
            <div className="triund-bookbar__tax">+ 5% GST</div>
          </div>

          <a className="triund-bookbar__btn" href="#trek-fee">
            Book Now
          </a>
        </div>
      </div>
    </main>
  )
}

