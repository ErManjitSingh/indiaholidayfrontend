import Skeleton from './Skeleton'
import './TrekDetailSkeleton.css'

function TrekDetailSkeleton({ ariaLabel = 'Loading trek details' }) {
  return (
    <main className="triund-page trekdetail-skeleton" aria-label={ariaLabel} aria-busy="true">
      {/* Hero */}
      <section className="triund-hero" aria-hidden="true">
        <div className="triund-hero__slides">
          <Skeleton
            type="text"
            width="100%"
            height="100%"
            className="skeleton-on-dark trekdetail-skeleton__heroMedia"
          />
        </div>
        <div className="triund-hero__overlay" />

        <div className="triund-hero__content">
          <div className="triund-hero__panel">
            <Skeleton type="badge" width="160px" height="28px" className="skeleton-on-dark" />
            <div style={{ marginTop: '12px' }}>
              <Skeleton type="title" width="320px" height="54px" className="skeleton-on-dark" />
            </div>
            <div style={{ marginTop: '14px' }}>
              <Skeleton type="text" width="520px" height="18px" className="skeleton-on-dark" />
              <div style={{ marginTop: '8px' }}>
                <Skeleton type="text" width="420px" height="18px" className="skeleton-on-dark" />
              </div>
            </div>

            <div className="trekdetail-skeleton__dots" aria-hidden="true">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} type="circle" width="10px" height="10px" className="skeleton-on-dark" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key facts */}
      <section className="triund-specs" aria-hidden="true">
        <div className="triund-container">
          <div className="triund-specsGrid">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="triund-spec">
                <Skeleton type="text" width="32px" height="32px" className="trekdetail-skeleton__specIcon" />
                <div className="trekdetail-skeleton__specText">
                  <Skeleton type="text" width="120px" height="12px" />
                  <div style={{ marginTop: '8px' }}>
                    <Skeleton type="text" width={i % 3 === 0 ? '160px' : '140px'} height="16px" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="triund-body" aria-hidden="true">
        <div className="triund-container triund-contentGrid">
          <article className="triund-article">
            <div className="triund-backRow">
              <Skeleton type="text" width="140px" height="16px" />
            </div>

            <div className="triund-tabsWrap">
              <nav className="triund-tabs">
                <Skeleton type="badge" width="90px" height="32px" />
                <Skeleton type="badge" width="100px" height="32px" />
                <Skeleton type="badge" width="70px" height="32px" />
                <Skeleton type="badge" width="70px" height="32px" />
                <Skeleton type="badge" width="90px" height="32px" />
              </nav>
            </div>

            <div className="trekdetail-skeleton__block">
              <Skeleton type="title" width="78%" height="34px" />
              <div className="trekdetail-skeleton__paras">
                <Skeleton type="text" width="100%" height="14px" />
                <Skeleton type="text" width="96%" height="14px" />
                <Skeleton type="text" width="88%" height="14px" />
              </div>
              <div className="triund-highlight trekdetail-skeleton__highlight">
                <Skeleton type="text" width="32px" height="32px" className="trekdetail-skeleton__highlightIcon" />
                <div className="trekdetail-skeleton__highlightText">
                  <Skeleton type="text" width="380px" height="14px" />
                </div>
              </div>
            </div>

            <Skeleton type="text" width="100%" height="320px" className="trekdetail-skeleton__image" />

            {/* Itinerary */}
            <section className="triund-section triund-section--flat">
              <Skeleton type="title" width="180px" height="26px" />
              <div style={{ marginTop: '12px' }}>
                <div className="triund-itinTop">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="triund-itinStat">
                      <Skeleton type="text" width="110px" height="12px" />
                      <div style={{ marginTop: '8px' }}>
                        <Skeleton type="text" width="150px" height="16px" />
                      </div>
                    </div>
                  ))}
                </div>

                <ol className="triund-timeline">
                  {Array.from({ length: 2 }).map((_, i) => (
                    <li key={i} className="triund-timelineItem">
                      <div className="triund-timelineDot" aria-hidden="true" />
                      <div className="triund-timelineCard">
                        <div className="trekdetail-skeleton__timelineHead">
                          <Skeleton type="badge" width="70px" height="26px" />
                          <Skeleton type="text" width="70%" height="18px" />
                          <div className="trekdetail-skeleton__chips">
                            <Skeleton type="badge" width="86px" height="26px" />
                            <Skeleton type="badge" width="78px" height="26px" />
                            <Skeleton type="badge" width="98px" height="26px" />
                          </div>
                        </div>

                        <div className="trekdetail-skeleton__list">
                          <Skeleton type="text" width="94%" height="14px" />
                          <Skeleton type="text" width="100%" height="14px" />
                          <Skeleton type="text" width="86%" height="14px" />
                          <Skeleton type="text" width="92%" height="14px" />
                          <Skeleton type="text" width="72%" height="14px" />
                        </div>

                        <div className="trekdetail-skeleton__tip">
                          <Skeleton type="text" width="86%" height="14px" />
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* Inclusions */}
            <section className="triund-section triund-section--flat">
              <Skeleton type="title" width="260px" height="26px" />
              <div className="triund-twoCol" style={{ marginTop: '12px' }}>
                {Array.from({ length: 2 }).map((_, i) => (
                  <div key={i} className="triund-box">
                    <Skeleton type="text" width="140px" height="14px" />
                    <div className="trekdetail-skeleton__list" style={{ marginTop: '12px' }}>
                      <Skeleton type="text" width="92%" height="14px" />
                      <Skeleton type="text" width="100%" height="14px" />
                      <Skeleton type="text" width="84%" height="14px" />
                      <Skeleton type="text" width="90%" height="14px" />
                      <Skeleton type="text" width="76%" height="14px" />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* About */}
            <section className="triund-section triund-section--flat">
              <Skeleton type="title" width="220px" height="26px" />
              <div className="trekdetail-skeleton__paras" style={{ marginTop: '12px' }}>
                <Skeleton type="text" width="100%" height="14px" />
                <Skeleton type="text" width="98%" height="14px" />
                <Skeleton type="text" width="92%" height="14px" />
                <Skeleton type="text" width="96%" height="14px" />
              </div>
              <div style={{ marginTop: '12px' }}>
                <Skeleton type="text" width="110px" height="16px" />
              </div>
            </section>

            {/* FAQ */}
            <section className="triund-section triund-section--flat">
              <Skeleton type="title" width="90px" height="26px" />
              <div className="triund-faq" style={{ marginTop: '12px' }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="triund-faqItem trekdetail-skeleton__faqItem">
                    <div className="trekdetail-skeleton__faqRow">
                      <Skeleton type="text" width="78%" height="16px" />
                      <Skeleton type="circle" width="26px" height="26px" />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Photos */}
            <section className="triund-section triund-section--flat">
              <Skeleton type="title" width="120px" height="26px" />
              <div className="triund-photos" style={{ marginTop: '12px' }}>
                {Array.from({ length: 3 }).map((_, i) => (
                  <Skeleton key={i} type="text" width="100%" height="180px" className="trekdetail-skeleton__photo" />
                ))}
              </div>
            </section>
          </article>

          <aside className="triund-fee">
            <div className="triund-feeCard trekdetail-skeleton__feeCard" aria-label="Loading trek fee">
              <div className="triund-feeCard__head">
                <Skeleton type="text" width="120px" height="18px" />
                <Skeleton type="circle" width="42px" height="42px" />
              </div>
              <div className="trekdetail-skeleton__feePrice">
                <Skeleton type="text" width="26px" height="20px" />
                <Skeleton type="title" width="120px" height="44px" />
              </div>
              <div style={{ marginTop: '8px' }}>
                <Skeleton type="text" width="170px" height="14px" />
              </div>
              <div style={{ marginTop: '14px' }}>
                <Skeleton type="button" width="100%" height="44px" />
              </div>
              <div className="trekdetail-skeleton__feeLinks">
                <Skeleton type="text" width="120px" height="14px" />
                <Skeleton type="text" width="70px" height="14px" />
                <Skeleton type="text" width="90px" height="14px" />
                <Skeleton type="text" width="80px" height="14px" />
              </div>
              <div style={{ marginTop: '14px' }}>
                <Skeleton type="text" width="220px" height="14px" />
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Bottom booking bar (mobile) */}
      <div className="triund-bookbar trekdetail-skeleton__bookbar" aria-hidden="true">
        <div className="triund-bookbar__inner">
          <div className="triund-bookbar__price">
            <Skeleton type="text" width="44px" height="12px" />
            <Skeleton type="text" width="120px" height="22px" />
            <Skeleton type="text" width="150px" height="12px" />
          </div>
          <Skeleton type="button" width="120px" height="46px" />
        </div>
      </div>
    </main>
  )
}

export default TrekDetailSkeleton

