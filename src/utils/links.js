/**
 * Helpers for reliable external links (WhatsApp, Phone, Google Maps)
 * inside mobile in-app browsers such as Instagram and Facebook WebViews.
 */

export function sanitizeWhatsappNumber(raw) {
  const digits = String(raw || '').replace(/[^\d]/g, '')
  if (!digits) return '918972365233'
  if (digits.length === 10) return `91${digits}`
  return digits
}

export function buildWhatsappUrl(rawNumber, message = '') {
  const cleanNumber = sanitizeWhatsappNumber(rawNumber)
  const base = `https://wa.me/${cleanNumber}`
  if (!message) return base
  return `${base}?text=${encodeURIComponent(message)}`
}

export function buildTelHref(rawPhone) {
  const digits = String(rawPhone || '').replace(/[^\d+]/g, '')
  if (!digits) return 'tel:+918972365233'
  if (digits.startsWith('+')) return `tel:${digits}`
  if (digits.length === 10) return `tel:+91${digits}`
  return `tel:+${digits}`
}

export function isInAppBrowser() {
  if (typeof navigator === 'undefined') return false
  const ua = navigator.userAgent || ''
  return /Instagram|FBAN|FBAV|FB_IAB|FBIOS|FB4A|Line|Snapchat|Twitter|WebView|wv\)/i.test(
    ua
  )
}

/**
 * Inside Instagram/Facebook WebViews, target="_blank" often opens a stuck sub-tab
 * instead of handing off Universal Links (wa.me, Google Maps) to the native app.
 */
export function externalLinkProps() {
  if (isInAppBrowser()) {
    return { rel: 'noopener noreferrer' }
  }
  return { target: '_blank', rel: 'noopener noreferrer' }
}

/**
 * Opens an external URL reliably in both regular browsers and Instagram/Facebook IABs.
 */
export function openExternalSafe(url) {
  if (isInAppBrowser()) {
    window.location.href = url
    return
  }
  const win = window.open(url, '_blank', 'noopener,noreferrer')
  if (!win) {
    window.location.href = url
  }
}

export async function copyTextSafe(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Fall back to textarea copy for restrictive WebViews
  }
  try {
    const el = document.createElement('textarea')
    el.value = text
    el.setAttribute('readonly', '')
    el.style.position = 'fixed'
    el.style.opacity = '0'
    document.body.appendChild(el)
    el.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(el)
    return ok
  } catch {
    return false
  }
}
