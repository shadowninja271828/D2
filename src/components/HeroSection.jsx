import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCafe } from '../context/useCafe'
import { GoldDiamondDivider } from './GoldDiamondDivider'

const SLIDE_INTERVAL_MS = 6500

export function HeroSection() {
  const { config } = useCafe()
  const slides = config.hero.slides || []
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const totalSlides = slides.length

  useEffect(() => {
    if (paused || totalSlides <= 1) return undefined
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides)
    }, SLIDE_INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [paused, totalSlides])

  if (totalSlides === 0) return null

  const currentSlide = slides[activeIndex] || slides[0]

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalSlides)
  }

  return (
    <section
      id="top"
      aria-label="ZarVera Restaurant showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative flex min-h-[88vh] w-full items-center justify-center overflow-hidden bg-[#12100E] pt-20 sm:min-h-[94vh] sm:pt-28"
    >
      {/* Full-Bleed Animated Background Slide with Subtle Zoom-In */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <motion.img
            src={currentSlide.image}
            alt={currentSlide.alt}
            loading={activeIndex === 0 ? 'eager' : 'lazy'}
            decoding="async"
            initial={{ scale: 1 }}
            animate={{ scale: 1.07 }}
            transition={{ duration: 7.2, ease: 'easeOut' }}
            className="h-full w-full object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Deep Obsidian Cinematic Scrim for Crisp Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#12100E]/82 via-[#12100E]/58 to-[#12100E]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0%,rgba(18,16,14,0.45)_65%,rgba(18,16,14,0.85)_100%)]"
      />

      {/* Desktop Side Rotated Gold Diamond Arrows */}
      {totalSlides > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous showcase slide"
            className="group absolute left-6 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 rotate-45 items-center justify-center border border-[#D4AF37]/60 bg-[#12100E]/45 text-[#E4C590] backdrop-blur-xs transition-all duration-200 hover:border-[#E4C590] hover:bg-[#E4C590] hover:text-[#12100E] md:inline-flex lg:left-10"
          >
            <ChevronLeft className="h-5 w-5 -rotate-45" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next showcase slide"
            className="group absolute right-6 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 rotate-45 items-center justify-center border border-[#D4AF37]/60 bg-[#12100E]/45 text-[#E4C590] backdrop-blur-xs transition-all duration-200 hover:border-[#E4C590] hover:bg-[#E4C590] hover:text-[#12100E] md:inline-flex lg:right-10"
          >
            <ChevronRight className="h-5 w-5 -rotate-45" />
          </button>
        </>
      )}

      {/* Centered Editorial Copy Stack */}
      <div className="relative z-10 mx-auto max-w-4xl px-5 pb-20 pt-8 text-center sm:px-8 md:pb-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="flex flex-col items-center"
          >
            <p className="text-[11px] font-semibold tracking-[0.28em] text-[#E4C590] uppercase sm:text-xs">
              {currentSlide.eyebrow}
            </p>

            <GoldDiamondDivider className="mt-3.5 mb-5 sm:mt-4 sm:mb-6" />

            <h1 className="max-w-3xl font-display text-4xl font-semibold leading-[1.06] tracking-tight text-[#F5EFE6] sm:text-6xl lg:text-[4.6rem]">
              {currentSlide.headline}
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#F5EFE6]/85 sm:mt-6 sm:text-base md:text-lg">
              {currentSlide.subtitle}
            </p>

            <div className="mt-8 sm:mt-10">
              <Link
                to="/order"
                className="inline-flex min-h-[50px] items-center justify-center rounded-[2px] border border-[#D4AF37] bg-[#12100E]/40 px-9 py-3.5 text-xs font-semibold tracking-[0.24em] text-[#E4C590] uppercase backdrop-blur-xs transition-all duration-200 hover:bg-[#D4AF37] hover:text-[#12100E] sm:min-h-[54px] sm:px-11"
              >
                EXPLORE MENU
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Controls: Slide Indicators + Compact Mobile Arrows */}
      {totalSlides > 1 && (
        <div className="absolute inset-x-0 bottom-7 z-20 flex items-center justify-center gap-5 px-4 sm:bottom-9">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="inline-flex h-9 w-9 rotate-45 items-center justify-center border border-[#D4AF37]/50 bg-[#12100E]/60 text-[#E4C590] transition-colors hover:bg-[#D4AF37] hover:text-[#12100E] md:hidden"
          >
            <ChevronLeft className="h-4 w-4 -rotate-45" />
          </button>

          <div className="flex items-center gap-3" role="tablist" aria-label="Hero slides">
            {slides.map((slide, idx) => {
              const isCurrent = idx === activeIndex
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`View slide ${idx + 1}: ${slide.headline}`}
                  onClick={() => setActiveIndex(idx)}
                  className="inline-flex h-8 w-8 items-center justify-center"
                >
                  <span
                    className={`block rotate-45 transition-all duration-300 ${
                      isCurrent
                        ? 'h-2.5 w-2.5 border border-[#E4C590] bg-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.65)]'
                        : 'h-2 w-2 border border-[#D4AF37]/55 bg-transparent hover:border-[#E4C590]'
                    }`}
                  />
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="inline-flex h-9 w-9 rotate-45 items-center justify-center border border-[#D4AF37]/50 bg-[#12100E]/60 text-[#E4C590] transition-colors hover:bg-[#D4AF37] hover:text-[#12100E] md:hidden"
          >
            <ChevronRight className="h-4 w-4 -rotate-45" />
          </button>
        </div>
      )}
    </section>
  )
}
