'use client'

import { useEffect } from 'react'
import { applyFallbackImage, fallbackCoverImage } from '@/lib/site'

/**
 * Global safety net: swaps any <img> that fails to load onto the fallback cover
 * image. Covers next/image (whose srcset would otherwise keep overriding a new
 * src) and plain <img> elements rendered by any component.
 *
 * Images that failed before hydration never fired an error we could hear, so
 * the effect also scans for already-broken images and watches for new ones.
 */
export default function ImageFallback() {
  useEffect(() => {
    if (!fallbackCoverImage()) return

    const handleError = (event) => {
      const img = event.target
      if (img?.tagName === 'IMG') applyFallbackImage(img)
    }

    const scan = (root) => {
      const images = root?.querySelectorAll ? root.querySelectorAll('img') : []
      images.forEach((img) => {
        if (img.complete && img.naturalWidth === 0) applyFallbackImage(img)
      })
    }

    // Capture mode catches error events that don't bubble (e.g. on next/image).
    window.addEventListener('error', handleError, true)
    scan(document)

    // React may insert images after this effect runs; a broken one can error
    // before its own handler exists, so check each newly added image too.
    const observer = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return
          if (node.tagName === 'IMG') {
            if (node.complete && node.naturalWidth === 0) applyFallbackImage(node)
          } else {
            scan(node)
          }
        })
      })
    })
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('error', handleError, true)
      observer.disconnect()
    }
  }, [])

  return null
}
