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
import { useCafe } from '../context/useCafe'
import {
  buildTelHref,
  buildWhatsappUrl,
  copyTextSafe,
  externalLinkProps,
  isInAppBrowser,
} from '../utils/links'
import { FacebookIcon, InstagramIcon } from './SocialIcons'

export function VisitSection() {
  const { config } = useCafe()
  const [inAppDetected] = useState(() => isInAppBrowser())
  const [mapLoaded, setMapLoaded] = useState(false)
  const [mapFailed, setMapFailed] = useState(() => isInAppBrowser())
  const [copiedField, setCopiedField] = useState(null)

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
      className="bg-[#FBF8F3] py-12 transition-colors duration-200 dark:bg-[#12100E] md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-7 max-w-2xl md:mb-8">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E2D7C5] bg-[#F3ECE1] px-3 py-1 text-xs font-bold tracking-wide text-[#8E1E1E] uppercase dark:border-[#D4AF37]/25 dark:bg-[#1D1815] dark:text-[#D4AF37]">
            <MapPin className="h-3.5 w-3.5" />
            <span>Visit &amp; Connect</span>
          </div>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#1F1A17] dark:text-[#F5EFE6] sm:text-4xl">
            Dine at {config.business.name}
          </h2>
          <p className="mt-1.5 text-sm text-[#5E544E] dark:text-[#B8AFA6] sm:text-base">
            Located on the 1st Floor at New Bus Stand, Saradapally in Tarkeshwar—open
            daily till 11 PM for dine-in, delivery, and special events.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Contact, Address & Social Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="flex flex-col justify-between rounded-2xl border border-[#E5DBC9] bg-[#F3ECE1] p-5 dark:border-[#D4AF37]/20 dark:bg-[#1D1815] sm:p-7 lg:col-span-5"
          >
            <div className="space-y-4 sm:space-y-5">
              {/* Address */}
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E5DBC9] bg-[#FBF8F3] text-[#8E1E1E] shadow-xs dark:border-[#D4AF37]/25 dark:bg-[#12100E] dark:text-[#D4AF37]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold tracking-wide text-[#5E544E] uppercase dark:text-[#B8AFA6]">
                    Address
                  </p>
                  <p className="mt-0.5 font-display text-lg font-bold text-[#1F1A17] dark:text-[#F5EFE6]">
                    {config.business.address}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopy('address', config.business.fullAddress)}
                    className="-ml-2 inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-[#8E1E1E] hover:underline dark:text-[#D4AF37]"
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
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E5DBC9] bg-[#FBF8F3] text-[#D4AF37] shadow-xs dark:border-[#D4AF37]/25 dark:bg-[#12100E]">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-wide text-[#5E544E] uppercase dark:text-[#B8AFA6]">
                    Opening Hours
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#1F1A17] dark:text-[#F5EFE6]">
                    {config.business.hours}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E5DBC9] bg-[#FBF8F3] text-[#1F1A17] shadow-xs dark:border-[#D4AF37]/25 dark:bg-[#12100E] dark:text-[#D4AF37]">
                  <Phone className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold tracking-wide text-[#5E544E] uppercase dark:text-[#B8AFA6]">
                    Reservations &amp; Delivery Desk
                  </p>
                  <p className="mt-0.5 font-sans text-lg font-bold tabular-nums text-[#1F1A17] dark:text-[#F5EFE6]">
                    {config.business.phoneDisplay}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', config.business.phoneDisplay)}
                    className="-ml-2 inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-[#5E544E] hover:text-[#8E1E1E] dark:text-[#B8AFA6] dark:hover:text-[#D4AF37]"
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

            {/* Action & Social Buttons */}
            <div className="mt-6 space-y-2.5 border-t border-[#E2D7C5] pt-5 dark:border-[#D4AF37]/15">
              <a
                href={telHref}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#12100E] px-5 py-3 text-sm font-semibold text-[#F5EFE6] shadow-xs transition-all hover:border-[#D4AF37]"
              >
                <Phone className="h-4 w-4 text-[#D4AF37]" />
                <span>Call {config.business.phoneDisplay}</span>
              </a>

              <a
                href={whatsappHref}
                {...externalLinkProps()}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#8E1E1E] px-5 py-3 text-sm font-semibold text-[#F5EFE6] shadow-xs transition-all hover:bg-[#A62626]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Order on WhatsApp</span>
              </a>

              {/* Social Links: Instagram & Facebook */}
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <a
                  href={config.business.instagramUrl}
                  {...externalLinkProps()}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] px-3 py-2 text-xs font-bold text-[#1F1A17] transition-colors hover:border-[#D4AF37] dark:border-[#D4AF37]/25 dark:bg-[#12100E] dark:text-[#F5EFE6] dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]"
                >
                  <InstagramIcon className="h-4 w-4 text-[#D4AF37]" />
                  <span>Instagram</span>
                </a>
                <a
                  href={config.business.facebookUrl}
                  {...externalLinkProps()}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] px-3 py-2 text-xs font-bold text-[#1F1A17] transition-colors hover:border-[#D4AF37] dark:border-[#D4AF37]/25 dark:bg-[#12100E] dark:text-[#F5EFE6] dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]"
                >
                  <FacebookIcon className="h-4 w-4 text-[#D4AF37]" />
                  <span>Facebook</span>
                </a>
              </div>

              {inAppDetected && (
                <p className="flex items-center justify-center gap-1.5 pt-1 text-center text-[11px] font-medium text-[#5E544E] dark:text-[#B8AFA6]">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#48BB78]" />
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
            className="flex flex-col overflow-hidden rounded-2xl border border-[#E5DBC9] bg-[#F3ECE1] dark:border-[#D4AF37]/20 dark:bg-[#1D1815] lg:col-span-7"
          >
            <div className="relative min-h-[290px] flex-1 bg-[#EAE0D0] dark:bg-[#12100E] sm:min-h-[340px]">
              {!mapFailed ? (
                <>
                  {!mapLoaded && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-[#1D1815] text-[#D4AF37] shadow-xs">
                        <MapPin className="h-6 w-6 animate-pulse" />
                      </div>
                      <p className="font-display text-lg font-bold text-[#1F1A17] dark:text-[#F5EFE6]">
                        Loading map preview…
                      </p>
                      <p className="max-w-xs text-xs text-[#5E544E] dark:text-[#B8AFA6]">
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
                <div className="flex h-full min-h-[290px] flex-col items-center justify-center bg-[#F3ECE1] p-8 text-center dark:bg-[#1D1815] sm:min-h-[340px]">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF37]/35 bg-[#D4AF37]/15 text-[#D4AF37]">
                    <Navigation className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-[#1F1A17] dark:text-[#F5EFE6]">
                    Find {config.business.name}
                  </h3>
                  <p className="mt-1.5 max-w-sm text-sm text-[#5E544E] dark:text-[#B8AFA6]">
                    {config.business.address}. Tap below to open turn-by-turn directions
                    directly in Google Maps.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setMapFailed(false)
                      setMapLoaded(false)
                    }}
                    className="mt-3 inline-flex min-h-[44px] items-center px-3 text-xs font-semibold text-[#5E544E] underline underline-offset-4 hover:text-[#8E1E1E] dark:text-[#B8AFA6] dark:hover:text-[#D4AF37]"
                  >
                    Retry embedded map
                  </button>
                </div>
              )}
            </div>

            {/* Prominent Always-Visible Google Maps Fallback Bar */}
            <div className="flex flex-col items-start justify-between gap-3 border-t border-[#E2D7C5] bg-[#FBF8F3] p-4 dark:border-[#D4AF37]/20 dark:bg-[#171310] sm:flex-row sm:items-center sm:px-5">
              <div className="min-w-0">
                <p className="font-display text-base font-bold text-[#1F1A17] dark:text-[#F5EFE6]">
                  {config.business.landmark}
                </p>
                <p className="text-xs text-[#5E544E] dark:text-[#B8AFA6] sm:truncate">
                  Direct navigation works reliably in Instagram &amp; mobile browsers
                </p>
              </div>
              <a
                href={config.business.mapsExternalUrl}
                {...externalLinkProps()}
                className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-4 py-3 text-sm font-bold text-[#12100E] shadow-xs transition-colors hover:bg-[#c5a028] sm:w-auto sm:py-2.5"
              >
                <Navigation className="h-4 w-4 text-[#12100E]" />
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
