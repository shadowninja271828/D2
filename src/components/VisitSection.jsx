import { motion } from 'framer-motion'
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useRestaurant } from '../context/useRestaurant'
import {
  buildTelHref,
  buildWhatsappUrl,
  copyTextSafe,
  isInAppBrowser,
} from '../utils/links'

export function VisitSection() {
  const { config } = useRestaurant()
  const [mapLoaded, setMapLoaded] = useState(false)
  const [mapFailed, setMapFailed] = useState(false)
  const [copiedField, setCopiedField] = useState(null)
  const [inAppDetected] = useState(() => isInAppBrowser())

  useEffect(() => {
    if (mapLoaded || mapFailed) return
    const timer = window.setTimeout(() => {
      setMapFailed(true)
    }, 6500)
    return () => window.clearTimeout(timer)
  }, [mapLoaded, mapFailed])

  const whatsappHref = buildWhatsappUrl(
    config.business.whatsappNumber,
    config.business.whatsappDefaultMessage
  )
  const telHref = buildTelHref(config.business.phoneDisplay)

  const handleCopy = async (field, value) => {
    const ok = await copyTextSafe(value)
    if (ok) {
      setCopiedField(field)
      window.setTimeout(() => setCopiedField(null), 2000)
    }
  }

  return (
    <section
      id="visit"
      className="bg-[#FDFBF7] py-12 transition-colors duration-200 dark:bg-[#181512] md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-7 max-w-2xl md:mb-8">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F1EA] px-3 py-1 text-xs font-bold tracking-wide text-[#D64045] uppercase dark:bg-[#231F1B] dark:text-[#EA5E63]">
            <MapPin className="h-3.5 w-3.5" />
            <span>Visit Us</span>
          </div>
          <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#2D3748] dark:text-[#F4EFE6] sm:text-3xl md:text-4xl">
            Drop By Slice N Sip
          </h2>
          <p className="mt-1.5 text-sm text-[#2D3748]/75 dark:text-[#F4EFE6]/70 sm:text-base">
            Right at Padmapukur, Bhimpur Road in Tarakeswar—easy to find for dine-in,
            takeaway, or quick WhatsApp pickup.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Contact & Address Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="flex flex-col justify-between rounded-2xl border border-[#EAE3D5] bg-[#F4F1EA] p-5 dark:border-[#36302A] dark:bg-[#231F1B] sm:p-7 lg:col-span-5"
          >
            <div className="space-y-4 sm:space-y-5">
              {/* Address */}
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FDFBF7] text-[#D64045] shadow-xs dark:bg-[#181512] dark:text-[#EA5E63]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold tracking-wide text-[#2D3748]/60 uppercase dark:text-[#F4EFE6]/55">
                    Address
                  </p>
                  <p className="mt-0.5 font-display text-base font-bold text-[#2D3748] dark:text-[#F4EFE6] sm:text-lg">
                    {config.business.address}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopy('address', config.business.fullAddress)}
                    className="-ml-2 inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-[#D64045] hover:underline dark:text-[#E9B44C]"
                  >
                    {copiedField === 'address' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2F855A] dark:text-[#48BB78]" />
                        <span className="text-[#2F855A] dark:text-[#48BB78]">
                          Address copied!
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FDFBF7] text-[#E9B44C] shadow-xs dark:bg-[#181512]">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-wide text-[#2D3748]/60 uppercase dark:text-[#F4EFE6]/55">
                    Opening Hours
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#2D3748] dark:text-[#F4EFE6]">
                    {config.business.hours}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FDFBF7] text-[#2D3748] shadow-xs dark:bg-[#181512] dark:text-[#F4EFE6]">
                  <Phone className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold tracking-wide text-[#2D3748]/60 uppercase dark:text-[#F4EFE6]/55">
                    Call / Order Desk
                  </p>
                  <p className="mt-0.5 font-sans text-lg font-bold tabular-nums text-[#2D3748] dark:text-[#F4EFE6]">
                    {config.business.phoneDisplay}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', config.business.phoneDisplay)}
                    className="-ml-2 inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-[#2D3748]/70 hover:text-[#D64045] dark:text-[#F4EFE6]/65 dark:hover:text-[#E9B44C]"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2F855A] dark:text-[#48BB78]" />
                        <span className="text-[#2F855A] dark:text-[#48BB78]">
                          Number copied!
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy phone number</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 space-y-2.5 border-t border-[#E4DDD0] pt-5 dark:border-[#36302A]">
              <a
                href={telHref}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#2D3748] px-5 py-3 text-sm font-semibold text-[#FDFBF7] shadow-xs transition-all hover:bg-[#1e2633] dark:bg-[#F4EFE6] dark:text-[#181512] dark:hover:bg-[#e7dfd2]"
              >
                <Phone className="h-4 w-4 text-[#E9B44C] dark:text-[#D64045]" />
                <span>Call {config.business.phoneDisplay}</span>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#D64045] px-5 py-3 text-sm font-semibold text-[#FDFBF7] shadow-xs transition-all hover:bg-[#c1353a]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Order on WhatsApp</span>
              </a>

              {inAppDetected && (
                <p className="flex items-center justify-center gap-1.5 pt-1 text-center text-[11px] font-medium text-[#2D3748]/65 dark:text-[#F4EFE6]/65">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#2F855A] dark:text-[#48BB78]" />
                  <span>
                    Opened inside an in-app browser? Use Copy or Open in Google Maps below.
                  </span>
                </p>
              )}
            </div>
          </motion.div>

          {/* Error-Safe Google Maps Container + Prominent Fallback Button */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.08, ease: 'easeOut' }}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#EAE3D5] bg-[#F4F1EA] dark:border-[#36302A] dark:bg-[#231F1B] lg:col-span-7"
          >
            <div className="relative min-h-[290px] flex-1 bg-[#EDE7DB] dark:bg-[#1E1A16] sm:min-h-[340px]">
              {!mapFailed ? (
                <>
                  {!mapLoaded && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FDFBF7] text-[#D64045] shadow-xs dark:bg-[#2A2520]">
                        <MapPin className="h-6 w-6 animate-pulse" />
                      </div>
                      <p className="font-display text-base font-bold text-[#2D3748] dark:text-[#F4EFE6]">
                        Loading map preview…
                      </p>
                      <p className="max-w-xs text-xs text-[#2D3748]/65 dark:text-[#F4EFE6]/60">
                        {config.business.address}
                      </p>
                    </div>
                  )}

                  <iframe
                    title={`Map showing ${config.business.name} at ${config.business.address}`}
                    src={config.business.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    onLoad={() => setMapLoaded(true)}
                    onError={() => setMapFailed(true)}
                    className={`h-full min-h-[290px] w-full border-0 transition-opacity duration-300 sm:min-h-[340px] ${
                      mapLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </>
              ) : (
                <div className="flex h-full min-h-[290px] flex-col items-center justify-center bg-[#F4F1EA] p-8 text-center dark:bg-[#231F1B] sm:min-h-[340px]">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9B44C]/30 text-[#D64045] dark:bg-[#E9B44C]/20 dark:text-[#E9B44C]">
                    <Navigation className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#2D3748] dark:text-[#F4EFE6]">
                    Find Slice N Sip in Tarakeswar
                  </h3>
                  <p className="mt-1.5 max-w-sm text-sm text-[#2D3748]/75 dark:text-[#F4EFE6]/70">
                    {config.business.address}. Interactive map preview is paused in this
                    browser—tap below to open turn-by-turn directions directly in Google
                    Maps.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setMapFailed(false)
                      setMapLoaded(false)
                    }}
                    className="mt-3 inline-flex min-h-[44px] items-center px-3 text-xs font-semibold text-[#2D3748]/65 underline underline-offset-4 hover:text-[#D64045] dark:text-[#F4EFE6]/65 dark:hover:text-[#E9B44C]"
                  >
                    Retry embedded map
                  </button>
                </div>
              )}
            </div>

            {/* Prominent Always-Visible Google Maps Fallback Bar */}
            <div className="flex flex-col items-start justify-between gap-3 border-t border-[#E4DDD0] bg-[#FDFBF7] p-4 dark:border-[#36302A] dark:bg-[#1E1A16] sm:flex-row sm:items-center sm:px-5">
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-[#2D3748] dark:text-[#F4EFE6]">
                  {config.business.landmark}
                </p>
                <p className="text-xs text-[#2D3748]/65 dark:text-[#F4EFE6]/60 sm:truncate">
                  Direct navigation works reliably in Instagram &amp; mobile browsers
                </p>
              </div>
              <a
                href={config.business.mapsExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#E9B44C] px-4 py-3 text-sm font-bold text-[#2D3748] shadow-xs transition-colors hover:bg-[#dfa73a] sm:w-auto sm:py-2.5"
              >
                <Navigation className="h-4 w-4 text-[#D64045]" />
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-75" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
