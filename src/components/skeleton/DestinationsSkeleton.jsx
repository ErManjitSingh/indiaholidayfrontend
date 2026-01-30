import Skeleton from './Skeleton'
import './DestinationsSkeleton.css'

function DestinationsSkeleton() {
  return (
    <section className="destinations-skeleton">
      <div className="destinations-skeleton-container">
        {/* Header Skeleton */}
        <div className="destinations-skeleton-header">
          <div>
            <Skeleton type="text" width="280px" height="40px" className="skeleton-title" />
            <Skeleton type="text" width="320px" height="20px" className="skeleton-subtitle skeleton-subtitle-spacing" />
          </div>
          <div className="destinations-skeleton-headerActions">
            <Skeleton type="button" width="140px" height="44px" />
            <Skeleton type="button" width="120px" height="44px" />
          </div>
        </div>

        {/* Layout Skeleton */}
        <div className="destinations-skeleton-layout">
          {/* Feature Card Skeleton (Left) */}
          <div className="destinations-skeleton-featureCard">
            <Skeleton type="text" width="100%" height="100%" className="skeleton-feature-image" />
            <div className="destinations-skeleton-featureContent">
              <Skeleton type="text" width="120px" height="46px" className="skeleton-feature-title" />
              <Skeleton type="text" width="200px" height="20px" className="skeleton-feature-subtitle skeleton-feature-subtitle-1" />
              <Skeleton type="text" width="140px" height="20px" className="skeleton-feature-subtitle skeleton-feature-subtitle-2" />
              <Skeleton type="text" width="100px" height="32px" className="skeleton-feature-footer" />
            </div>
            {/* Dots skeleton */}
            <div className="destinations-skeleton-dots">
              <Skeleton type="circle" width="10px" height="10px" />
              <Skeleton type="text" width="26px" height="10px" className="skeleton-dot-active" />
            </div>
          </div>

          {/* Grid Skeleton (Right) */}
          <div className="destinations-skeleton-grid">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="destinations-skeleton-tile">
                <Skeleton type="text" width="100%" height="326px" className="skeleton-tile-image" />
                <div className="destinations-skeleton-tileContent">
                  <Skeleton type="text" width="80px" height="20px" className="skeleton-tile-title" />
                  <div className="destinations-skeleton-tileActions">
                    <Skeleton type="button" width="100%" height="36px" className="skeleton-tile-btn" />
                    <Skeleton type="button" width="100%" height="36px" className="skeleton-tile-btn" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default DestinationsSkeleton
