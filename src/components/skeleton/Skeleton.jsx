import './Skeleton.css'

function Skeleton({ type = 'text', width, height, className = '' }) {
  const skeletonClass = `skeleton skeleton-${type} ${className}`.trim()
  
  return (
    <div 
      className={skeletonClass}
      style={{ width, height }}
    ></div>
  )
}

export default Skeleton
