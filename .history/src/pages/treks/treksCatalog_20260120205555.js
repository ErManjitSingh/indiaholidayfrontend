// Central trek catalog.
// Add/adjust treks here to control:
// - SEO-friendly URL slugs
// - Treks listing page
// - Trek detail pages (via /treks/:slug)

function slugify(name) {
  return String(name)
    .toLowerCase()
    .replace(/[\u2013\u2014]/g, '-') // en/em dash → hyphen
    .replace(/[’'"]/g, '')
    .replace(/[^a-z0-9\s-]/g, '') // keep letters/numbers/spaces/hyphen
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

// Exported helper so homepage trek cards can link to the same SEO-friendly slugs.
export function slugifyTrekName(name) {
  return slugify(name)
}

function makeTrek({
  name,
  region,
  place,
  difficulty,
  duration,
  bestTime,
  altitude,
  overview,
  highlights,
  itinerary,
  faqs,
}) {
  return {
    name,
    slug: slugify(name),
    region,
    place,
    difficulty,
    // Optional detail fields (fill these in one by one for richer pages)
    duration,
    bestTime,
    altitude,
    overview,
    highlights,
    itinerary,
    faqs,
  }
}

export const TREKS = [
  // --------------------------- Himachal Pradesh --------------------------- //
  makeTrek({
    name: 'Triund Trek',
    region: 'Himachal Pradesh',
    place: 'Dharamshala – McLeod Ganj',
    difficulty: 'Moderate',
    duration: '1–2 days',
    bestTime: 'Mar–Jun, Sep–Dec (weather dependent)',
    altitude: '≈ 2,850 m (Triund top)',
    overview:
      'Triund is one of the best beginner-friendly Himalayan treks near McLeod Ganj. It’s known for a clear ridgeline trail, stunning Dhauladhar views, and a quick weekend-friendly itinerary.',
    highlights: [
      'Dhauladhar mountain views and sunset point',
      'Perfect weekend trek from McLeod Ganj',
      'Great for first-time trekkers',
      'Option to camp overnight',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'McLeod Ganj → Triund',
        details:
          'Start early, trek via Dharamkot/Galu, take breaks at viewpoints. Reach Triund by afternoon/evening. Enjoy sunset and overnight camping/stay.',
      },
      {
        day: 'Day 2',
        title: 'Triund → McLeod Ganj',
        details: 'Sunrise views, breakfast, descend back the same route. Keep water and snacks handy.',
      },
    ],
    faqs: [
      { q: 'Is Triund Trek suitable for beginners?', a: 'Yes—Triund is widely considered beginner-friendly with a well-marked route.' },
      { q: 'Do I need a guide?', a: 'Not mandatory for most people, but a guide is helpful if you’re trekking in winter or prefer support.' },
      { q: 'Can I do it in one day?', a: 'Yes, many people do a one-day hike, but an overnight stay is recommended for the full experience.' },
    ],
  }),
  makeTrek({ name: 'Hampta Pass Trek', region: 'Himachal Pradesh', place: 'Manali', difficulty: 'Difficult' }),
  makeTrek({ name: 'Beas Kund Trek', region: 'Himachal Pradesh', place: 'Manali', difficulty: 'Moderate' }),
  makeTrek({ name: 'Bhrigu Lake Trek', region: 'Himachal Pradesh', place: 'Manali', difficulty: 'Moderate' }),
  makeTrek({ name: 'Kheerganga Trek', region: 'Himachal Pradesh', place: 'Parvati Valley', difficulty: 'Moderate' }),
  makeTrek({ name: 'Indrahar Pass Trek', region: 'Himachal Pradesh', place: 'Dharamshala', difficulty: 'Difficult' }),
  makeTrek({ name: 'Chandrakhani Pass Trek', region: 'Himachal Pradesh', place: 'Kullu Valley', difficulty: 'Moderate' }),
  makeTrek({ name: 'Kareri Lake Trek', region: 'Himachal Pradesh', place: 'Kangra', difficulty: 'Moderate' }),
  makeTrek({ name: 'Friendship Peak Trek', region: 'Himachal Pradesh', place: 'Manali', difficulty: 'Difficult' }),
  makeTrek({ name: 'Pin Parvati Pass Trek', region: 'Himachal Pradesh', place: 'Parvati Valley → Spiti', difficulty: 'Difficult' }),
  makeTrek({ name: 'Rupin Pass Trek', region: 'Himachal Pradesh', place: 'Himachal (High altitude)', difficulty: 'Difficult' }),
  makeTrek({ name: 'Bara Bhangal Trek', region: 'Himachal Pradesh', place: 'Kangra', difficulty: 'Difficult' }),
  makeTrek({ name: 'Deo Tibba Base Camp Trek', region: 'Himachal Pradesh', place: 'Manali', difficulty: 'Difficult' }),
  makeTrek({ name: 'Miyar Valley Trek', region: 'Himachal Pradesh', place: 'Lahaul', difficulty: 'Difficult' }),
  makeTrek({ name: 'Kang La Pass Trek', region: 'Himachal Pradesh', place: 'Lahaul', difficulty: 'Difficult' }),
  makeTrek({ name: 'Lamkhaga Pass Trek', region: 'Himachal Pradesh', place: 'High-altitude (Himachal)', difficulty: 'Difficult' }),
  makeTrek({ name: 'Thamsar Pass Trek', region: 'Himachal Pradesh', place: 'Kangra', difficulty: 'Difficult' }),
  makeTrek({ name: 'Bhaba Pass Trek', region: 'Himachal Pradesh', place: 'Kinnaur – Spiti', difficulty: 'Difficult' }),
  makeTrek({ name: 'Kinnaur Kailash Trek', region: 'Himachal Pradesh', place: 'Kinnaur', difficulty: 'Difficult' }),
  makeTrek({ name: 'Manimahesh Kailash Trek', region: 'Himachal Pradesh', place: 'Chamba', difficulty: 'Difficult' }),
  makeTrek({ name: 'Prashar Lake Trek', region: 'Himachal Pradesh', place: 'Mandi', difficulty: 'Moderate' }),
  makeTrek({ name: 'Jalori Pass – Serolsar Lake Trek', region: 'Himachal Pradesh', place: 'Jalori Pass (Kullu)', difficulty: 'Moderate' }),
  makeTrek({ name: 'Shikari Devi Trek', region: 'Himachal Pradesh', place: 'Mandi', difficulty: 'Moderate' }),
  makeTrek({ name: 'Hatu Peak Trek', region: 'Himachal Pradesh', place: 'Narkanda', difficulty: 'Moderate' }),
  makeTrek({ name: 'Sainj Valley Trek', region: 'Himachal Pradesh', place: 'Kullu', difficulty: 'Moderate' }),
  makeTrek({ name: 'Tirthan Valley Trek', region: 'Himachal Pradesh', place: 'Kullu', difficulty: 'Moderate' }),
  makeTrek({ name: 'Tosh Valley Trek', region: 'Himachal Pradesh', place: 'Parvati Valley', difficulty: 'Moderate' }),
  makeTrek({ name: 'Malana Village Trek', region: 'Himachal Pradesh', place: 'Kullu', difficulty: 'Moderate' }),
  makeTrek({ name: 'Bijli Mahadev Trek', region: 'Himachal Pradesh', place: 'Kullu', difficulty: 'One-day' }),
  makeTrek({ name: 'Jogini Waterfall Trek', region: 'Himachal Pradesh', place: 'Manali', difficulty: 'One-day' }),
  makeTrek({ name: 'Vashisht Temple Trek', region: 'Himachal Pradesh', place: 'Manali', difficulty: 'One-day' }),
  makeTrek({ name: 'Lama Dugh Trek', region: 'Himachal Pradesh', place: 'McLeod Ganj', difficulty: 'One-day' }),
  makeTrek({ name: 'Solang Valley Trek', region: 'Himachal Pradesh', place: 'Manali', difficulty: 'One-day' }),
  makeTrek({ name: 'Churdhar Peak Trek', region: 'Himachal Pradesh', place: 'Sirmaur (HP)', difficulty: 'One-day' }),
  makeTrek({ name: 'Kareri Village Trek', region: 'Himachal Pradesh', place: 'Kangra', difficulty: 'One-day' }),
  makeTrek({ name: 'Kothi Village Trek', region: 'Himachal Pradesh', place: 'Manali', difficulty: 'One-day' }),
  makeTrek({ name: 'Hallan Valley Trek', region: 'Himachal Pradesh', place: 'Manali', difficulty: 'One-day' }),
  makeTrek({ name: 'Fojal Valley Trek', region: 'Himachal Pradesh', place: 'Kullu', difficulty: 'One-day' }),
  makeTrek({ name: 'Bansar Trek', region: 'Himachal Pradesh', place: 'Himachal Pradesh', difficulty: 'Moderate' }),
  makeTrek({ name: 'Dhel Thach Trek', region: 'Himachal Pradesh', place: 'Himachal Pradesh', difficulty: 'Moderate' }),
  makeTrek({ name: 'Rakhcham – Sangla Trek', region: 'Himachal Pradesh', place: 'Kinnaur', difficulty: 'Moderate' }),
  makeTrek({ name: 'Rakcham to Chitkul Trek', region: 'Himachal Pradesh', place: 'Kinnaur', difficulty: 'Moderate' }),
  makeTrek({ name: 'Chitkul – Baspa Valley Trek', region: 'Himachal Pradesh', place: 'Kinnaur', difficulty: 'Moderate' }),
  makeTrek({ name: 'Udaipur – Trilokinath Trek', region: 'Himachal Pradesh', place: 'Lahaul', difficulty: 'Moderate' }),
  makeTrek({ name: 'Jalsu Pass Trek', region: 'Himachal Pradesh', place: 'Kangra', difficulty: 'Difficult' }),

  // ----------------------------- Uttarakhand ------------------------------ //
  makeTrek({ name: 'Kedarkantha Trek', region: 'Uttarakhand', place: 'Uttarkashi', difficulty: 'Difficult' }),
  makeTrek({ name: 'Valley of Flowers Trek', region: 'Uttarakhand', place: 'Chamoli', difficulty: 'Moderate' }),
  makeTrek({ name: 'Har Ki Dun Trek', region: 'Uttarakhand', place: 'Uttarkashi', difficulty: 'Moderate' }),
  makeTrek({ name: 'Kuari Pass Trek', region: 'Uttarakhand', place: 'Chamoli', difficulty: 'Moderate' }),
  makeTrek({ name: 'Chopta – Tungnath – Chandrashila Trek', region: 'Uttarakhand', place: 'Rudraprayag', difficulty: 'Moderate' }),
  makeTrek({ name: 'Roopkund Trek', region: 'Uttarakhand', place: 'Chamoli', difficulty: 'Difficult' }),
  makeTrek({ name: 'Nag Tibba Trek', region: 'Uttarakhand', place: 'Tehri Garhwal', difficulty: 'One-day' }),
  makeTrek({ name: 'Dayara Bugyal Trek', region: 'Uttarakhand', place: 'Uttarkashi', difficulty: 'Moderate' }),
  makeTrek({ name: 'Dodital Trek', region: 'Uttarakhand', place: 'Uttarkashi', difficulty: 'Moderate' }),
  makeTrek({ name: 'Gaumukh – Tapovan Trek', region: 'Uttarakhand', place: 'Uttarkashi', difficulty: 'Difficult' }),
  makeTrek({ name: 'Bali Pass Trek', region: 'Uttarakhand', place: 'Uttarkashi', difficulty: 'Difficult' }),
  makeTrek({ name: 'Auden’s Col Trek', region: 'Uttarakhand', place: 'Uttarkashi', difficulty: 'Difficult' }),
  makeTrek({ name: 'Kalindi Khal Trek', region: 'Uttarakhand', place: 'Uttarkashi', difficulty: 'Difficult' }),
  makeTrek({ name: 'Nanda Devi Base Camp Trek', region: 'Uttarakhand', place: 'Chamoli', difficulty: 'Difficult' }),
  makeTrek({ name: 'Pindari Glacier Trek', region: 'Uttarakhand', place: 'Bageshwar', difficulty: 'Moderate' }),
  makeTrek({ name: 'Milam Glacier Trek', region: 'Uttarakhand', place: 'Pithoragarh', difficulty: 'Difficult' }),
  makeTrek({ name: 'Kafni Glacier Trek', region: 'Uttarakhand', place: 'Bageshwar', difficulty: 'Moderate' }),
  makeTrek({ name: 'Sunderdhunga Trek', region: 'Uttarakhand', place: 'Bageshwar', difficulty: 'Moderate' }),
  makeTrek({ name: 'Satopanth Tal Trek', region: 'Uttarakhand', place: 'Chamoli', difficulty: 'Difficult' }),
  makeTrek({ name: 'Vasuki Tal Trek', region: 'Uttarakhand', place: 'Rudraprayag', difficulty: 'Difficult' }),
  makeTrek({ name: 'Deoriatal – Chandrashila Trek', region: 'Uttarakhand', place: 'Rudraprayag', difficulty: 'Moderate' }),
  makeTrek({ name: 'Madhyamaheshwar Trek', region: 'Uttarakhand', place: 'Rudraprayag', difficulty: 'Moderate' }),
  makeTrek({ name: 'Gidara Bugyal Trek', region: 'Uttarakhand', place: 'Uttarkashi', difficulty: 'Difficult' }),
  makeTrek({ name: 'Phulara Ridge Trek', region: 'Uttarakhand', place: 'Uttarkashi', difficulty: 'Moderate' }),
  makeTrek({ name: 'Ali Bedni Bugyal Trek', region: 'Uttarakhand', place: 'Chamoli', difficulty: 'Moderate' }),
  makeTrek({ name: 'Panwali Kantha Trek', region: 'Uttarakhand', place: 'Rudraprayag', difficulty: 'Moderate' }),
  makeTrek({ name: 'Chopta – Deoria Tal Trek', region: 'Uttarakhand', place: 'Rudraprayag', difficulty: 'Moderate' }),
  makeTrek({ name: 'Rudranath Trek', region: 'Uttarakhand', place: 'Chamoli', difficulty: 'Difficult' }),
  makeTrek({ name: 'George Everest Trek', region: 'Uttarakhand', place: 'Mussoorie', difficulty: 'One-day' }),
  makeTrek({ name: 'Benog Tibba Trek', region: 'Uttarakhand', place: 'Mussoorie', difficulty: 'One-day' }),
  makeTrek({ name: 'Bhadraj Hill Trek', region: 'Uttarakhand', place: 'Mussoorie', difficulty: 'One-day' }),
  makeTrek({ name: 'Deoban Trek', region: 'Uttarakhand', place: 'Chakrata', difficulty: 'One-day' }),
  makeTrek({ name: 'Tiger Falls Trek', region: 'Uttarakhand', place: 'Chakrata', difficulty: 'One-day' }),
  makeTrek({ name: 'Neer Garh Waterfall Trek', region: 'Uttarakhand', place: 'Rishikesh', difficulty: 'One-day' }),
  makeTrek({ name: 'Patna Waterfall Trek', region: 'Uttarakhand', place: 'Rishikesh', difficulty: 'One-day' }),
  makeTrek({ name: 'Nag Devta Temple Trek', region: 'Uttarakhand', place: 'Mussoorie', difficulty: 'One-day' }),
  makeTrek({ name: 'Surkanda Devi Trek', region: 'Uttarakhand', place: 'Dhanaulti', difficulty: 'One-day' }),
  makeTrek({ name: 'Tapovan Trek (Rishikesh)', region: 'Uttarakhand', place: 'Rishikesh', difficulty: 'One-day' }),
  makeTrek({ name: 'Kanatal – Kaudia Forest Trek', region: 'Uttarakhand', place: 'Kanatal', difficulty: 'One-day' }),
  makeTrek({ name: 'Pindari – Zero Point Trek', region: 'Uttarakhand', place: 'Bageshwar', difficulty: 'Moderate' }),
  makeTrek({ name: 'Khaliya Top Trek', region: 'Uttarakhand', place: 'Pithoragarh', difficulty: 'Moderate' }),
  makeTrek({ name: 'Dhana Kaurali Trek', region: 'Uttarakhand', place: 'Uttarakhand', difficulty: 'Moderate' }),
  makeTrek({ name: 'Mayali Pass Trek', region: 'Uttarakhand', place: 'Uttarkashi', difficulty: 'Difficult' }),
  makeTrek({ name: 'Borasu Pass Trek', region: 'Uttarakhand', place: 'Uttarkashi', difficulty: 'Difficult' }),
  makeTrek({ name: 'Lamkhaga Pass Trek (UK–HP route)', region: 'Uttarakhand', place: 'Crossover (Uttarakhand ↔ Himachal)', difficulty: 'Difficult' }),
]

export function getTrekBySlug(slug) {
  return TREKS.find((t) => t.slug === slug) || null
}

export function getTreksByRegion(region) {
  return TREKS.filter((t) => t.region === region)
}

