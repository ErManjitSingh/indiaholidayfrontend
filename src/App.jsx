import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import chatbotIcon from './img/chatbot.png'
import Header from './components/header/Header'
import Footer from './components/footer/Footer'
import PageLoader from './components/loader/PageLoader'
import ScrollToTop from './components/ScrollToTop'
import MaintenanceMarquee from './components/maintenanceMarquee/MaintenanceMarquee'

// Lazy load components for code splitting
const Banner = lazy(() => import('./components/banner/Banner'))
const Destinations = lazy(() => import('./components/destinations/Destinations'))
const Treks = lazy(() => import('./components/treks/Treks'))
const UttarakhandTreks = lazy(() => import('./components/uttarakhandTreks/UttarakhandTreks'))
const TriundTrek = lazy(() => import('./pages/trekdetails/triundtrek/TriundTrek'))
const DestinationTreks = lazy(() => import('./pages/DestinationTreks'))
const TreksPage = lazy(() => import('./pages/TreksPage'))

// Loading fallback component
function LoadingFallback() {
  return (
    <div className="flex justify-center items-center min-h-[200px] p-8">
      <div className="w-10 h-10 border-4 border-gray-200 border-t-orange-500 rounded-full animate-spin"></div>
    </div>
  )
}

// Small helpers kept in this file for beginner-friendliness.
function makeId() {
  // `crypto.randomUUID()` is supported in modern browsers; fall back if needed.
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID()
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

function formatTime(timestampMs) {
  try {
    return new Date(timestampMs).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  } catch {
    return ''
  }
}

/**
 * Beginner-friendly "bot logic" using keyword checks.
 * Easy upgrade later: replace this function with an API call (OpenAI, your backend, etc).
 */
const QUICK_QA = [
  {
    question: 'Popular treks in Himachal Pradesh',
    answer:
      'Popular Himachal treks include Triund, Hampta Pass, Bhrigu Lake, and Kheerganga.\nTell me your month and fitness level and I’ll suggest the best match.',
    keywords: ['himachal', 'triund', 'hampta', 'bhrigu', 'kheerganga', 'popular'],
  },
  {
    question: 'Best time to visit Uttarakhand',
    answer:
      'For most Uttarakhand treks, Apr–Jun and Sep–Nov are great (pleasant weather + clear views).\nFor snow treks, Dec–Feb works best (route dependent).',
    keywords: ['uttarakhand', 'best time', 'season', 'month', 'weather'],
  },
  {
    question: 'One-day treks near me',
    answer:
      'If you share your city (or nearest big city) and your preferred difficulty (easy/moderate), I can suggest good one‑day treks nearby.',
    keywords: ['near me', 'one day', 'day trek', 'nearby'],
  },
  {
    question: 'Budget trekking packages',
    answer:
      'Budget packages usually depend on duration, group size, and inclusions (stay, meals, transport, guide).\nTell me your budget range and days available, and I’ll recommend options.',
    keywords: ['budget', 'package', 'cost', 'price', 'cheap'],
  },
  {
    question: 'How to book a trek?',
    answer:
      'Booking is simple: pick a trek + date, share number of people, and confirm inclusions.\nIf you tell me the trek name and month, I can guide you step‑by‑step.',
    keywords: ['book', 'booking', 'reserve', 'payment'],
  },
]

function normalize(text) {
  return text.trim().toLowerCase()
}

function findQuickAnswer(userText) {
  const t = normalize(userText)

  // Exact match for predefined questions (best UX for chip clicks).
  const exact = QUICK_QA.find((q) => normalize(q.question) === t)
  if (exact) return exact.answer

  // Keyword match for typed messages.
  for (const q of QUICK_QA) {
    if (q.keywords?.some((kw) => t.includes(normalize(kw)))) return q.answer
  }

  return null
}

function getBotReply(userText) {
  const text = userText.trim().toLowerCase()

  // 1) Predefined Q&A (chips + keyword matching)
  const quick = findQuickAnswer(userText)
  if (quick) return quick

  // Greetings
  if (
    text === 'hi' ||
    text === 'hello' ||
    text === 'hey' ||
    text.includes('good morning') ||
    text.includes('good afternoon') ||
    text.includes('good evening')
  ) {
    return "Hi! I’m your travel assistant. Ask me about destinations, treks, or how to contact us."
  }

  // Help
  if (text === 'help' || text.includes('what can you do') || text.includes('how to use')) {
    return (
      "Here are a few things you can ask:\n" +
      "- “Suggest a destination”\n" +
      "- “Treks in Uttarakhand”\n" +
      "- “How can I contact you?”\n" +
      "- “Packages for honeymoon”"
    )
  }

  // Simple travel-related keywords
  if (text.includes('uttarakhand')) {
    return 'Uttarakhand is great for scenic treks. Tell me your fitness level and preferred months, and I’ll suggest options.'
  }
  if (text.includes('himachal')) {
    return 'Himachal has amazing mountain getaways. Are you looking for a trek, sightseeing, or a relaxed trip?'
  }
  if (text.includes('honeymoon')) {
    return 'For honeymoon trips, hill stations and serene stays work well. Share your budget and travel dates for better suggestions.'
  }
  if (text.includes('contact') || text.includes('phone') || text.includes('email') || text.includes('support')) {
    return 'Tell me what help you need (booking, pricing, itinerary). I’ll guide you with the next steps.'
  }

  // Default fallback
  return "I’m not fully sure yet, but I can help. Try asking for “help”, or tell me your destination and travel dates."
}

function ChatbotWidget() {
  const location = useLocation()
  const isTriundTrekPage = location.pathname.replace(/\/+$/, '') === '/trekdetails/triundtrek'

  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [isBotTyping, setIsBotTyping] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(true)
  const [hasInteracted, setHasInteracted] = useState(false)

  const initialMessages = useRef([
    {
      id: makeId(),
      role: 'bot',
      text: 'Hello! I’m an AI travel assistant.\nTap a quick question below or type your message. (Say “help” anytime.)',
      timestampMs: Date.now(),
    },
  ]).current

  const [messages, setMessages] = useState(initialMessages)

  const endOfMessagesRef = useRef(null)
  const replyTimeoutRef = useRef(null)

  // Auto-scroll to the latest message (like popular chat apps).
  useEffect(() => {
    if (!isOpen) return
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [isOpen, messages.length, isBotTyping])

  // Cleanup any pending timeouts on unmount.
  useEffect(() => {
    return () => {
      if (replyTimeoutRef.current) window.clearTimeout(replyTimeoutRef.current)
    }
  }, [])

  function addMessage(role, text) {
    setMessages((prev) => [
      ...prev,
      {
        id: makeId(),
        role,
        text,
        timestampMs: Date.now(),
      },
    ])
  }

  async function handleSend() {
    const text = input.trim()
    if (!text || isBotTyping) return

    if (!hasInteracted) setHasInteracted(true)
    if (showSuggestions) setShowSuggestions(false)

    addMessage('user', text)
    setInput('')
    setIsBotTyping(true)

    // Simulated delay to feel more natural.
    // Later upgrade: replace setTimeout + getBotReply() with a real API call.
    replyTimeoutRef.current = window.setTimeout(() => {
      const reply = getBotReply(text)
      addMessage('bot', reply)
      setIsBotTyping(false)
    }, 700)
  }

  function handleQuickQuestion(questionText) {
    if (isBotTyping) return

    if (!hasInteracted) setHasInteracted(true)
    if (showSuggestions) setShowSuggestions(false)

    addMessage('user', questionText)
    setIsBotTyping(true)

    replyTimeoutRef.current = window.setTimeout(() => {
      const reply = getBotReply(questionText)
      addMessage('bot', reply)
      setIsBotTyping(false)
    }, 650)
  }

  function handleKeyDown(e) {
    // Press Enter to send. (Shift+Enter can be added later by switching to a textarea.)
    if (e.key === 'Enter') {
      e.preventDefault()
      handleSend()
    }
  }

  function handleClear() {
    if (replyTimeoutRef.current) window.clearTimeout(replyTimeoutRef.current)
    setIsBotTyping(false)
    setMessages(initialMessages)
    setHasInteracted(false)
    setShowSuggestions(true)
  }

  return (
    <>
      {/* Floating button */}
      <button
        type="button"
        className={`ihd-chatbot__fab ${isTriundTrekPage ? 'ihd-chatbot__fab--raised' : ''}`}
        onClick={() => setIsOpen((v) => !v)}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
        title={isOpen ? 'Close chat' : 'Chat now'}
      >
        {isOpen ? (
          <svg className="ihd-chatbot__fabClose" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
              d="M18 6L6 18M6 6l12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <img className="ihd-chatbot__fabIcon" src={chatbotIcon} alt="" />
        )}
      </button>

      {/* Chat panel */}
      {isOpen ? (
        <section
          className={`ihd-chatbot__panel ${isTriundTrekPage ? 'ihd-chatbot__panel--raised' : ''}`}
          aria-label="AI Chatbot"
        >
          <header className="ihd-chatbot__header">
            <div className="ihd-chatbot__title">
              <div className="ihd-chatbot__titleText">AI Travel Assistant</div>
            </div>
            <div className="ihd-chatbot__headerActions">
              <button
                type="button"
                className="ihd-chatbot__ghostBtn"
                onClick={() => setShowSuggestions((v) => !v)}
                aria-pressed={showSuggestions}
                title={showSuggestions ? 'Hide suggestions' : 'Show suggestions'}
              >
                {showSuggestions ? 'Hide' : 'Questions'}
              </button>
              <button type="button" className="ihd-chatbot__ghostBtn" onClick={handleClear}>
                Clear
              </button>
              <button type="button" className="ihd-chatbot__ghostBtn" onClick={() => setIsOpen(false)}>
                Close
              </button>
            </div>
          </header>

          <div className="ihd-chatbot__messages" role="log" aria-live="polite">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`ihd-chatbot__row ${m.role === 'user' ? 'ihd-chatbot__row--user' : 'ihd-chatbot__row--bot'}`}
              >
                <div className={`ihd-chatbot__bubble ${m.role === 'user' ? 'ihd-chatbot__bubble--user' : ''}`}>
                  <div className="ihd-chatbot__text">{m.text}</div>
                  <div className="ihd-chatbot__meta">{formatTime(m.timestampMs)}</div>
                </div>
              </div>
            ))}

            {isBotTyping ? (
              <div className="ihd-chatbot__row ihd-chatbot__row--bot">
                <div className="ihd-chatbot__bubble">
                  <div className="ihd-chatbot__typing" aria-label="Bot is typing">
                    <span className="ihd-chatbot__dot" />
                    <span className="ihd-chatbot__dot" />
                    <span className="ihd-chatbot__dot" />
                  </div>
                  <div className="ihd-chatbot__meta">Typing…</div>
                </div>
              </div>
            ) : null}

            <div ref={endOfMessagesRef} />
          </div>

          {/* Predefined questions (chips). Hide after first interaction (but user can re-open). */}
          {showSuggestions ? (
            <div className="ihd-chatbot__suggestions" aria-label="Predefined questions">
              <div className="ihd-chatbot__suggestionsTitle">
                {hasInteracted ? 'More questions' : 'Quick start'}
              </div>
              <div className="ihd-chatbot__chips" role="list">
                {QUICK_QA.map((q) => (
                  <button
                    key={q.question}
                    type="button"
                    className="ihd-chatbot__chip"
                    onClick={() => handleQuickQuestion(q.question)}
                    role="listitem"
                    title={q.question}
                  >
                    {q.question}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <form
            className="ihd-chatbot__composer"
            onSubmit={(e) => {
              e.preventDefault()
              handleSend()
            }}
          >
            <input
              className="ihd-chatbot__input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a message…"
              aria-label="Message input"
              disabled={isBotTyping}
            />
            <button
              type="submit"
              className="ihd-chatbot__sendBtn"
              disabled={!input.trim() || isBotTyping}
              aria-label="Send message"
              title="Send"
            >
              Send
            </button>
          </form>
        </section>
      ) : null}
    </>
  )
}

function HomePage() {
  return (
    <>
      <Suspense fallback={<LoadingFallback />}>
        <Banner />
      </Suspense>
      <Suspense fallback={<LoadingFallback />}>
        <Destinations />
      </Suspense>
      <Suspense fallback={<LoadingFallback />}>
        <Treks />
      </Suspense>
      <Suspense fallback={<LoadingFallback />}>
        <UttarakhandTreks />
      </Suspense>
    </>
  )
}

function SiteLayout() {
  return (
    <>
      <ScrollToTop />
      <MaintenanceMarquee />
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}

function NotFound() {
  return (
    <main style={{ padding: '48px 16px', maxWidth: 1100, margin: '0 auto' }}>
      <h2 style={{ margin: 0, fontSize: 32, fontWeight: 900, color: '#0f172a' }}>Page not found</h2>
      <p style={{ marginTop: 10, color: '#475569', fontWeight: 700 }}>
        The page you’re looking for doesn’t exist.
      </p>
      <Link
        to="/"
        style={{
          display: 'inline-flex',
          marginTop: 14,
          padding: '12px 16px',
          borderRadius: 12,
          textDecoration: 'none',
          fontWeight: 900,
          color: '#9a3412',
          background: 'rgba(255, 107, 53, 0.10)',
          border: '2px solid rgba(255, 107, 53, 0.25)',
        }}
      >
        Go to Home
      </Link>
    </main>
  )
}

function App() {
  return (
    <>
      <PageLoader />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route 
            path="/treks" 
            element={
              <Suspense fallback={<LoadingFallback />}>
                <TreksPage />
              </Suspense>
            } 
          />
          <Route 
            path="/trekdetails/triundtrek" 
            element={
              <Suspense fallback={<LoadingFallback />}>
                <TriundTrek />
              </Suspense>
            } 
          />
          <Route 
            path="/:destination/treks" 
            element={
              <Suspense fallback={<LoadingFallback />}>
                <DestinationTreks />
              </Suspense>
            } 
          />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      {/* Chatbot overlay (kept in App.jsx as requested) */}
      <ChatbotWidget />
    </>
  )
}

export default App
