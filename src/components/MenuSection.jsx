import { AnimatePresence, motion } from 'framer-motion'
import { Leaf, MessageCircle, UtensilsCrossed } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useRestaurant } from '../context/useRestaurant'
import { buildWhatsappUrl } from '../utils/links'

function DietaryDot({ isVeg }) {
  return (
    <span
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border-[1.5px] bg-[#FDFBF7] ${
        isVeg ? 'border-[#2F855A]' : 'border-[#C53030]'
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          isVeg ? 'bg-[#2F855A]' : 'bg-[#C53030]'
        }`}
      />
    </span>
  )
}

export function MenuSection() {
  const { config } = useRestaurant()
  const [activeCategory, setActiveCategory] = useState(
    config.menuCategories[0] || 'Pizza'
  )
  const [vegOnly, setVegOnly] = useState(false)

  const filteredItems = useMemo(() => {
    return config.menuItems.filter((item) => {
      if (item.category !== activeCategory) return false
      if (vegOnly && !item.isVeg) return false
      return true
    })
  }, [config.menuItems, activeCategory, vegOnly])

  return (
    <section id="menu" className="bg-[#FDFBF7] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F1EA] px-3 py-1 text-xs font-bold tracking-wide text-[#D64045] uppercase">
              <UtensilsCrossed className="h-3.5 w-3.5" />
              <span>Digital Menu</span>
            </div>
            <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#2D3748] sm:text-4xl">
              Crafted for Every Craving
            </h2>
            <p className="mt-1.5 max-w-lg text-sm text-[#2D3748]/75 sm:text-base">
              Pick a category below and tap any dish to order directly on WhatsApp.
            </p>
          </div>

          {/* Dietary Legend + Quick Veg-Only Toggle */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-3 rounded-xl border border-[#EAE3D5] bg-[#F4F1EA]/70 px-3 py-2 text-xs font-medium text-[#2D3748]/80">
              <span className="inline-flex items-center gap-1.5">
                <DietaryDot isVeg={true} />
                Veg
              </span>
              <span className="inline-flex items-center gap-1.5">
                <DietaryDot isVeg={false} />
                Non-Veg
              </span>
            </div>

            <button
              type="button"
              onClick={() => setVegOnly((prev) => !prev)}
              aria-pressed={vegOnly}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                vegOnly
                  ? 'border-[#2F855A] bg-[#2F855A] text-[#FDFBF7]'
                  : 'border-[#E5DFD2] bg-[#F4F1EA] text-[#2D3748] hover:border-[#2F855A]/50'
              }`}
            >
              <Leaf className="h-3.5 w-3.5" />
              <span>Veg Only</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs (Horizontal Scroll on Mobile, Clean Row on Desktop) */}
        <div className="-mx-4 mt-7 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:px-0">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="inline-flex min-w-full gap-2 sm:flex sm:flex-wrap"
          >
            {config.menuCategories.map((category) => {
              const isActive = category === activeCategory
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-[#FDFBF7]'
                      : 'border border-[#E7E0D2] bg-[#F4F1EA] text-[#2D3748]/85 hover:bg-[#ebe5d8] hover:text-[#2D3748]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeMenuTabPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#D64045] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Menu Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCategory}-${vegOnly ? 'veg' : 'all'}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredItems.map((item) => {
              const itemOrderUrl = buildWhatsappUrl(
                config.business.whatsappNumber,
                `Hi ${config.business.name}! I'd like to order: ${item.name} (₹${item.price}).`
              )

              return (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between rounded-2xl border border-[#EAE3D5] bg-[#F4F1EA]/75 p-5 transition-all duration-200 hover:border-[#E9B44C]/70 hover:bg-[#F4F1EA] hover:shadow-[0_12px_28px_-16px_rgba(45,55,72,0.2)]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <DietaryDot isVeg={item.isVeg} />
                        {item.tag && (
                          <span className="rounded-lg bg-[#E9B44C]/30 px-2 py-0.5 text-[11px] font-bold text-[#2D3748]">
                            {item.tag}
                          </span>
                        )}
                      </div>
                      <span className="font-sans text-lg font-bold tabular-nums text-[#2D3748]">
                        ₹{item.price}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#2D3748] group-hover:text-[#D64045] transition-colors">
                      {item.name}
                    </h3>

                    <p className="mt-1.5 text-sm leading-relaxed text-[#2D3748]/75">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#E6DFD1] pt-3.5">
                    <span className="text-xs font-medium text-[#2D3748]/55">
                      {item.category}
                    </span>
                    <a
                      href={itemOrderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#FDFBF7] px-3 py-1.5 text-xs font-semibold text-[#D64045] border border-[#E8DFD1] transition-colors hover:bg-[#D64045] hover:text-[#FDFBF7] hover:border-[#D64045]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Quick Order</span>
                    </a>
                  </div>
                </article>
              )
            })}
          </motion.div>
        </AnimatePresence>

        {filteredItems.length === 0 && (
          <div className="mt-6 rounded-2xl border border-[#EAE3D5] bg-[#F4F1EA] p-8 text-center">
            <p className="font-display text-lg font-bold text-[#2D3748]">
              No items match this filter in {activeCategory}.
            </p>
            <button
              type="button"
              onClick={() => setVegOnly(false)}
              className="mt-3 rounded-xl bg-[#D64045] px-4 py-2 text-xs font-semibold text-[#FDFBF7]"
            >
              Show All Dishes
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
