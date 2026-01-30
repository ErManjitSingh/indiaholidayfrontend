import Skeleton from './Skeleton'
import './BannerSkeleton.css'

function BannerSkeleton() {
  return (
    <section className="banner-skeleton">
      <div className="banner-skeleton-background"></div>
      <div className="banner-skeleton-content">
        <div className="banner-skeleton-header">
          <Skeleton type="title" width="400px" height="48px" className="skeleton-title-main" />
          <Skeleton type="text" width="300px" height="24px" className="skeleton-subtitle" />
        </div>
        
        <div className="banner-skeleton-features">
          <Skeleton type="feature" width="160px" height="40px" />
          <Skeleton type="feature" width="140px" height="40px" />
          <Skeleton type="feature" width="170px" height="40px" />
        </div>

        <div className="banner-skeleton-search">
          <Skeleton type="input" width="70%" height="60px" className="skeleton-search-bar" />
        </div>
      </div>
    </section>
  )
}

export default BannerSkeleton
