import './HoneymoonBanner.css'
import honeymoonImage from '../../img/honeymoon-tour-package.jpg'

function HoneymoonBanner() {
  return (
    <section className="honeymoon-banner">
      <img 
        src={honeymoonImage} 
        alt="Honeymoon Tour Package" 
        className="honeymoon-image"
      />
    </section>
  )
}

export default HoneymoonBanner
