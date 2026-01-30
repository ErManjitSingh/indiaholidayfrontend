import './MaintenanceMarquee.css'

function MaintenanceMarquee() {
  const marqueeItem = (
    <>
      <span className="maintenance-marquee__icon">⚠️</span>
      <span className="maintenance-marquee__text">
        Website is currently under maintenance, please wait till Feb 15
      </span>
    </>
  )

  return (
    <div className="maintenance-marquee">
      <div className="maintenance-marquee__content">
        {marqueeItem}
        {marqueeItem}
        {marqueeItem}
        {marqueeItem}
        {marqueeItem}
        {marqueeItem}
      </div>
    </div>
  )
}

export default MaintenanceMarquee
