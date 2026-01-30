import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import DestinationsSkeleton from '../skeleton/DestinationsSkeleton'

function Destinations() {
  const [isLoading, setIsLoading] = useState(true)

  const featureSlides = useMemo(
    () => [
      {
        title: 'JAPAN',
        subtitle: '12 Months.\n4 Seasons.\nA New Experience Every Time.',
        image: 'https://images.unsplash.com/photo-1549692520-acc6669e2f0c?auto=format&fit=crop&w=1400&q=80',
        footer: 'Plan your trip',
        rating: 4.8,
        reviews: 1240,
        price: '₹89,999',
        badge: 'Best Seller',
      },
      {
        title: 'HIMACHAL',
        subtitle: 'Valleys, temples, and mountain air.',
        image: 'https://www.creativeindiajourney.com/images/tourimgs/himachal-tour-india.jpg',
        footer: 'Explore Himachal',
        rating: 4.9,
        reviews: 2105,
        price: '₹24,999',
        badge: 'Popular',
      },
    ],
    [],
  )

  const destinations = useMemo(
    () => [
      {
        name: 'Himachal',
        image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=80',
        tours: 45,
        departures: 76,
        guests: 70905,
        rating: 4.8,
        reviews: 2105,
        price: '₹24,999',
        badge: 'Popular',
        description: 'Mountain paradise with scenic valleys',
      },
      {
        name: 'Uttarakhand',
        image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=900&q=80',
        tours: 22,
        departures: 63,
        guests: 16270,
        rating: 4.7,
        reviews: 892,
        price: '₹18,999',
        badge: 'New',
        description: 'Spiritual retreats and adventure',
      },
      {
        name: 'Kashmir',
        image: 'https://images.unsplash.com/photo-1470093851219-69951fcbb533?auto=format&fit=crop&w=900&q=80',
        tours: 11,
        departures: 20,
        guests: 20835,
        rating: 4.9,
        reviews: 1567,
        price: '₹32,999',
        badge: 'Premium',
        description: 'Heaven on earth awaits you',
      },
      {
        name: 'Ladakh',
        image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80',
        tours: 35,
        departures: 109,
        guests: 56766,
        rating: 4.8,
        reviews: 1890,
        price: '₹28,999',
        badge: 'Adventure',
        description: 'High altitude adventures',
      },
    ],
    [],
  )

  const [slideIdx, setSlideIdx] = useState(0)
  const prevSlide = () => setSlideIdx((i) => (i - 1 + featureSlides.length) % featureSlides.length)
  const nextSlide = () => setSlideIdx((i) => (i + 1) % featureSlides.length)

  // Simulate data loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000) // Minimum 3 seconds loading time

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <DestinationsSkeleton />
  }

  return (
    <section className="py-8 sm:py-11 bg-gradient-to-b from-gray-50 to-white" id="destinations">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-5 sm:mb-7">
          <div className="mb-4 md:mb-0">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-gray-900 mb-1.5 sm:mb-2">
              Popular Destinations
            </h2>
            <p className="font-body text-sm sm:text-base text-gray-600">
              Discover the most beautiful places in India
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a 
              href="/#packages" 
              className="font-body px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-all duration-300 font-medium whitespace-nowrap text-sm"
            >
              View Packages
            </a>
            <a 
              href="/#treks" 
              className="font-heading px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold whitespace-nowrap text-sm"
            >
              View Treks
            </a>
          </div>
        </div>

        {/* Anchor for "View Packages" */}
        <div id="packages" className="sr-only" aria-hidden="true" />

        {/* Layout */}
        <div className="flex gap-3 sm:gap-4 overflow-x-auto">
          {/* Featured Card */}
          <div className="flex-shrink-0 w-[280px] sm:w-[320px] lg:w-[300px]" aria-label="Featured destination">
            <div
              className="relative h-[280px] sm:h-[320px] rounded-xl overflow-hidden shadow-xl group"
              style={{ backgroundImage: `url(${featureSlides[slideIdx].image})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 z-10" />
              
              <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-5 text-white z-10">
                {/* Top Section - Badge */}
                <div className="flex justify-between items-start">
                  <span className="font-heading bg-orange-500 text-white px-2.5 py-1 rounded-full text-xs font-semibold shadow-lg">
                    {featureSlides[slideIdx].badge}
                  </span>
                  <div className="flex items-center gap-1 bg-black/40 backdrop-blur-sm px-2 py-1 rounded-full">
                    <span className="text-yellow-400 text-sm">★</span>
                    <span className="font-body text-xs font-semibold">{featureSlides[slideIdx].rating}</span>
                    <span className="font-body text-xs text-white/70">({featureSlides[slideIdx].reviews})</span>
                  </div>
                </div>

                {/* Bottom Section */}
                <div>
                  <h3 className="font-heading text-2xl sm:text-3xl font-bold mb-1.5 sm:mb-2">
                    {featureSlides[slideIdx].title}
                  </h3>
                  <p className="font-body text-sm sm:text-base mb-2 sm:mb-3 whitespace-pre-line opacity-90">
                    {featureSlides[slideIdx].subtitle}
                  </p>
                  
                  {/* Price and CTA */}
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div>
                      <span className="font-body text-xs text-white/70">Starting from</span>
                      <p className="font-heading text-xl sm:text-2xl font-bold">{featureSlides[slideIdx].price}</p>
                    </div>
                    <button className="font-heading inline-flex items-center gap-1.5 bg-white text-gray-900 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-lg hover:bg-gray-100 transition-all duration-300 font-semibold hover:scale-105 active:scale-95 shadow-md text-xs sm:text-sm">
                      {featureSlides[slideIdx].footer}
                      <span className="text-base sm:text-lg">→</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Navigation Arrows */}
              <button 
                type="button" 
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-2 rounded-full transition-all duration-300 z-20 hover:scale-110 active:scale-95" 
                onClick={prevSlide} 
                aria-label="Previous"
              >
                <span className="text-xl font-bold">←</span>
              </button>
              <button 
                type="button" 
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-2 rounded-full transition-all duration-300 z-20 hover:scale-110 active:scale-95" 
                onClick={nextSlide} 
                aria-label="Next"
              >
                <span className="text-xl font-bold">→</span>
              </button>

              {/* Dots Indicator */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-20" role="tablist" aria-label="Featured cards">
                {featureSlides.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                      i === slideIdx ? 'bg-white w-6' : 'bg-white/50 hover:bg-white/75'
                    }`}
                    onClick={() => setSlideIdx(i)}
                    aria-label={`Go to featured card ${i + 1}`}
                    aria-pressed={i === slideIdx}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Destination Grid - Horizontal Scroll */}
          <div className="flex gap-3 sm:gap-4 flex-1 min-w-0" role="list" aria-label="Destination tiles">
            {destinations.map((d) => (
              <article key={d.name} className="relative h-[280px] sm:h-[320px] w-[220px] sm:w-[240px] flex-shrink-0 rounded-xl overflow-hidden shadow-lg group hover:shadow-xl transition-all duration-300" role="listitem">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${d.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-10" />
                
                {/* Badge */}
                <div className="absolute top-3 left-3 z-20">
                  <span className={`font-heading px-2 py-0.5 rounded-full text-xs font-semibold shadow-lg ${
                    d.badge === 'Popular' ? 'bg-orange-500 text-white' :
                    d.badge === 'Premium' ? 'bg-purple-500 text-white' :
                    d.badge === 'Adventure' ? 'bg-blue-500 text-white' :
                    'bg-green-500 text-white'
                  }`}>
                    {d.badge}
                  </span>
                </div>

                {/* Rating */}
                <div className="absolute top-3 right-3 z-20">
                  <div className="flex items-center gap-1 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full">
                    <span className="text-yellow-400 text-xs">★</span>
                    <span className="font-body text-xs font-semibold text-white">{d.rating}</span>
                  </div>
                </div>
                
                <div className="absolute inset-0 flex flex-col justify-end p-3 sm:p-4 z-10">
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-white mb-1">
                    {d.name}
                  </h3>
                  <p className="font-body text-xs text-white/80 mb-2 line-clamp-1">
                    {d.description}
                  </p>
                  
                  {/* Stats */}
                  <div className="flex items-center gap-3 mb-2.5 text-white/90">
                    <div className="flex items-center gap-1">
                      <span className="text-xs">📦</span>
                      <span className="font-body text-xs">{d.tours} Tours</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-xs">👥</span>
                      <span className="font-body text-xs">{(d.guests / 1000).toFixed(1)}K+</span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-2.5">
                    <span className="font-body text-xs text-white/70">From</span>
                    <p className="font-heading text-lg sm:text-xl font-bold text-white">{d.price}</p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Link 
                      to={`/treks?region=${encodeURIComponent(d.name.toLowerCase())}`} 
                      className="font-body flex-1 px-2.5 py-1.5 bg-white/20 backdrop-blur-sm text-white rounded-lg hover:bg-white/30 transition-all duration-300 text-xs font-medium hover:scale-105 active:scale-95 text-center"
                    >
                      Treks
                    </Link>
                    <a 
                      href={`/#packages?destination=${encodeURIComponent(d.name)}`} 
                      className="font-body flex-1 px-2.5 py-1.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-all duration-300 text-xs font-medium hover:scale-105 active:scale-95 shadow-md text-center"
                    >
                      Packages
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Destinations
