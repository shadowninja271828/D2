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
      className="relative overflow-x-hidden bg-[#FBF8F3] pb-12 pt-6 transition-colors duration-200 dark:bg-[#171311] sm:pb-16 sm:pt-10 lg:pb-20 lg:pt-16"
    >
      {/* Subtle warm brass ambient accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#C48B28]/12 blur-3xl dark:bg-[#C48B28]/8"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-8 h-64 w-64 rounded-full bg-[#8E2929]/8 blur-3xl dark:bg-[#8E2929]/12"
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
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E2D7C5] bg-[#F3ECE1] px-3.5 py-1.5 text-xs font-semibold text-[#1F1A17] dark:border-[#352C27] dark:bg-[#221C19] dark:text-[#F6EFE6] sm:text-sm">
              <Star className="h-3.5 w-3.5 shrink-0 fill-[#C48B28] text-[#C48B28]" />
              <span>{config.hero.trustBadge}</span>
            </div>

            <h1 className="font-display text-3xl font-bold leading-[1.15] tracking-tight text-[#1F1A17] dark:text-[#F6EFE6] sm:text-4xl md:text-5xl lg:text-[3.35rem]">
              Tarkeshwar’s Warmest{' '}
              <span className="italic text-[#8E2929] dark:text-[#D8A243]">
                Family Dining
              </span>{' '}
              Experience.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#5E544E] dark:text-[#B8ABA0] sm:mt-5 sm:text-base md:text-lg">
              {config.hero.subheadline}
            </p>

            {/* 3-Island Bento Action Widget */}
            <div className="mt-6 grid max-w-lg grid-cols-2 gap-3 sm:mt-7">
              {/* Island 1: Prominent Rounded Table QR Card */}
              <button
                type="button"
                onClick={openTableModal}
                className="group col-span-2 flex min-h-[76px] w-full items-center justify-between gap-3.5 rounded-2xl border border-[#C48B28]/60 bg-[#F3ECE1] p-4 text-left text-[#1F1A17] shadow-[0_14px_30px_-16px_rgba(31,26,23,0.22)] transition-all hover:-translate-y-0.5 hover:border-[#C48B28] hover:bg-[#ede3d3] active:translate-y-0 dark:border-[#C48B28]/45 dark:bg-[#251E1A] dark:text-[#F6EFE6] dark:hover:bg-[#2D241F] sm:p-4.5"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C48B28] text-[#1F1A17] shadow-xs transition-transform duration-200 group-hover:scale-105">
                    <QrCode className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-display text-base font-bold leading-tight text-[#1F1A17] dark:text-[#F6EFE6] sm:text-lg">
                      {tableNumber
                        ? `Table ${tableNumber} Unlocked`
                        : 'Scan Table QR to Order'}
                    </span>
                    <span className="mt-0.5 block truncate text-xs font-medium text-[#5E544E] dark:text-[#B8ABA0]">
                      {tableNumber
                        ? 'Tap to scan another table or switch to delivery'
                        : 'Dining in? Scan table QR or enter table number'}
                    </span>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#1F1A17] px-3 py-2 text-xs font-bold text-[#FBF8F3] shadow-xs dark:bg-[#C48B28] dark:text-[#1F1A17]">
                  <span>{tableNumber ? 'Change' : 'Scan'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C48B28] dark:text-[#1F1A17]" />
                </span>
              </button>

              {/* Island 2: Explore Full Menu */}
              <Link
                to="/menu"
                className="group flex min-h-[96px] flex-col justify-between rounded-2xl bg-[#1F1A17] p-4 text-[#FBF8F3] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#2d2521] active:translate-y-0 dark:bg-[#F3ECE1] dark:text-[#1F1A17] dark:hover:bg-[#e7dccb]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FBF8F3]/12 text-[#C48B28] dark:bg-[#1F1A17]/10 dark:text-[#8E2929]">
                    <UtensilsCrossed className="h-4 w-4" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#C48B28] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 dark:text-[#8E2929]" />
                </div>
                <div className="mt-3">
                  <span className="block font-display text-sm font-bold leading-tight sm:text-base">
                    Explore Full Menu
                  </span>
                  <span className="mt-0.5 block text-[11px] font-medium opacity-75">
                    {config.menuCategories.length} dining sections
                  </span>
                </div>
              </Link>

              {/* Island 3: Order on WhatsApp */}
              <a
                href={whatsappHref}
                {...externalLinkProps()}
                className="group flex min-h-[96px] flex-col justify-between rounded-2xl bg-[#8E2929] p-4 text-[#FBF8F3] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#752020] active:translate-y-0"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FBF8F3]/15 text-[#FBF8F3]">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#FBF8F3]/85 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <div className="mt-3">
                  <span className="block font-display text-sm font-bold leading-tight sm:text-base">
                    Order on WhatsApp
                  </span>
                  <span className="mt-0.5 block text-[11px] font-medium text-[#FBF8F3]/80">
                    Dine-in &amp; home delivery
                  </span>
                </div>
              </a>
            </div>

            {/* Price Range & Highlights */}
            <div className="mt-7 border-t border-[#E5DBC9] pt-5 dark:border-[#352C27] sm:mt-8">
              <p className="text-xs font-bold tracking-wide text-[#5E544E] dark:text-[#B8ABA0] sm:text-sm">
                {config.business.priceRangeNote}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {config.hero.quickPerks.map((perk) => (
                  <span
                    key={perk}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#F3ECE1] px-3 py-1.5 text-xs font-medium text-[#1F1A17]/85 dark:bg-[#221C19] dark:text-[#F6EFE6]/85"
                  >
                    <Sparkles className="h-3 w-3 text-[#C48B28]" />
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
            <div className="relative rounded-2xl border border-[#E2D7C5] bg-[#F3ECE1] p-2 shadow-[0_22px_50px_-24px_rgba(31,26,23,0.3)] dark:border-[#352C27] dark:bg-[#221C19] dark:shadow-[0_22px_50px_-20px_rgba(0,0,0,0.65)] sm:p-3">
              <div className="overflow-hidden rounded-xl bg-[#EAE0D0] dark:bg-[#2A221E]">
                <img
                  src={config.hero.image}
                  alt={config.hero.imageAlt}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Floating Heritage Dish Badge */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.25, ease: 'easeOut' }}
                className="absolute -bottom-4 left-3 flex items-center gap-2.5 rounded-2xl border-2 border-[#FBF8F3] bg-[#1F1A17] px-3.5 py-2.5 text-[#FBF8F3] shadow-[0_14px_30px_-10px_rgba(31,26,23,0.45)] dark:border-[#171311] dark:bg-[#2B221D] sm:-bottom-5 sm:left-6 sm:px-5 sm:py-3"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#8E2929] text-[#C48B28] shadow-xs">
                  <Flame className="h-4 w-4" />
                </span>
                <div>
                  <span className="block font-display text-sm font-bold leading-none text-[#FBF8F3] sm:text-base">
                    {config.hero.floatingBadge}
                  </span>
                  <span className="mt-0.5 block text-[11px] font-medium text-[#C48B28]">
                    {config.hero.floatingBadgeSub}
                  </span>
                </div>
              </motion.div>

              {/* Top-Right Hours Pill */}
              <div className="absolute right-5 top-5 hidden rounded-xl bg-[#FBF8F3]/95 px-3 py-1.5 text-xs font-semibold text-[#1F1A17] shadow-xs dark:bg-[#171311]/90 dark:text-[#F6EFE6] sm:block">
                {config.business.hours}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
