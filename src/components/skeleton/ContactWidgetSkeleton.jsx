import Skeleton from './Skeleton'
import './ContactWidgetSkeleton.css'

function ContactWidgetSkeleton() {
  return (
    <div className="contact-widget-skeleton" aria-label="Loading contact widget">
      <Skeleton type="circle" width="50px" height="50px" />
    </div>
  )
}

export default ContactWidgetSkeleton

