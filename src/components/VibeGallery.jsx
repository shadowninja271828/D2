import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, MessageCircle, Sparkles } from 'lucide-react'
import { useRef, useState } from 'react'
import { useRestaurant } from '../context/useRestaurant'
import { buildWhatsappUrl } from '../utils/links'

function VibeCardImage({ src, alt, fallbackSrc }) {
  const [imgSrc, setImgSrc] = useState(src)

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => {
        if (imgSrc !== fallbackSrc) setImgSrc(fallbackSrc)
      }}
      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
    />
  )
}

export function VibeGallery() {
  const { config } = useRestaurant()
  const scrollerRef = useRef(null)

  const scrollStrip = (direction) => {
    const el = scrollerRef.current
    if (!el) return
    const distance = Math.min(el.clientWidth * 0.8, 360)
    el.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    })
  }

  const eventBookingUrl = buildWhatsappUrl(
    config.business.whatsappNumber,
    `Hi ${config.business.name}! I'd like to enquire about booking a table/corner for a special event.`
  )

  return (
    <section
      id="vibe"
      className="border-y border-[#EAE3D5] bg-[#F4F1EA] py-12 transition-colors duration-200 dark:border-[#36302A] dark:bg-[#201C18] md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FDFBF7] px-3 py-1 text-xs font-bold tracking-wide text-[#D64045] uppercase dark:bg-[#2A2520] dark:text-[#EA5E63]">
              <Sparkles className="h-3.5 w-3.5 text-[#E9B44C]" />
              <span>The Vibe &amp; Events</span>
            </div>
            <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#2D3748] dark:text-[#F4EFE6] sm:text-3xl md:text-4xl">
              Made for Unhurried Hangouts
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-[#2D3748]/75 dark:text-[#F4EFE6]/70 sm:text-base">
              Warm lights, good playlists, and comfort plates worth sharing—swipe through
              what makes Slice N Sip Tarakeswar&apos;s favorite evening adda.
            </p>
          </div>

          {/* Scroll Controls (Desktop) */}
          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollStrip('prev')}
              aria-label="Scroll gallery left"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E3DCCD] bg-[#FDFBF7] text-[#2D3748] transition-colors hover:border-[#D64045] hover:text-[#D64045] dark:border-[#3A332C] dark:bg-[#2A2520] dark:text-[#F4EFE6] dark:hover:border-[#E9B44C] dark:hover:text-[#E9B44C]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollStrip('next')}
              aria-label="Scroll gallery right"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E3DCCD] bg-[#FDFBF7] text-[#2D3748] transition-colors hover:border-[#D64045] hover:text-[#D64045] dark:border-[#3A332C] dark:bg-[#2A2520] dark:text-[#F4EFE6] dark:hover:border-[#E9B44C] dark:hover:text-[#E9B44C]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Scroll Strip */}
        <div
          ref={scrollerRef}
          className="-mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 scrollbar-hide sm:mx-0 sm:mt-8 sm:gap-5 sm:px-0"
        >
          {config.vibeCards.map((card, index) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.06, ease: 'easeOut' }}
              className="group flex w-[82vw] max-w-[320px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#E6DFD1] bg-[#FDFBF7] shadow-[0_10px_28px_-18px_rgba(45,55,72,0.25)] dark:border-[#3A332C] dark:bg-[#29241F] sm:w-[320px]"
            >
              <div className="relative overflow-hidden bg-[#EDE7DB] dark:bg-[#1E1A16]">
                <VibeCardImage
                  src={card.image}
                  alt={card.title}
                  fallbackSrc={config.hero.image}
                />
                <span className="absolute left-3 top-3 rounded-xl bg-[#FDFBF7]/95 px-3 py-1 font-display text-xs font-bold text-[#2D3748] shadow-xs dark:bg-[#181512]/90 dark:text-[#F4EFE6]">
                  {card.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#2D3748] dark:text-[#F4EFE6] sm:text-xl">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#2D3748]/75 dark:text-[#F4EFE6]/70 sm:mt-2">
                    {card.description}
                  </p>
                </div>

                {card.id === 'vibe-events' && (
                  <a
                    href={eventBookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold text-[#D64045] transition-colors hover:text-[#b42f34] dark:text-[#E9B44C] dark:hover:text-[#f2c975]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>Enquire for Birthday / Group Booking</span>
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Mobile Swipe Hint */}
        <p className="mt-2 text-center text-xs font-medium text-[#2D3748]/55 dark:text-[#F4EFE6]/50 sm:hidden">
          Swipe left to explore more vibes &rarr;
        </p>
      </div>
    </section>
  )
}
