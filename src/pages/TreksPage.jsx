import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import './TreksPage.css'
import trekBannerImage from '../img/trek_banner.webp'
import defaultTrekImage from '../img/triund_trek.jpg'

function TreksPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [activeTrek, setActiveTrek] = useState(null)
  const [filter, setFilter] = useState('all')
  const [budgetFilter, setBudgetFilter] = useState('all')
  const [durationFilter, setDurationFilter] = useState('all')
  const [seasonFilter, setSeasonFilter] = useState('all')
  const [visibleCount, setVisibleCount] = useState(12)
  const [searchQuery, setSearchQuery] = useState('')
  
  // Get region from URL params
  const regionParam = searchParams.get('region')

  // Helper function to format duration as 2D/1N
  const formatDuration = (duration) => {
    if (!duration) return ''
    const daysMatch = duration.match(/(\d+)\s*days?/i)
    if (daysMatch) {
      const days = parseInt(daysMatch[1])
      const nights = Math.max(0, days - 1)
      return `${days}D/${nights}N`
    }
    // Handle "1 day" case
    const dayMatch = duration.match(/(\d+)\s*day/i)
    if (dayMatch) {
      const days = parseInt(dayMatch[1])
      const nights = Math.max(0, days - 1)
      return nights > 0 ? `${days}D/${nights}N` : `${days}D`
    }
    return duration
  }

  // Helper function to get image for trek
  const getTrekImage = (trekName) => {
    // For now, use default image. Can be extended to use specific images per trek
    return defaultTrekImage
  }

  const treks = [
    { name: 'Triund Trek', place: 'Dharamshala – McLeod Ganj', difficulty: 'Moderate', description: 'Beginner-friendly trek with stunning views of the Dhauladhar range.', duration: '2 days', altitude: '2,850m', bestSeason: 'Mar - Jun, Sep - Nov', price: 3500, originalPrice: 4500 },
    { name: 'Hampta Pass Trek', place: 'Manali', difficulty: 'Difficult', description: 'Popular crossover trek with dramatic landscape changes from Kullu to Lahaul.', duration: '5 days', altitude: '4,270m', bestSeason: 'Jun - Sep', price: 12500, originalPrice: 15000 },
    { name: 'Beas Kund Trek', place: 'Manali', difficulty: 'Moderate', description: 'Scenic trek to the origin of the Beas River, ideal for beginners.', duration: '3 days', altitude: '3,700m', bestSeason: 'May - Oct', price: 6500, originalPrice: 7500 },
    { name: 'Bhrigu Lake Trek', place: 'Manali', difficulty: 'Moderate', description: 'High-altitude alpine lake trek with panoramic mountain views.', duration: '4 days', altitude: '4,300m', bestSeason: 'May - Oct', price: 8500, originalPrice: 10000 },
    { name: 'Kheerganga Trek', place: 'Parvati Valley', difficulty: 'Moderate', description: 'Forest trails leading to hot water springs and beautiful valley views.', duration: '2 days', altitude: '2,960m', bestSeason: 'Apr - Nov', price: 4000, originalPrice: 5000 },
    { name: 'Indrahar Pass Trek', place: 'Dharamshala', difficulty: 'Difficult', description: 'A demanding pass trek with breathtaking views of Kangra Valley and Pir Panjal.', duration: '6 days', altitude: '4,342m', bestSeason: 'May - Oct', price: 14500, originalPrice: 17000 },
    { name: 'Chandrakhani Pass Trek', place: 'Kullu Valley', difficulty: 'Moderate', description: 'Meadows trek with views of Deo Tibba and Parvati Peak.', duration: '4 days', altitude: '3,660m', bestSeason: 'May - Oct', price: 9000, originalPrice: 11000 },
    { name: 'Kareri Lake Trek', place: 'Kangra', difficulty: 'Moderate', description: 'A peaceful trek to a crystal-clear glacial lake.', duration: '3 days', altitude: '2,934m', bestSeason: 'May - Nov', price: 6000, originalPrice: 7000 },
    { name: 'Friendship Peak Trek', place: 'Manali', difficulty: 'Difficult', description: 'A technical trek for experienced trekkers seeking a mountaineering experience.', duration: '7 days', altitude: '5,289m', bestSeason: 'Jun - Sep', price: 18500, originalPrice: 22000 },
    { name: 'Pin Parvati Pass Trek', place: 'Parvati Valley → Spiti', difficulty: 'Difficult', description: 'Challenging high-altitude trek connecting Parvati Valley to Spiti.', duration: '10 days', altitude: '5,319m', bestSeason: 'Jul - Sep', price: 25000, originalPrice: 30000 },
    { name: 'Rupin Pass Trek', place: 'Himachal (High altitude)', difficulty: 'Difficult', description: 'Waterfalls, meadows, and a dramatic pass crossing.', duration: '8 days', altitude: '4,650m', bestSeason: 'May - Oct', price: 19500, originalPrice: 23000 },
    { name: 'Bara Bhangal Trek', place: 'Kangra', difficulty: 'Difficult', description: 'Remote long trek through rugged valleys and high passes.', duration: '9 days', altitude: '4,880m', bestSeason: 'Jun - Sep', price: 22500, originalPrice: 27000 },
    { name: 'Deo Tibba Base Camp Trek', place: 'Manali', difficulty: 'Difficult', description: 'Base camp trek with forests, meadows, and glacier views.', duration: '6 days', altitude: '4,570m', bestSeason: 'May - Oct', price: 15500, originalPrice: 18000 },
    { name: 'Miyar Valley Trek', place: 'Lahaul', difficulty: 'Difficult', description: 'Long valley trek famous for wildflowers and quiet landscapes.', duration: '8 days', altitude: '4,200m', bestSeason: 'Jun - Sep', price: 20500, originalPrice: 24000 },
    { name: 'Kang La Pass Trek', place: 'Lahaul', difficulty: 'Difficult', description: 'High-altitude pass trek with rugged terrain and big views.', duration: '7 days', altitude: '5,250m', bestSeason: 'Jun - Sep', price: 19500, originalPrice: 23000 },
    { name: 'Prashar Lake Trek', place: 'Mandi', difficulty: 'Moderate', description: 'Beautiful trek to Prashar Lake with a floating island.', duration: '2 days', altitude: '2,730m', bestSeason: 'Apr - Nov', price: 3800, originalPrice: 4800 },
    { name: 'Jalori Pass – Serolsar Lake Trek', place: 'Jalori Pass (Kullu)', difficulty: 'Moderate', description: 'Forest trek to Serolsar Lake from Jalori Pass.', duration: '3 days', altitude: '3,100m', bestSeason: 'May - Oct', price: 6200, originalPrice: 7200 },
    { name: 'Shikari Devi Trek', place: 'Mandi', difficulty: 'Moderate', description: 'Rewarding trek to Shikari Devi temple with sweeping views.', duration: '2 days', altitude: '2,859m', bestSeason: 'Apr - Nov', price: 3600, originalPrice: 4600 },
    { name: 'Hatu Peak Trek', place: 'Narkanda', difficulty: 'Moderate', description: 'Scenic forest trail to Hatu Peak and a summit temple.', duration: '2 days', altitude: '3,400m', bestSeason: 'May - Oct', price: 4000, originalPrice: 5000 },
    { name: 'Sainj Valley Trek', place: 'Kullu', difficulty: 'Moderate', description: 'A scenic valley trek with forests, villages, and calm trails.', duration: '4 days', altitude: '3,200m', bestSeason: 'May - Oct', price: 8800, originalPrice: 10500 },
    { name: 'Tirthan Valley Trek', place: 'Kullu', difficulty: 'Moderate', description: 'Riverside trails and forests in the Tirthan region.', duration: '3 days', altitude: '2,800m', bestSeason: 'Apr - Nov', price: 5800, originalPrice: 6800 },
    { name: 'Tosh Valley Trek', place: 'Parvati Valley', difficulty: 'Moderate', description: 'A popular valley walk with mountain views and relaxed vibes.', duration: '2 days', altitude: '2,400m', bestSeason: 'Apr - Nov', price: 3500, originalPrice: 4500 },
    { name: 'Malana Village Trek', place: 'Kullu', difficulty: 'Moderate', description: 'A cultural trek to Malana village via forest trails.', duration: '2 days', altitude: '2,652m', bestSeason: 'May - Oct', price: 3800, originalPrice: 4800 },
    { name: 'Bijli Mahadev Trek', place: 'Kullu', difficulty: 'One-day', description: 'Short temple trek with panoramic Kullu valley views.', duration: '1 day', altitude: '2,460m', bestSeason: 'Year Round', price: 1200, originalPrice: 1500 },
    { name: 'Jogini Waterfall Trek', place: 'Manali', difficulty: 'One-day', description: 'Short waterfall trek with forest trails and viewpoints.', duration: '1 day', altitude: '2,500m', bestSeason: 'Year Round', price: 1000, originalPrice: 1300 },
    { name: 'Vashisht Temple Trek', place: 'Manali', difficulty: 'One-day', description: 'Easy short walk around Vashisht with local sights.', duration: '1 day', altitude: '2,050m', bestSeason: 'Year Round', price: 800, originalPrice: 1000 },
    { name: 'Lama Dugh Trek', place: 'McLeod Ganj', difficulty: 'One-day', description: 'A day hike with meadows and quieter trails.', duration: '1 day', altitude: '2,600m', bestSeason: 'Mar - Nov', price: 1100, originalPrice: 1400 },
    { name: 'Solang Valley Trek', place: 'Manali', difficulty: 'One-day', description: 'Easy valley trails around Solang with great scenery.', duration: '1 day', altitude: '2,560m', bestSeason: 'Year Round', price: 900, originalPrice: 1200 },
    { name: 'Churdhar Peak Trek', place: 'Sirmaur (HP)', difficulty: 'One-day', description: 'Long day hike option (can be extended for comfort).', duration: '1 day', altitude: '3,647m', bestSeason: 'Apr - Nov', price: 1500, originalPrice: 1800 },
    { name: 'Kareri Village Trek', place: 'Kangra', difficulty: 'One-day', description: 'Short village trek with forest paths and culture.', duration: '1 day', altitude: '1,800m', bestSeason: 'Year Round', price: 800, originalPrice: 1000 },
    { name: 'Kothi Village Trek', place: 'Manali', difficulty: 'One-day', description: 'Short scenic village walk with Himalayan views.', duration: '1 day', altitude: '2,500m', bestSeason: 'Year Round', price: 900, originalPrice: 1200 },
    { name: 'Hallan Valley Trek', place: 'Manali', difficulty: 'One-day', description: 'Peaceful short trek in Hallan valley.', duration: '1 day', altitude: '2,200m', bestSeason: 'Apr - Nov', price: 1000, originalPrice: 1300 },
    { name: 'Fojal Valley Trek', place: 'Kullu', difficulty: 'One-day', description: 'Short offbeat trek with forests, streams, and quiet scenery.', duration: '1 day', altitude: '2,100m', bestSeason: 'May - Oct', price: 1100, originalPrice: 1400 },
    { name: 'Bansar Trek', place: 'Himachal Pradesh', difficulty: 'Moderate', description: 'Offbeat trek for peaceful trails and scenic surroundings.', duration: '3 days', altitude: '2,900m', bestSeason: 'May - Oct', price: 6000, originalPrice: 7000 },
    { name: 'Dhel Thach Trek', place: 'Himachal Pradesh', difficulty: 'Moderate', description: 'Meadow-style trek with beautiful views and fewer crowds.', duration: '3 days', altitude: '3,100m', bestSeason: 'May - Oct', price: 6200, originalPrice: 7200 },
    { name: 'Rakhcham – Sangla Trek', place: 'Kinnaur', difficulty: 'Moderate', description: 'A beautiful Kinnaur trail connecting villages with valley views.', duration: '4 days', altitude: '3,200m', bestSeason: 'May - Oct', price: 9200, originalPrice: 11000 },
    { name: 'Rakcham to Chitkul Trek', place: 'Kinnaur', difficulty: 'Moderate', description: 'A scenic walk between Rakcham and Chitkul along Baspa valley.', duration: '2 days', altitude: '3,450m', bestSeason: 'May - Oct', price: 4200, originalPrice: 5200 },
    { name: 'Chitkul – Baspa Valley Trek', place: 'Kinnaur', difficulty: 'Moderate', description: 'Offbeat trek exploring Baspa valley landscapes.', duration: '3 days', altitude: '3,500m', bestSeason: 'May - Oct', price: 6800, originalPrice: 8000 },
    { name: 'Udaipur – Trilokinath Trek', place: 'Lahaul', difficulty: 'Moderate', description: 'Scenic route linking Lahaul villages and a temple trail.', duration: '4 days', altitude: '3,800m', bestSeason: 'Jun - Sep', price: 9500, originalPrice: 11500 },
    { name: 'Jalsu Pass Trek', place: 'Kangra', difficulty: 'Difficult', description: 'High pass trek with demanding sections and rewarding views.', duration: '5 days', altitude: '4,200m', bestSeason: 'May - Oct', price: 13500, originalPrice: 16000 },
    // Uttarakhand Treks
    { name: 'Kedarkantha Trek', place: 'Uttarkashi', difficulty: 'Difficult', description: 'A famous winter trek with a rewarding summit view and pine forests.', duration: '6 days', altitude: '3,810m', bestSeason: 'Dec - Apr', price: 11500, originalPrice: 14000 },
    { name: 'Valley of Flowers Trek', place: 'Chamoli', difficulty: 'Moderate', description: 'A scenic monsoon trek known for vibrant alpine blooms and valley views.', duration: '6 days', altitude: '3,658m', bestSeason: 'Jul - Sep', price: 12500, originalPrice: 15000 },
    { name: 'Har Ki Dun Trek', place: 'Uttarkashi', difficulty: 'Moderate', description: 'A classic valley trek with villages, forests, and grand Himalayan scenery.', duration: '7 days', altitude: '3,566m', bestSeason: 'Apr - Jun, Sep - Nov', price: 13500, originalPrice: 16000 },
    { name: 'Kuari Pass Trek', place: 'Chamoli', difficulty: 'Moderate', description: 'A popular trek with expansive views of the Garhwal Himalayas.', duration: '6 days', altitude: '3,650m', bestSeason: 'Apr - Jun, Sep - Nov', price: 12000, originalPrice: 14500 },
    { name: 'Chopta – Tungnath – Chandrashila Trek', place: 'Rudraprayag', difficulty: 'Moderate', description: 'Meadows + temple trail + panoramic summit.', duration: '4 days', altitude: '4,000m', bestSeason: 'Apr - Jun, Sep - Nov', price: 8500, originalPrice: 10000 },
    { name: 'Roopkund Trek', place: 'Chamoli', difficulty: 'Difficult', description: 'A high-altitude adventure trek known for alpine terrain and dramatic landscapes.', duration: '8 days', altitude: '5,029m', bestSeason: 'May - Jun, Sep - Oct', price: 18500, originalPrice: 22000 },
    { name: 'Nag Tibba Trek', place: 'Tehri Garhwal', difficulty: 'One-day', description: 'A short weekend / day-hike style trek with forest trails and Himalayan views.', duration: '2 days', altitude: '3,022m', bestSeason: 'Year Round', price: 3500, originalPrice: 4500 },
    { name: 'Dayara Bugyal Trek', place: 'Uttarkashi', difficulty: 'Moderate', description: 'A beautiful meadow trek, especially great in winter and spring.', duration: '6 days', altitude: '3,408m', bestSeason: 'Dec - Apr, May - Jun', price: 11000, originalPrice: 13000 },
    { name: 'Dodital Trek', place: 'Uttarkashi', difficulty: 'Moderate', description: 'A peaceful trek to a mountain lake through forests.', duration: '5 days', altitude: '3,310m', bestSeason: 'Apr - Jun, Sep - Nov', price: 9500, originalPrice: 11500 },
    { name: 'Gaumukh – Tapovan Trek', place: 'Uttarkashi', difficulty: 'Difficult', description: 'A high-altitude trek to Gaumukh with striking views and a powerful setting.', duration: '7 days', altitude: '4,463m', bestSeason: 'May - Oct', price: 15500, originalPrice: 18000 },
    { name: 'Deoriatal – Chandrashila Trek', place: 'Rudraprayag', difficulty: 'Moderate', description: 'A beautiful lake + summit trek with sweeping views.', duration: '5 days', altitude: '3,680m', bestSeason: 'Apr - Jun, Sep - Nov', price: 10000, originalPrice: 12000 },
    { name: 'Ali Bedni Bugyal Trek', place: 'Chamoli', difficulty: 'Moderate', description: 'Iconic meadows with wide-open Himalayan views.', duration: '6 days', altitude: '3,354m', bestSeason: 'May - Jun, Sep - Oct', price: 11500, originalPrice: 14000 },
    { name: 'Pindari Glacier Trek', place: 'Bageshwar', difficulty: 'Moderate', description: 'A scenic glacier trek popular for its accessible route and mountain views.', duration: '9 days', altitude: '3,660m', bestSeason: 'May - Oct', price: 14500, originalPrice: 17000 },
    { name: 'Surkanda Devi Trek', place: 'Dhanaulti', difficulty: 'One-day', description: 'A popular short trek to the Surkanda Devi temple.', duration: '1 day', altitude: '2,757m', bestSeason: 'Year Round', price: 1200, originalPrice: 1500 },
    { name: 'Neer Garh Waterfall Trek', place: 'Rishikesh', difficulty: 'One-day', description: 'Short waterfall trek near Rishikesh with easy trails.', duration: '1 day', altitude: '400m', bestSeason: 'Year Round', price: 800, originalPrice: 1000 }
  ]

  // Region mapping - maps destination names to places/regions in treks
  const regionMapping = {
    'himachal': ['himachal', 'manali', 'dharamshala', 'mcleod ganj', 'kullu', 'kangra', 'mandi', 'parvati valley', 'spiti', 'lahaul', 'kinnaur', 'narkanda', 'sirmaur'],
    'uttarakhand': ['uttarakhand', 'uttrakhand', 'uttarkashi', 'chamoli', 'dehradun', 'rishikesh', 'haridwar', 'rudraprayag', 'tehri garhwal', 'bageshwar', 'pithoragarh', 'dhanaulti', 'mussoorie', 'chakrata'],
    'kashmir': ['kashmir', 'jammu', 'srinagar', 'gulmarg', 'pahalgam', 'sonamarg'],
    'ladakh': ['ladakh', 'leh', 'nubra', 'pangong', 'kargil']
  }

  const normalizedTreks = useMemo(() => {
    return treks.map((t) => {
      const d = String(t.difficulty || '').toLowerCase()
      let bucket = 'moderate'
      if (d.includes('one')) bucket = 'one-day'
      else if (d.includes('moderate')) bucket = 'moderate'
      else if (d.includes('difficult') || d.includes('challenging') || d.includes('technical')) bucket = 'difficult'
      
      // Extract duration in days for filtering
      const durationDays = parseInt(t.duration?.match(/(\d+)/)?.[1] || '0')
      
      // Determine budget range
      let budgetRange = 'all'
      if (t.price) {
        if (t.price <= 5000) budgetRange = 'budget'
        else if (t.price <= 15000) budgetRange = 'mid'
        else budgetRange = 'premium'
      }
      
      // Extract season months for filtering
      const seasonMonths = t.bestSeason?.toLowerCase() || ''
      
      return { 
        ...t, 
        bucket,
        durationDays,
        budgetRange,
        formattedDuration: formatDuration(t.duration),
        image: getTrekImage(t.name)
      }
    })
  }, [treks])

  const filteredTreks = useMemo(() => {
    let result = normalizedTreks
    
    // Filter by region if regionParam exists
    if (regionParam) {
      const regionKey = regionParam.toLowerCase()
      const regionPlaces = regionMapping[regionKey] || []
      if (regionPlaces.length > 0) {
        result = result.filter((t) => {
          const placeLower = t.place.toLowerCase()
          return regionPlaces.some(place => placeLower.includes(place))
        })
      }
    }
    
    // Filter by difficulty
    if (filter !== 'all') {
      result = result.filter((t) => t.bucket === filter)
    }
    
    // Filter by budget
    if (budgetFilter !== 'all') {
      result = result.filter((t) => t.budgetRange === budgetFilter)
    }
    
    // Filter by duration
    if (durationFilter !== 'all') {
      if (durationFilter === '1-2') {
        result = result.filter((t) => t.durationDays >= 1 && t.durationDays <= 2)
      } else if (durationFilter === '3-5') {
        result = result.filter((t) => t.durationDays >= 3 && t.durationDays <= 5)
      } else if (durationFilter === '6+') {
        result = result.filter((t) => t.durationDays >= 6)
      }
    }
    
    // Filter by season
    if (seasonFilter !== 'all') {
      result = result.filter((t) => {
        const season = t.bestSeason?.toLowerCase() || ''
        if (seasonFilter === 'winter') {
          return season.includes('dec') || season.includes('jan') || season.includes('feb') || season.includes('mar')
        } else if (seasonFilter === 'summer') {
          return season.includes('apr') || season.includes('may') || season.includes('jun')
        } else if (seasonFilter === 'monsoon') {
          return season.includes('jul') || season.includes('aug') || season.includes('sep')
        } else if (seasonFilter === 'autumn') {
          return season.includes('oct') || season.includes('nov')
        }
        return true
      })
    }
    
    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      result = result.filter((t) => 
        t.name.toLowerCase().includes(query) ||
        t.place.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query)
      )
    }
    
    return result
  }, [filter, budgetFilter, durationFilter, seasonFilter, normalizedTreks, searchQuery, regionParam])

  useEffect(() => {
    setVisibleCount(12)
  }, [filter, budgetFilter, durationFilter, seasonFilter, searchQuery, regionParam])

  const visibleTreks = useMemo(() => {
    return filteredTreks.slice(0, visibleCount)
  }, [filteredTreks, visibleCount])

  const canLoadMore = visibleCount < filteredTreks.length
  const showLoadToggle = filteredTreks.length > 12

  const getDifficultyColor = (difficulty) => {
    if (difficulty.toLowerCase().includes('one')) return '#ff8c5a'
    if (difficulty.toLowerCase().includes('difficult')) return '#d9461e'
    return '#ff6b35'
  }

  const getDifficultyDisplay = (difficulty) => {
    if (difficulty.toLowerCase().includes('one')) return 'Easy'
    return difficulty
  }

  return (
    <section className="treks-listing" id="treks">
      <div 
        className="treks-hero"
        style={{
          backgroundImage: `url(${trekBannerImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="treks-hero-overlay"></div>
        <div className="treks-hero-content">
          <h1 className="treks-hero-title">Discover Your Perfect Trek</h1>
          <p className="treks-hero-subtitle">Explore breathtaking trails across the Himalayas</p>
          
          <div className="treks-search-container">
            <div className="treks-search-box">
              <svg className="treks-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="11" cy="11" r="8" strokeWidth="2"/>
                <path d="m21 21-4.35-4.35" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <input
                type="text"
                className="treks-search-input"
                placeholder="Search treks by name, place, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  className="treks-search-clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

        </div>
      </div>

      <div className="treks-container">
        {filteredTreks.length === 0 ? (
          <div className="treks-empty">
            <div className="treks-empty-icon">🔍</div>
            <h3 className="treks-empty-title">No treks found</h3>
            <p className="treks-empty-text">Try adjusting your search or filter criteria</p>
            <button
              className="treks-empty-reset"
              onClick={() => {
                setSearchQuery('')
                setFilter('all')
                setBudgetFilter('all')
                setDurationFilter('all')
                setSeasonFilter('all')
                setSearchParams({})
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            <div className="treks-results-header">
              <div className="treks-results-header-content">
                <h2 className="treks-results-title">
                  {filteredTreks.length} {filteredTreks.length === 1 ? 'Trek' : 'Treks'} Found
                  {regionParam && (
                    <span className="treks-results-region">
                      {' '}in {regionParam.charAt(0).toUpperCase() + regionParam.slice(1)}
                    </span>
                  )}
                </h2>
                
                <div className="treks-filters-bar">
                  <select
                    className="treks-filter-select"
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                  >
                    <option value="all">Difficulty: All</option>
                    <option value="one-day">Difficulty: Easy</option>
                    <option value="moderate">Difficulty: Moderate</option>
                    <option value="difficult">Difficulty: Difficult</option>
                  </select>

                  <select
                    className="treks-filter-select"
                    value={budgetFilter}
                    onChange={(e) => setBudgetFilter(e.target.value)}
                  >
                    <option value="all">Budget: All</option>
                    <option value="budget">Budget: Under ₹5K</option>
                    <option value="mid">Budget: ₹5K-15K</option>
                    <option value="premium">Budget: Above ₹15K</option>
                  </select>

                  <select
                    className="treks-filter-select"
                    value={durationFilter}
                    onChange={(e) => setDurationFilter(e.target.value)}
                  >
                    <option value="all">Duration: All</option>
                    <option value="1-2">Duration: 1-2 Days</option>
                    <option value="3-5">Duration: 3-5 Days</option>
                    <option value="6+">Duration: 6+ Days</option>
                  </select>

                  <select
                    className="treks-filter-select"
                    value={seasonFilter}
                    onChange={(e) => setSeasonFilter(e.target.value)}
                  >
                    <option value="all">Season: All</option>
                    <option value="winter">Season: Winter</option>
                    <option value="summer">Season: Summer</option>
                    <option value="monsoon">Season: Monsoon</option>
                    <option value="autumn">Season: Autumn</option>
                  </select>

                  <button
                    type="button"
                    className="treks-filter-reset"
                    onClick={() => {
                      setFilter('all')
                      setBudgetFilter('all')
                      setDurationFilter('all')
                      setSeasonFilter('all')
                    }}
                  >
                    Reset
                  </button>
                </div>
              </div>
              {searchQuery && !regionParam && (
                <p className="treks-results-subtitle">
                  Showing results for "<strong>{searchQuery}</strong>"
                </p>
              )}
              {regionParam && (
                <p className="treks-results-subtitle">
                  Showing treks in <strong>{regionParam.charAt(0).toUpperCase() + regionParam.slice(1)}</strong>
                </p>
              )}
            </div>

            <div className="treks-grid">
              {visibleTreks.map((t, idx) => (
                <article key={`${t.name}-${t.place}`} className="trek-card">
                  {/* Trek Image */}
                  <div className="trek-card-image-wrapper">
                    <img 
                      src={t.image} 
                      alt={t.name}
                      className="trek-card-image"
                      loading="lazy"
                    />
                    <div className="trek-card-header">
                      <div className="trek-card-number">#{String(idx + 1).padStart(2, '0')}</div>
                      <div
                        className="trek-card-badge"
                        style={{ '--badge-color': getDifficultyColor(t.difficulty) }}
                      >
                        {getDifficultyDisplay(t.difficulty)}
                      </div>
                    </div>
                  </div>

                  <div className="trek-card-body">
                    <h3 className="trek-card-name">{t.name}</h3>
                    <div className="trek-card-location">
                      <svg className="trek-location-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeWidth="2"/>
                        <circle cx="12" cy="10" r="3" strokeWidth="2"/>
                      </svg>
                      {t.place}
                    </div>
                    <p className="trek-card-description">{t.description}</p>

                    <div className="trek-card-details">
                      <div className="trek-detail-item">
                        <svg className="trek-detail-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <circle cx="12" cy="12" r="10" strokeWidth="2"/>
                          <polyline points="12 6 12 12 16 14" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                        <span className="trek-detail-label">Duration</span>
                        <span className="trek-detail-value">{t.formattedDuration}</span>
                      </div>
                      <div className="trek-detail-item">
                        <svg className="trek-detail-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <path d="M12 3L2 21h20L12 3z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M12 3v18" strokeWidth="2" strokeLinecap="round"/>
                          <path d="M7 12h10" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                        <span className="trek-detail-label">Altitude</span>
                        <span className="trek-detail-value">{t.altitude}</span>
                      </div>
                      <div className="trek-detail-item">
                        <svg className="trek-detail-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                        <span className="trek-detail-label">Season</span>
                        <span className="trek-detail-value">{t.bestSeason}</span>
                      </div>
                    </div>
                  </div>

                  <div className="trek-card-footer">
                    <div className="trek-card-footer-content">
                      {t.price && (
                        <div className="trek-card-price-inline">
                          {t.originalPrice && t.originalPrice > t.price && (
                            <div className="trek-price-inline-original-top">
                              ₹{t.originalPrice.toLocaleString('en-IN')}
                            </div>
                          )}
                          <div className="trek-price-inline-main">
                            <span className="trek-price-inline-currency">₹</span>
                            <span className="trek-price-inline-amount">{t.price.toLocaleString('en-IN')}</span>
                          </div>
                          {t.originalPrice && t.originalPrice > t.price && (
                            <div className="trek-price-inline-discount">
                              {Math.round(((t.originalPrice - t.price) / t.originalPrice) * 100)}% OFF
                            </div>
                          )}
                        </div>
                      )}
                      {t.name === 'Triund Trek' ? (
                        <Link className="trek-card-button" to="/trekdetails/triundtrek">
                          View Details
                          <svg className="trek-button-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </Link>
                      ) : (
                        <button
                          className="trek-card-button"
                          type="button"
                          onClick={() => setActiveTrek(t)}
                        >
                          View Details
                          <svg className="trek-button-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {showLoadToggle && (
              <div className="treks-load-more">
                <button
                  type="button"
                  className={`treks-load-more-btn ${canLoadMore ? '' : 'show-less'}`}
                  onClick={() => {
                    if (canLoadMore) {
                      setVisibleCount((c) => Math.min(c + 12, filteredTreks.length))
                    } else {
                      setVisibleCount(12)
                    }
                  }}
                >
                  {canLoadMore ? (
                    <>
                      <span>Load More Treks</span>
                      <svg className="treks-load-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M12 5v14M5 12l7-7 7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </>
                  ) : (
                    <>
                      <span>Show Less</span>
                      <svg className="treks-load-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M12 19V5M5 12l7 7 7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {activeTrek && (
        <div
          className="trek-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Details for ${activeTrek.name}`}
          onClick={() => setActiveTrek(null)}
        >
          <div className="trek-modal" onClick={(e) => e.stopPropagation()}>
            <div className="trek-modal-header">
              <div>
                <div className="trek-modal-title">{activeTrek.name}</div>
                <div className="trek-modal-subtitle">
                  <svg className="trek-location-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeWidth="2"/>
                    <circle cx="12" cy="10" r="3" strokeWidth="2"/>
                  </svg>
                  {activeTrek.place}
                </div>
              </div>
              <button
                className="trek-modal-close"
                type="button"
                aria-label="Close"
                onClick={() => setActiveTrek(null)}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M18 6L6 18M6 6l12 12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>

            <div className="trek-modal-body">
              <div className="trek-modal-badge-container">
                <span
                  className="trek-modal-badge"
                  style={{ '--badge-color': getDifficultyColor(activeTrek.difficulty) }}
                >
                  {activeTrek.difficulty}
                </span>
              </div>
              
              <p className="trek-modal-description">{activeTrek.description}</p>

              {activeTrek.price && (
                <div className="trek-modal-price">
                  <div className="trek-modal-price-main">
                    <span className="trek-modal-price-currency">₹</span>
                    <span className="trek-modal-price-amount">{activeTrek.price.toLocaleString('en-IN')}</span>
                    {activeTrek.originalPrice && activeTrek.originalPrice > activeTrek.price && (
                      <span className="trek-modal-price-original">₹{activeTrek.originalPrice.toLocaleString('en-IN')}</span>
                    )}
                  </div>
                  {activeTrek.originalPrice && activeTrek.originalPrice > activeTrek.price && (
                    <div className="trek-modal-price-discount">
                      {Math.round(((activeTrek.originalPrice - activeTrek.price) / activeTrek.originalPrice) * 100)}% OFF
                    </div>
                  )}
                  <div className="trek-modal-price-per">per person</div>
                </div>
              )}

              {activeTrek.duration && (
                <div className="trek-modal-details">
                  <div className="trek-modal-detail-item">
                    <svg className="trek-info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <circle cx="12" cy="12" r="10" strokeWidth="2"/>
                      <polyline points="12 6 12 12 16 14" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                    <div>
                      <div className="trek-modal-detail-label">Duration</div>
                      <div className="trek-modal-detail-value">{activeTrek.duration}</div>
                    </div>
                  </div>
                  {activeTrek.altitude && (
                    <div className="trek-modal-detail-item">
                      <svg className="trek-info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M12 3L2 21h20L12 3z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M12 3v18" strokeWidth="2" strokeLinecap="round"/>
                        <path d="M7 12h10" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                      <div>
                        <div className="trek-modal-detail-label">Altitude</div>
                        <div className="trek-modal-detail-value">{activeTrek.altitude}</div>
                      </div>
                    </div>
                  )}
                  {activeTrek.bestSeason && (
                    <div className="trek-modal-detail-item">
                      <svg className="trek-info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                      <div>
                        <div className="trek-modal-detail-label">Best Season</div>
                        <div className="trek-modal-detail-value">{activeTrek.bestSeason}</div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default TreksPage
