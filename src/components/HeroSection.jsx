import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Flame,
  MessageCircle,
  QrCode,
  Sparkles,
  Star,
  UtensilsCrossed,
} from 'lucide-react'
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
      className="relative overflow-x-hidden bg-[#FBF8F3] pb-12 pt-6 transition-colors duration-200 dark:bg-[#12100E] sm:pb-16 sm:pt-10 lg:pb-20 lg:pt-16"
    >
      {/* Backlit amber shelf lighting ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#D4AF37]/12 blur-3xl dark:bg-[#D4AF37]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-4 h-72 w-72 rounded-full bg-[#8E1E1E]/10 blur-3xl dark:bg-[#8E1E1E]/15"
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
            {/* Trust Badge */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E2D7C5] bg-[#F3ECE1] px-3.5 py-1.5 text-xs font-semibold text-[#1F1A17] dark:border-[#D4AF37]/30 dark:bg-[#1D1815] dark:text-[#F5EFE6] dark:shadow-[0_0_24px_rgba(212,175,55,0.1)] sm:text-sm">
              <Star className="h-3.5 w-3.5 shrink-0 fill-[#D4AF37] text-[#D4AF37]" />
              <span>{config.hero.trustBadge}</span>
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#1F1A17] dark:text-[#F5EFE6] sm:text-5xl lg:text-[3.6rem]">
              Tarkeshwar’s Finest{' '}
              <span className="italic text-[#8E1E1E] dark:text-[#D4AF37]">
                Family Dining
              </span>{' '}
              &amp; Multi-Cuisine Kitchen.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#5E544E] dark:text-[#B8AFA6] sm:mt-5 sm:text-base md:text-lg">
              {config.hero.subheadline}
            </p>

            {/* 3-Island Bento Action Widget */}
            <div className="mt-6 grid max-w-lg grid-cols-2 gap-3 sm:mt-7">
              {/* Island 1: Eye-Catching Backlit Gold QR Table Box */}
              <button
                type="button"
                onClick={openTableModal}
                className="group col-span-2 flex min-h-[78px] w-full items-center justify-between gap-3.5 rounded-2xl border border-[#D4AF37]/50 bg-[#F3ECE1] p-4 text-left text-[#1F1A17] shadow-[0_0_24px_rgba(212,175,55,0.14)] transition-all hover:-translate-y-0.5 hover:border-[#D4AF37] active:translate-y-0 dark:bg-[#1D1815] dark:text-[#F5EFE6] dark:shadow-[0_0_28px_rgba(212,175,55,0.16)] sm:p-4.5"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37] text-[#12100E] shadow-xs transition-transform duration-200 group-hover:scale-105">
                    <QrCode className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-display text-xl font-bold leading-tight text-[#1F1A17] dark:text-[#F5EFE6] sm:text-[1.35rem]">
                      {tableNumber
                        ? `Table ${tableNumber} Unlocked`
                        : 'Scan Table QR to Order'}
                    </span>
                    <span className="mt-0.5 block truncate text-xs font-medium text-[#5E544E] dark:text-[#B8AFA6]">
                      {tableNumber
                        ? 'Tap to scan another table or switch to delivery'
                        : 'Dining in? Scan table QR or enter table number'}
                    </span>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#D4AF37] px-3 py-2 text-xs font-bold text-[#12100E] shadow-xs">
                  <span>{tableNumber ? 'Change' : 'Scan'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </button>

              {/* Island 2: Explore Full Menu */}
              <Link
                to="/menu"
                className="group flex min-h-[96px] flex-col justify-between rounded-2xl border border-[#DFD4C0] bg-[#1F1A17] p-4 text-[#F5EFE6] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#D4AF37]/60 active:translate-y-0 dark:border-[#D4AF37]/25 dark:bg-[#1D1815] dark:hover:shadow-[0_0_24px_rgba(212,175,55,0.12)]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#D4AF37]">
                    <UtensilsCrossed className="h-4 w-4" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#D4AF37] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <div className="mt-3">
                  <span className="block font-display text-lg font-bold leading-tight sm:text-xl">
                    Explore Full Menu
                  </span>
                  <span className="mt-0.5 block text-[11px] font-medium text-[#B8AFA6]">
                    {config.menuCategories.length} signature kitchens
                  </span>
                </div>
              </Link>

              {/* Island 3: Deep Crimson Order on WhatsApp */}
              <a
                href={whatsappHref}
                {...externalLinkProps()}
                className="group flex min-h-[96px] flex-col justify-between rounded-2xl bg-[#8E1E1E] p-4 text-[#F5EFE6] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#A62626] active:translate-y-0"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5EFE6]/15 text-[#F5EFE6]">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#F5EFE6]/85 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <div className="mt-3">
                  <span className="block font-display text-lg font-bold leading-tight sm:text-xl">
                    Order on WhatsApp
                  </span>
                  <span className="mt-0.5 block text-[11px] font-medium text-[#F5EFE6]/80">
                    Dine-in &amp; home delivery
                  </span>
                </div>
              </a>
            </div>

            {/* Specialty Tagline & Perks */}
            <div className="mt-7 border-t border-[#E5DBC9] pt-5 dark:border-[#D4AF37]/15 sm:mt-8">
              <p className="text-xs font-bold tracking-wide text-[#8E1E1E] dark:text-[#D4AF37] sm:text-sm">
                {config.business.tagline}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {config.hero.quickPerks.map((perk) => (
                  <span
                    key={perk}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5DBC9] bg-[#F3ECE1] px-3 py-1.5 text-xs font-medium text-[#1F1A17] dark:border-[#D4AF37]/20 dark:bg-[#1D1815] dark:text-[#F5EFE6]/90"
                  >
                    <Sparkles className="h-3 w-3 text-[#D4AF37]" />
                    {perk}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
            className="relative pb-4 lg:col-span-6 lg:pb-0"
          >
            <div className="relative rounded-2xl border border-[#E2D7C5] bg-[#F3ECE1] p-2 shadow-[0_22px_50px_-24px_rgba(18,16,14,0.45)] dark:border-[#D4AF37]/25 dark:bg-[#1D1815] dark:shadow-[0_0_28px_rgba(212,175,55,0.12)] sm:p-3">
              <div className="overflow-hidden rounded-xl bg-[#12100E]">
                <img
                  src={config.hero.image}
                  alt={config.hero.imageAlt}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Floating Backlit Gold Dining Badge */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.25, ease: 'easeOut' }}
                className="absolute -bottom-4 left-3 flex items-center gap-2.5 rounded-2xl border border-[#D4AF37]/45 bg-[#12100E] px-3.5 py-2.5 text-[#F5EFE6] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.65)] sm:-bottom-5 sm:left-6 sm:px-5 sm:py-3"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#8E1E1E] text-[#D4AF37]">
                  <Flame className="h-4 w-4" />
                </span>
                <div>
                  <span className="block font-display text-base font-bold leading-none text-[#F5EFE6] sm:text-lg">
                    {config.hero.floatingBadge}
                  </span>
                  <span className="mt-0.5 block text-[11px] font-medium text-[#D4AF37]">
                    {config.hero.floatingBadgeSub}
                  </span>
                </div>
              </motion.div>

              {/* Top-Right Hours Pill */}
              <div className="absolute right-5 top-5 hidden rounded-xl border border-[#D4AF37]/30 bg-[#12100E]/90 px-3 py-1.5 text-xs font-semibold text-[#F5EFE6] shadow-xs sm:block">
                {config.business.hours}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
