import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, MessageCircle, Sparkles } from 'lucide-react'
import { useRef, useState } from 'react'
import { useCafe } from '../context/useCafe'
import { buildWhatsappUrl, externalLinkProps } from '../utils/links'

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
  const { config } = useCafe()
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
    `Hi ${config.business.name}! 🍽️ I'd like to enquire about booking family tables for a celebration.`
  )

  return (
    <section
      id="vibe"
      className="border-y border-[#E5DBC9] bg-[#F3ECE1] py-12 transition-colors duration-200 dark:border-[#352C27] dark:bg-[#1E1916] md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FBF8F3] px-3 py-1 text-xs font-bold tracking-wide text-[#8E2929] uppercase dark:bg-[#28211D] dark:text-[#D8A243]">
              <Sparkles className="h-3.5 w-3.5 text-[#C48B28]" />
              <span>The Dining Ambience</span>
            </div>
            <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#1F1A17] dark:text-[#F6EFE6] sm:text-3xl md:text-4xl">
              Crafted for Family Gatherings
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-[#5E544E] dark:text-[#B8ABA0] sm:text-base">
              Cream walls, plush dark-wood booths, warm brass lights, and rich aromas—made
              for unhurried lunches, dinners, and celebrations in Tarkeshwar.
            </p>
          </div>

          {/* Scroll Controls (Desktop) */}
          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollStrip('prev')}
              aria-label="Scroll gallery left"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] text-[#1F1A17] transition-colors hover:border-[#8E2929] hover:text-[#8E2929] dark:border-[#3A302B] dark:bg-[#28211D] dark:text-[#F6EFE6] dark:hover:border-[#D8A243] dark:hover:text-[#D8A243]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollStrip('next')}
              aria-label="Scroll gallery right"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] text-[#1F1A17] transition-colors hover:border-[#8E2929] hover:text-[#8E2929] dark:border-[#3A302B] dark:bg-[#28211D] dark:text-[#F6EFE6] dark:hover:border-[#D8A243] dark:hover:text-[#D8A243]"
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
              className="group flex w-[82vw] max-w-[320px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#E2D7C5] bg-[#FBF8F3] shadow-[0_10px_28px_-18px_rgba(31,26,23,0.25)] dark:border-[#352C27] dark:bg-[#251E1A] sm:w-[320px]"
            >
              <div className="relative overflow-hidden bg-[#EAE0D0] dark:bg-[#1B1613]">
                <VibeCardImage
                  src={card.image}
                  alt={card.title}
                  fallbackSrc={config.hero.image}
                />
                <span className="absolute left-3 top-3 rounded-xl bg-[#FBF8F3]/95 px-3 py-1 text-xs font-bold text-[#1F1A17] shadow-xs dark:bg-[#171311]/90 dark:text-[#D8A243]">
                  {card.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#1F1A17] dark:text-[#F6EFE6] sm:text-xl">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5E544E] dark:text-[#B8ABA0] sm:mt-2">
                    {card.description}
                  </p>
                </div>

                {card.id === 'vibe-events' && (
                  <a
                    href={eventBookingUrl}
                    {...externalLinkProps()}
                    className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold text-[#8E2929] transition-colors hover:text-[#752020] dark:text-[#D8A243] dark:hover:text-[#e6b966]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>Reserve Family / Celebration Table</span>
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Mobile Swipe Hint */}
        <p className="mt-2 text-center text-xs font-medium text-[#5E544E]/75 dark:text-[#B8ABA0]/60 sm:hidden">
          Swipe left to explore more &rarr;
        </p>
      </div>
    </section>
  )
}
