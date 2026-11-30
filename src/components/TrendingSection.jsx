import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useCafe } from '../context/useCafe'
import { GoldDiamondDivider } from './GoldDiamondDivider'

export function TrendingSection() {
  const { config } = useCafe()

  // Live synced with CafeContext / AdminPanel trending toggles
  const specialItems = useMemo(() => {
    const trending = config.menuItems.filter(
      (item) => item.isTrending && !item.isInquiry
    )
    if (trending.length > 0) return trending
    return config.menuItems.filter((item) => !item.isInquiry).slice(0, 6)
  }, [config.menuItems])

  return (
    <section
      id="specialties"
      className="relative overflow-hidden border-y border-[#D4AF37]/15 bg-[#1D1815] py-20 text-[#F5EFE6] sm:py-28"
    >
      {/* Subtle radial top amber aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-[#D4AF37]/[0.06] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        {/* Centered Editorial Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold tracking-[0.28em] text-[#E4C590] uppercase sm:text-xs">
            SPECIAL SELECTION
          </p>
          <GoldDiamondDivider className="mt-3.5 mb-5" />
          <h2 className="font-display text-4xl font-semibold leading-tight tracking-tight text-[#F5EFE6] sm:text-5xl lg:text-[3.4rem]">
            Delicious Menu
          </h2>
          <p className="mt-3 text-sm text-[#B8AFA6] sm:text-base">
            Curated favorites from our Indian, Tandoor, Biriyani &amp; Chinese kitchens.
          </p>
        </div>

        {/* 2-Column Fine-Dining Editorial Showcase */}
        <div className="relative mt-14 grid grid-cols-1 gap-x-12 gap-y-8 lg:mt-16 lg:grid-cols-2">
          {/* Subtle Center Vertical Gold Hairline Divider on Desktop */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-2 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#D4AF37]/25 to-transparent lg:block"
          />

          {specialItems.map((item, idx) => {
            const badgeText = item.tag
              ? item.tag.toUpperCase()
              : idx % 2 === 0
                ? "CHEF'S SPECIAL"
                : 'POPULAR'

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: (idx % 2) * 0.06, ease: 'easeOut' }}
                className="group flex items-start gap-4 sm:gap-5"
              >
                {/* Rounded-Square Dish Thumbnail */}
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#D4AF37]/25 bg-[#12100E] shadow-md">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Dish Details: Editorial Name + Tag + Gold Hairline + Price */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-xl font-semibold leading-tight text-[#F5EFE6] transition-colors group-hover:text-[#E4C590] sm:text-[1.4rem]">
                      {item.name}
                    </h3>

                    {badgeText && (
                      <span className="hidden shrink-0 rounded-[2px] border border-[#D4AF37]/35 bg-[#D4AF37]/12 px-2 py-0.5 text-[9px] font-bold tracking-[0.14em] text-[#E4C590] uppercase sm:inline-block">
                        {badgeText}
                      </span>
                    )}

                    {/* Flexible Horizontal Gold Hairline Leader */}
                    <span
                      aria-hidden="true"
                      className="mx-1.5 h-[3px] min-w-[16px] flex-1 border-y border-[#D4AF37]/30 sm:mx-3"
                    />

                    <span className="shrink-0 font-display text-xl font-semibold tabular-nums text-[#E4C590] sm:text-2xl">
                      ₹{item.price}
                    </span>
                  </div>

                  {/* Mobile Compact Tag */}
                  {badgeText && (
                    <span className="mt-1 inline-block rounded-[2px] border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-1.5 py-0.5 text-[9px] font-bold tracking-[0.14em] text-[#E4C590] uppercase sm:hidden">
                      {badgeText}
                    </span>
                  )}

                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#B8AFA6] sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Hours Note & Centered Gold-Bordered CTA */}
        <div className="mt-14 flex flex-col items-center text-center sm:mt-16">
          <p className="text-xs tracking-wide text-[#B8AFA6] sm:text-sm">
            Served fresh daily from{' '}
            <span className="font-semibold text-[#E4C590]">11:00 AM</span> to{' '}
            <span className="font-semibold text-[#E4C590]">11:00 PM</span> • Dine-In &amp; Home Delivery
          </p>

          <Link
            to="/order"
            className="mt-6 inline-flex min-h-[52px] items-center justify-center rounded-[2px] border border-[#D4AF37] bg-transparent px-9 py-3.5 text-xs font-semibold tracking-[0.22em] text-[#E4C590] uppercase transition-all duration-200 hover:bg-[#D4AF37] hover:text-[#12100E] sm:px-11"
          >
            VIEW ALL MENU &amp; ORDER
          </Link>
        </div>
      </div>
    </section>
  )
}
