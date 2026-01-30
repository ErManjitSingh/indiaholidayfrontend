import { useEffect, useRef, useState } from 'react'
import './PageLoader.css'
import loaderGif from '../../img/loader.gif'

export default function PageLoader() {
  const MIN_VISIBLE_MS = 3000
  const FADE_OUT_MS = 420

  const startedAtRef = useRef(Date.now())

  const [isLoaded, setIsLoaded] = useState(() => document.readyState === 'complete')
  const [isVisible, setIsVisible] = useState(true)
  const [isHiding, setIsHiding] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    function onLoad() {
      setIsLoaded(true)
    }

    if (document.readyState === 'complete') {
      onLoad()
      return
    }

    window.addEventListener('load', onLoad, { once: true })
    return () => window.removeEventListener('load', onLoad)
  }, [])

  useEffect(() => {
    const cls = 'ihd-page--loading'
    if (isVisible) document.body.classList.add(cls)
    else document.body.classList.remove(cls)
    return () => document.body.classList.remove(cls)
  }, [isVisible])

  // Progress animation
  useEffect(() => {
    if (!isVisible) return
    
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) return prev
        return prev + Math.random() * 15
      })
    }, 100)

    if (isLoaded) {
      setProgress(100)
    }

    return () => clearInterval(interval)
  }, [isVisible, isLoaded])

  useEffect(() => {
    if (!isVisible) return
    if (!isLoaded) return

    const elapsed = Date.now() - startedAtRef.current
    const remaining = Math.max(0, MIN_VISIBLE_MS - elapsed)

    const t1 = window.setTimeout(() => setIsHiding(true), remaining)
    const t2 = window.setTimeout(() => setIsVisible(false), remaining + FADE_OUT_MS)

    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [isLoaded, isVisible])

  if (!isVisible) return null

  return (
    <div className={`ihd-loader ${isHiding ? 'ihd-loader--hide' : ''}`} role="status" aria-live="polite">
      <div className="ihd-loader__background">
        <div className="ihd-loader__gradient-orb ihd-loader__gradient-orb-1"></div>
        <div className="ihd-loader__gradient-orb ihd-loader__gradient-orb-2"></div>
        <div className="ihd-loader__gradient-orb ihd-loader__gradient-orb-3"></div>
      </div>
      
      <div className="ihd-loader__card" aria-label="Loading website">
        <div className="ihd-loader__logo-container">
          <div className="ihd-loader__gifWrap">
            <img className="ihd-loader__gif" src={loaderGif} alt="Loading" />
          </div>
        </div>
        
        <div className="ihd-loader__content">
          <h1 className="ihd-loader__title">
            <span className="ihd-loader__title-text">India Holiday Destination</span>
          </h1>
          <p className="ihd-loader__subtitle">Preparing your adventure...</p>
        </div>

        <div className="ihd-loader__progress-container">
          <div className="ihd-loader__progress-bar">
            <div 
              className="ihd-loader__progress-fill" 
              style={{ width: `${Math.min(progress, 100)}%` }}
            ></div>
            <div className="ihd-loader__progress-shine"></div>
          </div>
          <div className="ihd-loader__progress-text">{Math.round(Math.min(progress, 100))}%</div>
        </div>

        <div className="ihd-loader__dots">
          <span className="ihd-loader__dot"></span>
          <span className="ihd-loader__dot"></span>
          <span className="ihd-loader__dot"></span>
        </div>
      </div>
    </div>
  )
}
