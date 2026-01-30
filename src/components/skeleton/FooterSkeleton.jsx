import Skeleton from './Skeleton'
import './FooterSkeleton.css'

function FooterSkeleton() {
  return (
    <footer className="footer-skeleton" aria-label="Loading footer">
      <div className="footer-skeleton-container">
        <div className="footer-skeleton-top">
          <div>
            <Skeleton type="text" width="220px" height="18px" className="skeleton-on-dark" />
            <div className="footer-skeleton-gap" />
            <Skeleton type="text" width="320px" height="14px" className="skeleton-on-dark" />
            <Skeleton type="text" width="260px" height="14px" className="skeleton-on-dark" />
          </div>

          <div className="footer-skeleton-links">
            <Skeleton type="text" width="140px" height="14px" className="skeleton-on-dark" />
            <Skeleton type="text" width="120px" height="14px" className="skeleton-on-dark" />
            <Skeleton type="text" width="160px" height="14px" className="skeleton-on-dark" />
            <Skeleton type="text" width="90px" height="14px" className="skeleton-on-dark" />
          </div>

          <div className="footer-skeleton-action">
            <Skeleton type="button" width="140px" height="40px" className="skeleton-on-dark" />
          </div>
        </div>

        <div className="footer-skeleton-bottom">
          <Skeleton type="text" width="260px" height="14px" className="skeleton-on-dark" />
        </div>
      </div>
    </footer>
  )
}

export default FooterSkeleton

