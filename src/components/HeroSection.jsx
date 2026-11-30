import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Flame,
  MapPin,
  MessageCircle,
  QrCode,
  Sparkles,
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

            {/* 3-Island Bento Action Widget (QR Focal Card + Menu & WhatsApp Islands) */}
            <div className="mt-6 grid max-w-lg grid-cols-2 gap-3 sm:mt-7">
              {/* Island 1 (Large Eye-Catching QR Table Box — Full Width) */}
              <button
                type="button"
                onClick={openTableModal}
                className="group col-span-2 flex min-h-[76px] w-full items-center justify-between gap-3.5 rounded-2xl border-2 border-[#D64045]/20 bg-[#E9B44C] p-4 text-left text-[#2D3748] shadow-[0_14px_30px_-14px_rgba(233,180,76,0.75)] transition-all hover:-translate-y-0.5 hover:bg-[#e3aa3a] active:translate-y-0 dark:border-[#E9B44C]/40 dark:shadow-[0_14px_30px_-14px_rgba(0,0,0,0.6)] sm:p-4.5"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#2D3748] text-[#E9B44C] shadow-xs transition-transform duration-200 group-hover:scale-105">
                    <QrCode className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-display text-base font-bold leading-tight text-[#2D3748] sm:text-lg">
                      {tableNumber
                        ? `Table ${tableNumber} Unlocked`
                        : 'Scan Table QR to Order'}
                    </span>
                    <span className="mt-0.5 block truncate text-xs font-semibold text-[#2D3748]/80">
                      {tableNumber
                        ? 'Tap to scan a different table or switch'
                        : 'On-table ordering • Scan QR or pick table'}
                    </span>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#2D3748] px-3 py-2 text-xs font-bold text-[#FDFBF7] shadow-xs">
                  <span>{tableNumber ? 'Change' : 'Scan'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#E9B44C]" />
                </span>
              </button>

              {/* Island 2: Explore Full Menu */}
              <Link
                to="/menu"
                className="group flex min-h-[96px] flex-col justify-between rounded-2xl bg-[#2D3748] p-4 text-[#FDFBF7] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#1f2733] active:translate-y-0 dark:bg-[#F4EFE6] dark:text-[#181512] dark:hover:bg-[#e7dfd2]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FDFBF7]/12 text-[#E9B44C] dark:bg-[#181512]/10 dark:text-[#D64045]">
                    <UtensilsCrossed className="h-4 w-4" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#E9B44C] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 dark:text-[#D64045]" />
                </div>
                <div className="mt-3">
                  <span className="block font-display text-sm font-bold leading-tight sm:text-base">
                    Explore Full Menu
                  </span>
                  <span className="mt-0.5 block text-[11px] font-medium opacity-75">
                    All 7 categories
                  </span>
                </div>
              </Link>

              {/* Island 3: Order on WhatsApp */}
              <a
                href={whatsappHref}
                {...externalLinkProps()}
                className="group flex min-h-[96px] flex-col justify-between rounded-2xl bg-[#D64045] p-4 text-[#FDFBF7] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#c1353a] active:translate-y-0"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FDFBF7]/18 text-[#FDFBF7]">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#FDFBF7]/85 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <div className="mt-3">
                  <span className="block font-display text-sm font-bold leading-tight sm:text-base">
                    Order on WhatsApp
                  </span>
                  <span className="mt-0.5 block text-[11px] font-medium text-[#FDFBF7]/80">
                    Quick dine-in &amp; pickup
                  </span>
                </div>
              </a>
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
