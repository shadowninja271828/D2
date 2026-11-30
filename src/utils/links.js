/**
 * Helpers for reliable external links (WhatsApp, Phone, Google Maps)
 * inside mobile in-app browsers such as Instagram and Facebook WebViews.
 */

const FALLBACK_WHATSAPP = '919339954211'

export function sanitizeWhatsappNumber(raw) {
  const digits = String(raw || '').replace(/[^\d]/g, '')
  if (!digits) return FALLBACK_WHATSAPP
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
  if (!digits) return `tel:+${FALLBACK_WHATSAPP}`
  if (digits.startsWith('+')) return `tel:${digits}`
  if (digits.length === 11 && digits.startsWith('0')) {
    return `tel:+91${digits.slice(1)}`
  }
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

export function externalLinkProps() {
  if (isInAppBrowser()) {
    return { rel: 'noopener noreferrer' }
  }
  return { target: '_blank', rel: 'noopener noreferrer' }
}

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
