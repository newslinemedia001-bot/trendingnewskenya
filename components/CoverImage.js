'use client'

import { applyFallbackImage } from '@/lib/site'

/**
 * Renders an <img> whose src is resolved server-side via coverImageUrl().
 * If the image fails to load at runtime (locked Supabase bucket), swaps to
 * the fallback cover image. Safe to use inside Server Components.
 */
export default function CoverImage({ src, alt, className, loading = 'lazy', width, height }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={(event) => applyFallbackImage(event.currentTarget)}
      {...(width ? { width } : {})}
      {...(height ? { height } : {})}
    />
  )
}
