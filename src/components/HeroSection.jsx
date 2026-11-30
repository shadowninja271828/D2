import { motion } from 'framer-motion'
import { ArrowDownRight, Flame, MapPin, MessageCircle, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCafe } from '../context/useCafe'
import { buildWhatsappUrl, externalLinkProps } from '../utils/links'

export function HeroSection() {
  const { config, tableNumber, openTableModal } = useCafe()
  const whatsappHref = buildWhatsappUrl(
    config.business.whatsappNumber,
    config.business.whatsappDefaultMessage
  )

  return (
    <section
      id="top"
      className="relative overflow-x-hidden bg-[#FDFBF7] pb-12 pt-6 transition-colors duration-200 dark:bg-[#181512] sm:pb-16 sm:pt-10 lg:pb-20 lg:pt-16"
    >
      {/* Subtle warm ambient accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#E9B44C]/12 blur-3xl dark:bg-[#E9B44C]/8"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-8 h-64 w-64 rounded-full bg-[#D64045]/8 blur-3xl dark:bg-[#D64045]/10"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-8 md:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#E6DFD1] bg-[#F4F1EA] px-3.5 py-1.5 text-xs font-semibold text-[#2D3748]/85 dark:border-[#36302A] dark:bg-[#231F1B] dark:text-[#F4EFE6]/85 sm:mb-4 sm:text-sm">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D64045] dark:text-[#E05257]" />
              <span>{config.hero.eyebrow}</span>
            </div>

            <h1 className="font-display text-3xl font-bold leading-[1.15] tracking-tight text-[#2D3748] dark:text-[#F4EFE6] sm:text-4xl md:text-5xl lg:text-[3.5rem]">
              Tarakeswar&apos;s{' '}
              <span className="relative inline-block text-[#D64045] dark:text-[#EA5E63]">
                Aesthetic Café.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 12"
                  fill="none"
                  className="absolute -bottom-1.5 left-0 w-full text-[#E9B44C]"
                >
                  <path
                    d="M3 8.5C52 2.5 162 2.5 217 8.5"
                    stroke="currentColor"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#2D3748]/80 dark:text-[#F4EFE6]/75 sm:mt-5 sm:text-base md:text-lg">
              {config.hero.subheadline}
            </p>

            {/* Primary CTA Buttons (Stacked on 375px–430px, inline on sm+) */}
            <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                to="/menu"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#2D3748] px-6 py-3 text-sm font-semibold text-[#FDFBF7] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#1f2733] dark:bg-[#F4EFE6] dark:text-[#181512] dark:hover:bg-[#e7dfd2] sm:w-auto sm:py-3.5 sm:text-base"
              >
                <span>Explore Full Menu</span>
                <ArrowDownRight className="h-4 w-4 text-[#E9B44C] dark:text-[#D64045]" />
              </Link>

              <a
                href={whatsappHref}
                {...externalLinkProps()}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#D64045] px-6 py-3 text-sm font-semibold text-[#FDFBF7] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#c1353a] sm:w-auto sm:py-3.5 sm:text-base"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Order on WhatsApp</span>
              </a>

              {!tableNumber && (
                <button
                  type="button"
                  onClick={openTableModal}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#E9B44C]/75 bg-[#F4F1EA] px-5 py-3 text-sm font-bold text-[#2D3748] shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#ebe5d8] dark:border-[#E9B44C]/45 dark:bg-[#231F1B] dark:text-[#F4EFE6] dark:hover:bg-[#2D2722] sm:w-auto sm:py-3.5 sm:text-base"
                >
                  <span aria-hidden="true">📍</span>
                  <span>Select Table to Order</span>
                </button>
              )}
            </div>

            {/* Warm Brand Motto & Perks */}
            <div className="mt-7 border-t border-[#EAE3D5] pt-5 dark:border-[#36302A] sm:mt-8">
              <p className="font-display text-sm font-bold tracking-wide text-[#2D3748]/75 dark:text-[#F4EFE6]/75">
                {config.business.tagline}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {config.hero.quickPerks.map((perk) => (
                  <span
                    key={perk}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#F4F1EA] px-3 py-1.5 text-xs font-medium text-[#2D3748]/85 dark:bg-[#231F1B] dark:text-[#F4EFE6]/85"
                  >
                    <Sparkles className="h-3 w-3 text-[#E9B44C]" />
                    {perk}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Visual Column (Bottom on Mobile) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
            className="relative pb-4 lg:col-span-6 lg:pb-0"
          >
            <div className="relative rounded-2xl border border-[#E7E0D2] bg-[#F4F1EA] p-2 shadow-[0_20px_50px_-24px_rgba(45,55,72,0.28)] dark:border-[#36302A] dark:bg-[#231F1B] dark:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] sm:p-3">
              <div className="overflow-hidden rounded-xl bg-[#EDE7DB] dark:bg-[#2D2722]">
                <img
                  src={config.hero.image}
                  alt={config.hero.imageAlt}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Floating Badge: "Crispy Break." */}
              <motion.div
                initial={{ opacity: 0, y: 12, rotate: -2 }}
                animate={{ opacity: 1, y: 0, rotate: -2 }}
                transition={{ duration: 0.45, delay: 0.25, ease: 'easeOut' }}
                className="absolute -bottom-4 left-3 flex items-center gap-2.5 rounded-2xl border-2 border-[#FDFBF7] bg-[#E9B44C] px-3.5 py-2 text-[#2D3748] shadow-[0_12px_28px_-10px_rgba(45,55,72,0.35)] dark:border-[#181512] sm:-bottom-5 sm:left-6 sm:px-5 sm:py-3"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#D64045] text-[#FDFBF7] shadow-xs">
                  <Flame className="h-4 w-4" />
                </span>
                <div>
                  <span className="block font-display text-sm font-bold leading-none text-[#2D3748] sm:text-lg">
                    {config.hero.floatingBadge}
                  </span>
                  <span className="mt-0.5 block text-[11px] font-semibold text-[#2D3748]/80">
                    {config.hero.floatingBadgeSub}
                  </span>
                </div>
              </motion.div>

              {/* Subtle Top-Right Hours Pill */}
              <div className="absolute right-5 top-5 hidden rounded-xl bg-[#FDFBF7]/95 px-3 py-1.5 text-xs font-semibold text-[#2D3748] shadow-xs dark:bg-[#181512]/90 dark:text-[#F4EFE6] sm:block">
                {config.business.hours}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
