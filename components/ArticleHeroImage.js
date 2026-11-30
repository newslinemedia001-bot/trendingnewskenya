'use client'

import Image from 'next/image'
import { applyFallbackImage, remoteImageUrl } from '@/lib/site'
import styles from '@/app/article.module.css'

/**
 * The article hero picture. Lives in a Client Component so the onError
 * fallback actually reaches the browser: a Server Component cannot ship event
 * handlers. Publisher (wire) images bypass the Next image proxy; our own
 * covers go through next/image.
 */
export default function ArticleHeroImage({ src, alt, remote = false, sizes }) {
  if (remote) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={remoteImageUrl(src)}
        alt={alt}
        className={styles.heroImg}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        referrerPolicy="no-referrer"
        onError={(event) => applyFallbackImage(event.currentTarget)}
      />
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className={styles.heroImg}
      priority
      onError={(event) => applyFallbackImage(event.currentTarget)}
    />
  )
}
