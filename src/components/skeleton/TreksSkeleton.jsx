import Skeleton from './Skeleton'
import './TreksSkeleton.css'

function TreksSkeleton({ ariaLabel = 'Loading treks' }) {
  return (
    <section className="treks-skeleton" aria-label={ariaLabel}>
      <div className="treks-skeleton-container">
        <div className="treks-skeleton-header">
          <div>
            <Skeleton type="title" width="360px" height="36px" />
            <div style={{ marginTop: '10px' }}>
              <Skeleton type="text" width="340px" height="18px" />
            </div>
          </div>
        </div>

        <div className="treks-skeleton-toolbar">
          <div className="treks-skeleton-filters">
            <Skeleton type="badge" width="72px" height="34px" />
            <Skeleton type="badge" width="88px" height="34px" />
            <Skeleton type="badge" width="96px" height="34px" />
            <Skeleton type="badge" width="92px" height="34px" />
          </div>
          <div className="treks-skeleton-cta">
            <Skeleton type="button" width="190px" height="40px" />
          </div>
        </div>

        <div className="treks-skeleton-grid">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="treks-skeleton-card">
              <div className="treks-skeleton-card-top">
                <Skeleton type="text" width="44px" height="44px" />
                <Skeleton type="badge" width="86px" height="22px" />
              </div>
              <Skeleton type="text" width="78%" height="18px" />
              <Skeleton type="text" width="68%" height="14px" />
              <Skeleton type="text" width="100%" height="14px" />
              <Skeleton type="text" width="92%" height="14px" />
              <div style={{ marginTop: '8px' }}>
                <Skeleton type="button" width="100%" height="36px" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TreksSkeleton

