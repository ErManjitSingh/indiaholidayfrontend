import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

function Treks() {
  const [activeTrek, setActiveTrek] = useState(null)
  const [filter, setFilter] = useState('all') // all | one-day | moderate | difficult
  const [visibleCount, setVisibleCount] = useState(4)

  const treks = [
    // 🌟 Most Popular Treks
    { name: 'Triund Trek', place: 'Dharamshala – McLeod Ganj', difficulty: 'Moderate', description: 'Beginner-friendly trek with stunning views of the Dhauladhar range.' },
    { name: 'Hampta Pass Trek', place: 'Manali', difficulty: 'Difficult', description: 'Popular crossover trek with dramatic landscape changes from Kullu to Lahaul.' },
    { name: 'Beas Kund Trek', place: 'Manali', difficulty: 'Moderate', description: 'Scenic trek to the origin of the Beas River, ideal for beginners.' },
    { name: 'Bhrigu Lake Trek', place: 'Manali', difficulty: 'Moderate', description: 'High-altitude alpine lake trek with panoramic mountain views.' },
    { name: 'Kheerganga Trek', place: 'Parvati Valley', difficulty: 'Moderate', description: 'Forest trails leading to hot water springs and beautiful valley views.' },
    { name: 'Indrahar Pass Trek', place: 'Dharamshala', difficulty: 'Difficult', description: 'A demanding pass trek with breathtaking views of Kangra Valley and Pir Panjal.' },
    { name: 'Chandrakhani Pass Trek', place: 'Kullu Valley', difficulty: 'Moderate', description: 'Meadows trek with views of Deo Tibba and Parvati Peak.' },
    { name: 'Kareri Lake Trek', place: 'Kangra', difficulty: 'Moderate', description: 'A peaceful trek to a crystal-clear glacial lake.' },
    { name: 'Friendship Peak Trek', place: 'Manali', difficulty: 'Difficult', description: 'A technical trek for experienced trekkers seeking a mountaineering experience.' },
    { name: 'Pin Parvati Pass Trek', place: 'Parvati Valley → Spiti', difficulty: 'Difficult', description: 'Challenging high-altitude trek connecting Parvati Valley to Spiti.' },

    // 🏔 High-Altitude & Long Treks
    { name: 'Rupin Pass Trek', place: 'Himachal (High altitude)', difficulty: 'Difficult', description: 'Waterfalls, meadows, and a dramatic pass crossing.' },
    { name: 'Bara Bhangal Trek', place: 'Kangra', difficulty: 'Difficult', description: 'Remote long trek through rugged valleys and high passes.' },
    { name: 'Deo Tibba Base Camp Trek', place: 'Manali', difficulty: 'Difficult', description: 'Base camp trek with forests, meadows, and glacier views.' },
    { name: 'Miyar Valley Trek', place: 'Lahaul', difficulty: 'Difficult', description: 'Long valley trek famous for wildflowers and quiet landscapes.' },
    { name: 'Kang La Pass Trek', place: 'Lahaul', difficulty: 'Difficult', description: 'High-altitude pass trek with rugged terrain and big views.' },
    { name: 'Lamkhaga Pass Trek', place: 'High-altitude (Himachal)', difficulty: 'Difficult', description: 'Expedition-style high pass trek for experts.' },
    { name: 'Thamsar Pass Trek', place: 'Kangra', difficulty: 'Difficult', description: 'Demanding trek with dramatic ridgelines and valley views.' },
    { name: 'Bhaba Pass Trek', place: 'Kinnaur – Spiti', difficulty: 'Difficult', description: 'A beautiful crossover with striking landscape transitions.' },
    { name: 'Kinnaur Kailash Trek', place: 'Kinnaur', difficulty: 'Difficult', description: 'A spiritual and adventurous trek with dramatic scenery.' },
    { name: 'Manimahesh Kailash Trek', place: 'Chamba', difficulty: 'Difficult', description: 'A spiritual trek to Manimahesh Lake with powerful mountain views.' },

    // 🌿 Moderate & Scenic Treks
    { name: 'Prashar Lake Trek', place: 'Mandi', difficulty: 'Moderate', description: 'Beautiful trek to Prashar Lake with a floating island.' },
    { name: 'Jalori Pass – Serolsar Lake Trek', place: 'Jalori Pass (Kullu)', difficulty: 'Moderate', description: 'Forest trek to Serolsar Lake from Jalori Pass.' },
    { name: 'Shikari Devi Trek', place: 'Mandi', difficulty: 'Moderate', description: 'Rewarding trek to Shikari Devi temple with sweeping views.' },
    { name: 'Hatu Peak Trek', place: 'Narkanda', difficulty: 'Moderate', description: 'Scenic forest trail to Hatu Peak and a summit temple.' },
    { name: 'Sainj Valley Trek', place: 'Kullu', difficulty: 'Moderate', description: 'A scenic valley trek with forests, villages, and calm trails.' },
    { name: 'Tirthan Valley Trek', place: 'Kullu', difficulty: 'Moderate', description: 'Riverside trails and forests in the Tirthan region.' },
    { name: 'Tosh Valley Trek', place: 'Parvati Valley', difficulty: 'Moderate', description: 'A popular valley walk with mountain views and relaxed vibes.' },
    { name: 'Malana Village Trek', place: 'Kullu', difficulty: 'Moderate', description: 'A cultural trek to Malana village via forest trails.' },

    // 🚶 One-Day & Short Treks (Easy)
    { name: 'Bijli Mahadev Trek', place: 'Kullu', difficulty: 'One-day', description: 'Short temple trek with panoramic Kullu valley views.' },
    { name: 'Jogini Waterfall Trek', place: 'Manali', difficulty: 'One-day', description: 'Short waterfall trek with forest trails and viewpoints.' },
    { name: 'Vashisht Temple Trek', place: 'Manali', difficulty: 'One-day', description: 'Easy short walk around Vashisht with local sights.' },
    { name: 'Lama Dugh Trek', place: 'McLeod Ganj', difficulty: 'One-day', description: 'A day hike with meadows and quieter trails.' },
    { name: 'Solang Valley Trek', place: 'Manali', difficulty: 'One-day', description: 'Easy valley trails around Solang with great scenery.' },
    { name: 'Churdhar Peak Trek', place: 'Sirmaur (HP)', difficulty: 'One-day', description: 'Long day hike option (can be extended for comfort).' },
    { name: 'Kareri Village Trek', place: 'Kangra', difficulty: 'One-day', description: 'Short village trek with forest paths and culture.' },
    { name: 'Kothi Village Trek', place: 'Manali', difficulty: 'One-day', description: 'Short scenic village walk with Himalayan views.' },
    { name: 'Hallan Valley Trek', place: 'Manali', difficulty: 'One-day', description: 'Peaceful short trek in Hallan valley.' },
    { name: 'Fojal Valley Trek', place: 'Kullu', difficulty: 'One-day', description: 'Short offbeat trek with forests, streams, and quiet scenery.' },

    // 🌄 Offbeat & Hidden Treks
    { name: 'Bansar Trek', place: 'Himachal Pradesh', difficulty: 'Moderate', description: 'Offbeat trek for peaceful trails and scenic surroundings.' },
    { name: 'Dhel Thach Trek', place: 'Himachal Pradesh', difficulty: 'Moderate', description: 'Meadow-style trek with beautiful views and fewer crowds.' },
    { name: 'Rakhcham – Sangla Trek', place: 'Kinnaur', difficulty: 'Moderate', description: 'A beautiful Kinnaur trail connecting villages with valley views.' },
    { name: 'Rakcham to Chitkul Trek', place: 'Kinnaur', difficulty: 'Moderate', description: 'A scenic walk between Rakcham and Chitkul along Baspa valley.' },
    { name: 'Chitkul – Baspa Valley Trek', place: 'Kinnaur', difficulty: 'Moderate', description: 'Offbeat trek exploring Baspa valley landscapes.' },
    { name: 'Udaipur – Trilokinath Trek', place: 'Lahaul', difficulty: 'Moderate', description: 'Scenic route linking Lahaul villages and a temple trail.' },
    { name: 'Jalsu Pass Trek', place: 'Kangra', difficulty: 'Difficult', description: 'High pass trek with demanding sections and rewarding views.' }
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
    <section className="py-8 sm:py-11 bg-white" id="treks">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Filters in One Line */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-5 sm:mb-7 gap-4">
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-gray-900 mb-1.5 sm:mb-2">
              All Treks in Himachal Pradesh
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
            <button 
              type="button" 
              className="font-heading px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold whitespace-nowrap hover:scale-105 active:scale-95 text-sm"
              onClick={() => setVisibleCount(filteredTreks.length)}
            >
              View All Himachal Treks
            </button>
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
                {t.name === 'Triund Trek' ? (
                  <Link 
                    className="font-body w-full block text-center px-3 py-1.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 font-medium hover:scale-105 active:scale-95 shadow-md text-xs"
                    to="/trekdetails/triundtrek"
                  >
                    Open Detail Page
                  </Link>
                ) : (
                  <button 
                    className="font-body w-full px-3 py-1.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 font-medium hover:scale-105 active:scale-95 shadow-md text-xs"
                    type="button" 
                    onClick={() => setActiveTrek(t)}
                  >
                    View Details
                  </button>
                )}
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

export default Treks
