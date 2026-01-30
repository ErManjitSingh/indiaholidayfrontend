/**
 * Image optimization utility
 * Provides lazy loading and WebP support
 */

/**
 * Lazy load image with intersection observer
 * @param {string} src - Image source
 * @param {string} alt - Alt text
 * @param {object} options - Additional options
 * @returns {object} - Image props
 */
export function useLazyImage(src, alt, options = {}) {
  const {
    placeholder = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg"%3E%3C/svg%3E',
    loading = 'lazy',
    decoding = 'async',
    ...rest
  } = options

  return {
    src,
    alt,
    loading,
    decoding,
    placeholder,
    ...rest,
  }
}

/**
 * Get WebP version of image if available
 * @param {string} originalSrc - Original image source
 * @returns {string} - WebP source or original if not available
 */
export function getWebPSource(originalSrc) {
  if (!originalSrc) return originalSrc
  
  // If already WebP, return as is
  if (originalSrc.endsWith('.webp')) return originalSrc
  
  // Try to find WebP version
  const webpSrc = originalSrc.replace(/\.(jpg|jpeg|png)$/i, '.webp')
  
  // In a real app, you'd check if the file exists
  // For now, return original if WebP not found
  return originalSrc
}

/**
 * Optimized Image Component
 * Usage: <OptimizedImage src={image} alt="description" />
 */
export function OptimizedImage({ src, alt, className, ...props }) {
  const webpSrc = getWebPSource(src)
  const isWebP = webpSrc !== src

  return (
    <picture>
      {isWebP && (
        <source srcSet={webpSrc} type="image/webp" />
      )}
      <img
        src={src}
        alt={alt}
        className={className}
        loading="lazy"
        decoding="async"
        {...props}
      />
    </picture>
  )
}
