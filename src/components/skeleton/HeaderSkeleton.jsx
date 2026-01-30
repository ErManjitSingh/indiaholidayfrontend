import Skeleton from './Skeleton'
import './HeaderSkeleton.css'

function HeaderSkeleton() {
  return (
    <header className="header-skeleton">
      <div className="header-skeleton-container">
        <Skeleton type="logo" width="120px" height="40px" />
        <div className="header-skeleton-nav">
          <Skeleton type="text" width="100px" height="20px" />
          <Skeleton type="text" width="80px" height="20px" />
          <Skeleton type="text" width="90px" height="20px" />
        </div>
        <div className="header-skeleton-actions">
          <Skeleton type="button" width="120px" height="36px" />
          <Skeleton type="button" width="140px" height="36px" />
        </div>
      </div>
    </header>
  )
}

export default HeaderSkeleton
