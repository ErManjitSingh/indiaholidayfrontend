import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

function UttarakhandTreks() {
  const [activeTrek, setActiveTrek] = useState(null)
  const [filter, setFilter] = useState('all') // all | one-day | moderate | difficult
  const [visibleCount, setVisibleCount] = useState(4)

  // All Treks in Uttarakhand (Including One-Day & Short Treks)
  const treks = [
    // 🌟 Most Popular Treks
    { name: 'Kedarkantha Trek', place: 'Uttarkashi', difficulty: 'Difficult', description: 'A famous winter trek with a rewarding summit view and pine forests.' },
    { name: 'Valley of Flowers Trek', place: 'Chamoli', difficulty: 'Moderate', description: 'A scenic monsoon trek known for vibrant alpine blooms and valley views.' },
    { name: 'Har Ki Dun Trek', place: 'Uttarkashi', difficulty: 'Moderate', description: 'A classic valley trek with villages, forests, and grand Himalayan scenery.' },
    { name: 'Kuari Pass Trek', place: 'Chamoli', difficulty: 'Moderate', description: 'A popular trek with expansive views of the Garhwal Himalayas.' },
    { name: 'Chopta – Tungnath – Chandrashila Trek', place: 'Rudraprayag', difficulty: 'Moderate', description: 'Meadows + temple trail + panoramic summit.' },
    { name: 'Roopkund Trek', place: 'Chamoli', difficulty: 'Difficult', description: 'A high-altitude adventure trek known for alpine terrain and dramatic landscapes.' },
    { name: 'Nag Tibba Trek', place: 'Tehri Garhwal', difficulty: 'One-day', description: 'A short weekend / day-hike style trek with forest trails and Himalayan views.' },
    { name: 'Dayara Bugyal Trek', place: 'Uttarkashi', difficulty: 'Moderate', description: 'A beautiful meadow trek, especially great in winter and spring.' },
    { name: 'Dodital Trek', place: 'Uttarkashi', difficulty: 'Moderate', description: 'A peaceful trek to a mountain lake through forests.' },
    { name: 'Gaumukh – Tapovan Trek', place: 'Uttarkashi', difficulty: 'Difficult', description: 'A high-altitude trek to Gaumukh with striking views and a powerful setting.' },

    // High-Altitude & Adventure Treks
    { name: 'Bali Pass Trek', place: 'Uttarkashi', difficulty: 'Difficult', description: 'A thrilling high-altitude trek with steep sections and dramatic mountain scenery.' },
    { name: 'Auden’s Col Trek', place: 'Uttarkashi', difficulty: 'Difficult', description: 'An expedition-style trek for experts with demanding terrain and remote conditions.' },
    { name: 'Kalindi Khal Trek', place: 'Uttarkashi', difficulty: 'Difficult', description: 'A very challenging high pass trek suited for experienced, well-prepared trekkers.' },
    { name: 'Nanda Devi Base Camp Trek', place: 'Chamoli', difficulty: 'Difficult', description: 'A classic base camp trek with grand views and remote Himalayan landscapes.' },
    { name: 'Pindari Glacier Trek', place: 'Bageshwar', difficulty: 'Moderate', description: 'A scenic glacier trek popular for its accessible route and mountain views.' },
    { name: 'Milam Glacier Trek', place: 'Pithoragarh', difficulty: 'Difficult', description: 'A long trek into a remote valley toward the Milam Glacier region.' },
    { name: 'Kafni Glacier Trek', place: 'Bageshwar', difficulty: 'Moderate', description: 'A beautiful glacier trail with forest sections and mountain views.' },
    { name: 'Sunderdhunga Trek', place: 'Bageshwar', difficulty: 'Moderate', description: 'A scenic long trek to a stunning valley in Kumaon.' },
    { name: 'Satopanth Tal Trek', place: 'Chamoli', difficulty: 'Difficult', description: 'A spiritual trek to a high-altitude lake in the Garhwal Himalayas.' },
    { name: 'Vasuki Tal Trek', place: 'Rudraprayag', difficulty: 'Difficult', description: 'A demanding high-altitude lake trek for experienced trekkers.' },

    // 🌿 Moderate & Scenic Treks
    { name: 'Deoriatal – Chandrashila Trek', place: 'Rudraprayag', difficulty: 'Moderate', description: 'A beautiful lake + summit trek with sweeping views.' },
    { name: 'Madhyamaheshwar Trek', place: 'Rudraprayag', difficulty: 'Moderate', description: 'A rewarding trek to a famous Himalayan temple with scenic valleys.' },
    { name: 'Gidara Bugyal Trek', place: 'Uttarkashi', difficulty: 'Difficult', description: 'An offbeat meadow trek with vast bugyals and stunning views.' },
    { name: 'Phulara Ridge Trek', place: 'Uttarkashi', difficulty: 'Moderate', description: 'A ridge walk known for continuous views and forest sections.' },
    { name: 'Ali Bedni Bugyal Trek', place: 'Chamoli', difficulty: 'Moderate', description: 'Iconic meadows with wide-open Himalayan views.' },
    { name: 'Panwali Kantha Trek', place: 'Rudraprayag', difficulty: 'Moderate', description: 'A scenic meadow trek with peaceful trails and viewpoints.' },
    { name: 'Chopta – Deoria Tal Trek', place: 'Rudraprayag', difficulty: 'Moderate', description: 'A scenic trek combining Chopta trails and Deoria Tal views.' },
    { name: 'Rudranath Trek', place: 'Chamoli', difficulty: 'Difficult', description: 'A challenging trek to a sacred temple with remote mountain landscapes.' },

    // 🚶 One-Day & Short Treks (Easy)
    { name: 'George Everest Trek', place: 'Mussoorie', difficulty: 'One-day', description: 'A quick scenic hike around Mussoorie with great viewpoints.' },
    { name: 'Benog Tibba Trek', place: 'Mussoorie', difficulty: 'One-day', description: 'Easy forest trails to a viewpoint-rich ridge.' },
    { name: 'Bhadraj Hill Trek', place: 'Mussoorie', difficulty: 'One-day', description: 'A short scenic trek with ridge views.' },
    { name: 'Deoban Trek', place: 'Chakrata', difficulty: 'One-day', description: 'A short trek with forest trails and panoramic mountain views.' },
    { name: 'Tiger Falls Trek', place: 'Chakrata', difficulty: 'One-day', description: 'A short trek to a beautiful waterfall.' },
    { name: 'Neer Garh Waterfall Trek', place: 'Rishikesh', difficulty: 'One-day', description: 'Short waterfall trek near Rishikesh with easy trails.' },
    { name: 'Patna Waterfall Trek', place: 'Rishikesh', difficulty: 'One-day', description: 'Easy short waterfall trek close to the city.' },
    { name: 'Nag Devta Temple Trek', place: 'Mussoorie', difficulty: 'One-day', description: 'A short trek to a temple with views and forest paths.' },
    { name: 'Surkanda Devi Trek', place: 'Dhanaulti', difficulty: 'One-day', description: 'A popular short trek to the Surkanda Devi temple.' },
    { name: 'Tapovan Trek (Rishikesh)', place: 'Rishikesh', difficulty: 'One-day', description: 'Short local trails and viewpoints around Tapovan.' },

    // 🌄 Offbeat & Hidden Treks
    { name: 'Kanatal – Kaudia Forest Trek', place: 'Kanatal', difficulty: 'One-day', description: 'A short forest trek ideal for a quick escape.' },
    { name: 'Pindari – Zero Point Trek', place: 'Bageshwar', difficulty: 'Moderate', description: 'Extension route toward zero point with scenic glacier valley views.' },
    { name: 'Khaliya Top Trek', place: 'Pithoragarh', difficulty: 'Moderate', description: 'A scenic trek with big views and meadow sections.' },
    { name: 'Dhana Kaurali Trek', place: 'Uttarakhand', difficulty: 'Moderate', description: 'An offbeat trek with quiet trails and scenic surroundings.' },
    { name: 'Mayali Pass Trek', place: 'Uttarkashi', difficulty: 'Difficult', description: 'A remote high pass trek for experienced trekkers.' },
    { name: 'Borasu Pass Trek', place: 'Uttarkashi', difficulty: 'Difficult', description: 'A demanding high pass trek with expedition feel.' },
    { name: 'Lamkhaga Pass Trek (UK–HP route)', place: 'Crossover (Uttarakhand ↔ Himachal)', difficulty: 'Difficult', description: 'An expedition-level crossover trek with remote and demanding terrain.' }
  ]

  const normalizedTreks = useMemo(() => {
    return treks.map((t) => {
      const d = String(t.difficulty || '').toLowerCase()
      let bucket = 'moderate'
      if (d.includes('one')) bucket = 'one-day'
      else if (d.includes('moderate')) bucket = 'moderate'
      else if (d.includes('difficult') || d.includes('challenging') || d.includes('technical')) bucket = 'difficult'
      return { ...t, bucket }
    })
  }, [treks])

  const filteredTreks = useMemo(() => {
    if (filter === 'all') return normalizedTreks
    return normalizedTreks.filter((t) => t.bucket === filter)
  }, [filter, normalizedTreks])

  useEffect(() => {
    setVisibleCount(4)
  }, [filter])

  const visibleTreks = useMemo(() => {
    return filteredTreks.slice(0, visibleCount)
  }, [filteredTreks, visibleCount])

  const canLoadMore = visibleCount < filteredTreks.length
  const showLoadToggle = filteredTreks.length > 4

  const getBadgeColor = (bucket) => {
    if (bucket === 'one-day') return 'bg-green-100 text-green-800 border-green-300'
    if (bucket === 'difficult') return 'bg-red-100 text-red-800 border-red-300'
    return 'bg-blue-100 text-blue-800 border-blue-300'
  }

  return (
    <section className="py-8 sm:py-11 bg-gradient-to-b from-gray-50 to-white" id="uttarakhand-treks">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Filters in One Line */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-5 sm:mb-7 gap-4">
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-gray-900 mb-1.5 sm:mb-2">
              All Treks in Uttarakhand
            </h2>
            <p className="font-body text-sm sm:text-base text-gray-600">
              Filter by One-day, Moderate, or Difficult.
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            {/* Filters */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Trek filters">
              <button 
                type="button" 
                className={`font-body px-4 py-2 rounded-lg font-medium transition-all duration-300 text-sm ${
                  filter === 'all' 
                    ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                onClick={() => setFilter('all')} 
                role="tab" 
                aria-selected={filter === 'all'}
              >
                All
              </button>
              <button 
                type="button" 
                className={`font-body px-4 py-2 rounded-lg font-medium transition-all duration-300 text-sm ${
                  filter === 'one-day' 
                    ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                onClick={() => setFilter('one-day')} 
                role="tab" 
                aria-selected={filter === 'one-day'}
              >
                One-day
              </button>
              <button 
                type="button" 
                className={`font-body px-4 py-2 rounded-lg font-medium transition-all duration-300 text-sm ${
                  filter === 'moderate' 
                    ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                onClick={() => setFilter('moderate')} 
                role="tab" 
                aria-selected={filter === 'moderate'}
              >
                Moderate
              </button>
              <button 
                type="button" 
                className={`font-body px-4 py-2 rounded-lg font-medium transition-all duration-300 text-sm ${
                  filter === 'difficult' 
                    ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                onClick={() => setFilter('difficult')} 
                role="tab" 
                aria-selected={filter === 'difficult'}
              >
                Difficult
              </button>
            </div>

            {/* View All Button */}
            <Link 
              to="/treks?region=uttarakhand" 
              className="font-heading px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold whitespace-nowrap hover:scale-105 active:scale-95 text-sm"
            >
              View All Uttarakhand Treks
            </Link>
          </div>
        </div>

        {/* Treks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8" role="list">
          {visibleTreks.map((t, idx) => (
            <article 
              key={`${t.name}-${t.place}`} 
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-4 border border-gray-100 hover:border-orange-200" 
              role="listitem"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="font-heading text-2xl font-bold text-gray-200" aria-hidden="true">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className={`font-body px-2 py-0.5 rounded text-xs font-semibold border ${getBadgeColor(t.bucket)}`}>
                  {t.difficulty}
                </span>
              </div>

              <h3 className="font-heading text-lg font-bold text-gray-900 mb-1.5">{t.name}</h3>
              <div className="font-body text-xs text-gray-600 mb-2">📍 {t.place}</div>
              <p className="font-body text-xs text-gray-700 mb-4 line-clamp-3">{t.description}</p>

              <div>
                <button 
                  className="font-body w-full px-3 py-1.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 font-medium hover:scale-105 active:scale-95 shadow-md text-xs"
                  type="button" 
                  onClick={() => setActiveTrek(t)}
                >
                  View Details
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Load More */}
        {showLoadToggle && (
          <div className="text-center">
            <button
              type="button"
              className="font-body inline-flex items-center gap-1.5 px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-all duration-300 font-medium hover:scale-105 active:scale-95 shadow-md text-sm"
              onClick={() => {
                if (canLoadMore) {
                  setVisibleCount((c) => Math.min(c + 4, filteredTreks.length))
                } else {
                  setVisibleCount(4)
                }
              }}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 18h18" strokeLinecap="round" />
                <path d="M4 18l6-9 4 6 3-4 3 7" strokeLinejoin="round" strokeLinecap="round" />
                <path d="M11 10l1.5-2.5L14 10" strokeLinejoin="round" strokeLinecap="round" />
              </svg>
              {canLoadMore ? 'Load More Treks' : 'Load Less'}
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      {activeTrek && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Details for ${activeTrek.name}`}
          onClick={() => setActiveTrek(null)}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between p-4 sm:p-5 border-b border-gray-200">
              <div>
                <h3 className="font-heading text-xl font-bold text-gray-900 mb-1.5">{activeTrek.name}</h3>
                <div className="font-body text-sm text-gray-600">📍 {activeTrek.place}</div>
              </div>
              <button
                className="font-body text-gray-400 hover:text-gray-600 text-xl w-7 h-7 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-all duration-300"
                type="button"
                aria-label="Close"
                onClick={() => setActiveTrek(null)}
              >
                ✕
              </button>
            </div>

            <div className="p-4 sm:p-5">
              <div className="mb-3">
                <span className={`font-body px-2 py-0.5 rounded text-xs font-semibold border ${
                  String(activeTrek.difficulty).toLowerCase().includes('one')
                    ? 'bg-green-100 text-green-800 border-green-300'
                    : String(activeTrek.difficulty).toLowerCase().includes('difficult')
                      ? 'bg-red-100 text-red-800 border-red-300'
                      : 'bg-blue-100 text-blue-800 border-blue-300'
                }`}>
                  {activeTrek.difficulty}
                </span>
              </div>
              <p className="font-body text-sm text-gray-700 leading-relaxed">{activeTrek.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default UttarakhandTreks

