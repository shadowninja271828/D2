/**
 * Helpers for reliable external links (WhatsApp, Phone, Google Maps)
 * inside mobile in-app browsers such as Instagram WebViews.
 */

export function sanitizeWhatsappNumber(raw) {
  const digits = String(raw || '').replace(/[^\d]/g, '')
  if (!digits) return '918972365233'
  // If user entered a 10-digit Indian mobile number, automatically prepend 91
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
  return /Instagram|FBAN|FBAV|FB_IAB|Line|Snapchat|Twitter|WebView/i.test(ua)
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
