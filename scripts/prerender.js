import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distPath = path.resolve(__dirname, '../dist')

// Routes to prerender
const routes = [
  { path: '/', file: 'index.html' },
  { path: '/trekdetails/triundtrek', file: 'trekdetails/triundtrek/index.html' },
  { path: '/himachal/treks', file: 'himachal/treks/index.html' },
  { path: '/uttarakhand/treks', file: 'uttarakhand/treks/index.html' },
  { path: '/kashmir/treks', file: 'kashmir/treks/index.html' },
  { path: '/ladakh/treks', file: 'ladakh/treks/index.html' },
]

// Base URL - UPDATE THIS WITH YOUR ACTUAL DOMAIN
const baseUrl = 'https://yoursite.com'

function getTitleForRoute(route) {
  const titles = {
    '/': 'India Holiday Destination - Best Travel Packages & Treks',
    '/trekdetails/triundtrek': 'Triund Trek - Best Trekking Experience in Himachal Pradesh | India Holiday Destination',
    '/himachal/treks': 'Himachal Pradesh Treks - Explore Amazing Trekking Destinations | India Holiday Destination',
    '/uttarakhand/treks': 'Uttarakhand Treks - Best Trekking Packages & Routes | India Holiday Destination',
    '/kashmir/treks': 'Kashmir Treks - Scenic Trekking Adventures | India Holiday Destination',
    '/ladakh/treks': 'Ladakh Treks - High Altitude Trekking Experiences | India Holiday Destination',
  }
  return titles[route] || 'India Holiday Destination'
}

function getMetaTagsForRoute(route) {
  const metaTags = {
    '/': {
      description: 'Discover amazing travel destinations, trekking packages, and holiday experiences across India. Book your perfect adventure with India Holiday Destination.',
      keywords: 'India travel, holiday packages, trekking, destinations, Himachal, Uttarakhand, Kashmir, Ladakh, travel packages, adventure tours',
    },
    '/trekdetails/triundtrek': {
      description: 'Experience the beautiful Triund Trek in Himachal Pradesh. Perfect for beginners with stunning mountain views and camping experience. Book your trek today.',
      keywords: 'Triund trek, Himachal trekking, mountain trek, Dharamshala trek, trekking packages, adventure travel',
    },
    '/himachal/treks': {
      description: 'Explore the best trekking destinations in Himachal Pradesh. From easy to challenging treks, find your perfect adventure. Book trekking packages now.',
      keywords: 'Himachal treks, trekking packages, mountain adventures, Himachal Pradesh, trekking tours, adventure travel',
    },
    '/uttarakhand/treks': {
      description: 'Discover amazing trekking routes in Uttarakhand. From Valley of Flowers to Roopkund, explore the best treks. Book your adventure today.',
      keywords: 'Uttarakhand treks, trekking, mountain adventures, Valley of Flowers, Roopkund, trekking packages',
    },
    '/kashmir/treks': {
      description: 'Experience scenic trekking adventures in Kashmir. Discover beautiful valleys and mountain trails. Book your Kashmir trek package today.',
      keywords: 'Kashmir treks, trekking, mountain adventures, Kashmir valley, adventure travel, trekking packages',
    },
    '/ladakh/treks': {
      description: 'Challenge yourself with high-altitude trekking in Ladakh. Experience the beauty of the Himalayas. Book your Ladakh trek adventure today.',
      keywords: 'Ladakh treks, high altitude trekking, mountain adventures, Ladakh, trekking packages, adventure travel',
    },
  }
  return metaTags[route] || { description: '', keywords: '' }
}

function generateMetaTags(route) {
  const title = getTitleForRoute(route)
  const meta = getMetaTagsForRoute(route)
  const url = `${baseUrl}${route}`
  
  return `
    <title>${title}</title>
    <meta name="description" content="${meta.description}" />
    <meta name="keywords" content="${meta.keywords}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${meta.description}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${url}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${meta.description}" />
    <link rel="canonical" href="${url}" />
  `
}

function prerenderRoute(routeConfig) {
  const { path: route, file } = routeConfig
  console.log(`Prerendering: ${route}`)
  
  try {
    // Read the base index.html from dist
    const baseHtmlPath = path.join(distPath, 'index.html')
    
    if (!fs.existsSync(baseHtmlPath)) {
      console.error(`Error: ${baseHtmlPath} does not exist. Run "npm run build:no-prerender" first.`)
      return
    }
    
    let html = fs.readFileSync(baseHtmlPath, 'utf-8')
    
    // Replace title
    html = html.replace(
      /<title>.*?<\/title>/i,
      generateMetaTags(route)
    )
    
    // Ensure meta tags are in head (add before closing </head>)
    if (!html.includes('property="og:title"')) {
      html = html.replace('</head>', generateMetaTags(route) + '</head>')
    }
    
    // Determine the file path
    const filePath = path.join(distPath, file)
    const dirPath = path.dirname(filePath)
    
    // Create directory structure if needed
    if (dirPath !== distPath) {
      fs.mkdirSync(dirPath, { recursive: true })
    }
    
    // Write the prerendered HTML
    fs.writeFileSync(filePath, html, 'utf-8')
    console.log(`✓ Prerendered: ${route} -> ${filePath}`)
  } catch (error) {
    console.error(`Error prerendering ${route}:`, error.message)
  }
}

// Main prerendering function
async function prerender() {
  console.log('🚀 Starting prerendering...')
  console.log(`📁 Output directory: ${distPath}`)
  console.log(`🌐 Base URL: ${baseUrl}`)
  console.log('')
  
  // Ensure dist directory exists
  if (!fs.existsSync(distPath)) {
    console.error('❌ Error: dist directory does not exist.')
    console.error('   Run "npm run build:no-prerender" first, then "npm run prerender"')
    process.exit(1)
  }
  
  // Check if index.html exists
  const baseHtmlPath = path.join(distPath, 'index.html')
  if (!fs.existsSync(baseHtmlPath)) {
    console.error('❌ Error: index.html not found in dist directory.')
    console.error('   Run "npm run build:no-prerender" first, then "npm run prerender"')
    process.exit(1)
  }
  
  // Prerender each route
  for (const routeConfig of routes) {
    prerenderRoute(routeConfig)
  }
  
  console.log('')
  console.log('✅ Prerendering complete!')
  console.log(`✅ Generated ${routes.length} static HTML files`)
  console.log('')
  console.log('📝 Next steps:')
  console.log('   1. Update baseUrl in scripts/prerender.js with your actual domain')
  console.log('   2. Test pages by opening HTML files in browser')
  console.log('   3. Verify meta tags in page source (View > Developer > View Source)')
  console.log('   4. Deploy to your server')
}

// Run prerendering
prerender().catch((error) => {
  console.error('Fatal error:', error)
  process.exit(1)
})
