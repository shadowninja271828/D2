/**
 * Stateless, tamper-checked hidden table code encoder & decoder for Zarvera Restaurant.
 * Uses a deterministic salt + weighted checksum + Base64 URL-safe encoding
 * so table QR codes work with zero database or backend storage.
 */

const CODE_PREFIX = 'ZRV-'
const PAYLOAD_PREFIX = 'ZRV_'
const CHECKSUM_SALT = 'ZARVERA_TARKESHWAR_26'

function computeChecksum(tableValue, salt = CHECKSUM_SALT) {
  const salted = `${salt}:${tableValue}`
  let sum = 17
  for (let i = 0; i < salted.length; i += 1) {
    sum = (sum * 31 + salted.charCodeAt(i) * (i + 7)) % 97
  }
  return String(sum).padStart(2, '0')
}

function toBase64Url(str) {
  return window
    .btoa(str)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '')
}

function fromBase64Url(b64url) {
  const normalized = b64url.replace(/-/g, '+').replace(/_/g, '/')
  const padLen = (4 - (normalized.length % 4)) % 4
  return window.atob(normalized + '='.repeat(padLen))
}

/**
 * Encodes a table number (e.g. 4 or "4") into an opaque, verified token
 * prefixed with "ZRV-".
 */
export function encodeTableCode(tableNumber) {
  const clean = String(tableNumber ?? '')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 8)
  if (!clean) return ''

  const checksum = computeChecksum(clean)
  const payload = `${PAYLOAD_PREFIX}${clean}:${checksum}`
  return `${CODE_PREFIX}${toBase64Url(payload)}`
}

/**
 * Decodes either a full URL (e.g. "https://example.vercel.app/?tc=ZRV-...")
 * or a raw code string ("ZRV-..."). Returns the verified table string (e.g. "4")
 * or null if invalid or tampered with.
 */
export function decodeTableCode(input) {
  if (!input || typeof input !== 'string') return null
  let token = input.trim()
  if (!token) return null

  // If scanned text is a URL, extract the `tc` query parameter
  if (/^https?:\/\//i.test(token) || token.includes('tc=')) {
    try {
      const parsed = new URL(
        /^https?:\/\//i.test(token)
          ? token
          : `https://example.com/?${token.replace(/^\?/, '')}`
      )
      const fromParam = parsed.searchParams.get('tc')
      if (!fromParam) return null
      token = fromParam.trim()
    } catch {
      return null
    }
  }

  if (!token.startsWith(CODE_PREFIX)) return null

  const encodedPart = token.slice(CODE_PREFIX.length)
  if (!encodedPart || !/^[A-Za-z0-9_-]+$/.test(encodedPart)) return null

  try {
    const decoded = fromBase64Url(encodedPart)
    const match = decoded.match(/^ZRV_([A-Z0-9]{1,8}):(\d{2})$/)
    if (!match) return null

    const [, tableValue, providedChecksum] = match
    const expectedChecksum = computeChecksum(tableValue)
    if (providedChecksum !== expectedChecksum) return null

    return tableValue
  } catch {
    return null
  }
}

/**
 * Builds the full QR URL for a table number.
 */
export function buildTableQrUrl(tableNumber) {
  const code = encodeTableCode(tableNumber)
  if (!code || typeof window === 'undefined') return ''
  const pathPrefix = window.location.hostname.endsWith('github.io') ? '/D2/' : '/'
  return `${window.location.origin}${pathPrefix}?tc=${code}`
}
