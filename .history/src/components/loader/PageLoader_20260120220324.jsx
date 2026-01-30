import { useEffect, useRef, useState } from 'react'
import './PageLoader.css'
import loaderGif from '../../img/loader.gif'

export default function PageLoader() {
  const MIN_VISIBLE_MS = 3000
  const FADE_OUT_MS = 420

  const startedAtRef = useRef(Date.now())

  const [isLoaded, setIsLoaded] = useState(() => document.readyState === 'complete')
  // Always show initially so user can actually see it (then hide after load + minimum time).
  const [isVisible, setIsVisible] = useState(true)
  const [isHiding, setIsHiding] = useState(false)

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
      <div className="ihd-loader__card" aria-label="Loading website">
        <div className="ihd-loader__gifWrap" aria-hidden="true">
          <img className="ihd-loader__gif" src={loaderGif} alt="Loading" />
        </div>
        <div className="ihd-loader__title">India Holiday Destination</div>
        <div className="ihd-loader__subtitle">Loading your experience…</div>
        <div className="ihd-loader__bar" aria-hidden="true" />
      </div>
    </div>
  )
}

