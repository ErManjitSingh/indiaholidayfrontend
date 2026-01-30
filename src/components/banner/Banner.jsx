import { useState } from 'react'
import bannerImage from '../../img/banner_two.jpg'

function Banner() {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    // Removed console.log for production
  }

  return (
    <section className="relative min-h-[50vh] sm:min-h-[420px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url(${bannerImage})`,
        }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70 z-10" />

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-11">
        <div className="text-center mb-5 sm:mb-7">
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 sm:mb-3.5 leading-tight">
            <span className="inline-block animate-fade-in">Discover</span>
            <span className="inline-block animate-fade-in delay-200 ml-2">Your</span>
            <span className="inline-block animate-fade-in delay-400 ml-2">Tour</span>
          </h1>
          <p className="font-body text-base sm:text-lg text-white/90 mb-4 sm:mb-5 max-w-2xl mx-auto">
            Explore Amazing Destinations Across India
          </p>
          
          {/* Features */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-5 sm:mb-7">
            <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
              <span className="text-green-400 text-base">✓</span>
              <span className="font-body text-white text-xs sm:text-sm">Best Price Guarantee</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
              <span className="text-green-400 text-base">✓</span>
              <span className="font-body text-white text-xs sm:text-sm">24/7 Support</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
              <span className="text-green-400 text-base">✓</span>
              <span className="font-body text-white text-xs sm:text-sm">Easy Cancellation</span>
            </div>
          </div>
        </div>

        {/* Search Form */}
        <div className="max-w-2xl sm:max-w-3xl mx-auto">
          <form onSubmit={handleSearch} className="bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-2xl p-1.5 sm:p-2 flex flex-col sm:flex-row gap-1.5 border border-white/20">
            <div className="flex-1 flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3">
              <span className="text-gray-400 text-base sm:text-lg flex-shrink-0">🔍</span>
              <input
                type="text"
                placeholder="Search your destination..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 font-body text-gray-800 placeholder-gray-400 outline-none bg-transparent py-1.5 sm:py-2 text-xs sm:text-sm"
              />
            </div>
            <button 
              type="submit" 
              className="font-heading bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold px-3.5 sm:px-4 lg:px-5.5 py-1.75 sm:py-2 rounded-lg sm:rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 whitespace-nowrap text-xs sm:text-sm"
            >
              Search
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Banner
