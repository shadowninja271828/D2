import { AnimatePresence, motion } from 'framer-motion'
import { Leaf, Minus, Plus, UtensilsCrossed } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useRestaurant } from '../context/useRestaurant'

function DietaryDot({ isVeg }) {
  return (
    <span
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border-[1.5px] bg-[#FDFBF7] dark:bg-[#181512] ${
        isVeg
          ? 'border-[#2F855A] dark:border-[#48BB78]'
          : 'border-[#C53030] dark:border-[#F56565]'
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          isVeg ? 'bg-[#2F855A] dark:bg-[#48BB78]' : 'bg-[#C53030] dark:bg-[#F56565]'
        }`}
      />
    </span>
  )
}

export function MenuSection({ cart = {}, onIncrement, onDecrement }) {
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
    <section
      id="menu"
      className="bg-[#FDFBF7] py-12 transition-colors duration-200 dark:bg-[#181512] md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F1EA] px-3 py-1 text-xs font-bold tracking-wide text-[#D64045] uppercase dark:bg-[#231F1B] dark:text-[#EA5E63]">
              <UtensilsCrossed className="h-3.5 w-3.5" />
              <span>Digital Menu</span>
            </div>
            <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#2D3748] dark:text-[#F4EFE6] sm:text-3xl md:text-4xl">
              Crafted for Every Craving
            </h2>
            <p className="mt-1.5 max-w-lg text-sm text-[#2D3748]/75 dark:text-[#F4EFE6]/70 sm:text-base">
              Pick a category below, tap + to build your order, and checkout directly on
              WhatsApp.
            </p>
          </div>

          {/* Dietary Legend + Quick Veg-Only Toggle */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <div className="flex min-h-[44px] items-center gap-3 rounded-xl border border-[#EAE3D5] bg-[#F4F1EA]/70 px-3.5 py-2 text-xs font-medium text-[#2D3748]/80 dark:border-[#36302A] dark:bg-[#231F1B] dark:text-[#F4EFE6]/80">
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
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors ${
                vegOnly
                  ? 'border-[#2F855A] bg-[#2F855A] text-[#FDFBF7]'
                  : 'border-[#E5DFD2] bg-[#F4F1EA] text-[#2D3748] hover:border-[#2F855A]/50 dark:border-[#36302A] dark:bg-[#231F1B] dark:text-[#F4EFE6] dark:hover:border-[#48BB78]/60'
              }`}
            >
              <Leaf className="h-3.5 w-3.5" />
              <span>Veg Only</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs (Swipeable Horizontal Row on Mobile) */}
        <div className="-mx-4 mt-6 overflow-x-auto whitespace-nowrap px-4 pb-2 scrollbar-hide sm:mx-0 sm:mt-7 sm:px-0">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="inline-flex gap-2 md:flex md:flex-wrap"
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
                  className={`relative inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-[#FDFBF7]'
                      : 'border border-[#E7E0D2] bg-[#F4F1EA] text-[#2D3748]/85 hover:bg-[#ebe5d8] hover:text-[#2D3748] dark:border-[#36302A] dark:bg-[#231F1B] dark:text-[#F4EFE6]/80 dark:hover:bg-[#2D2722] dark:hover:text-[#F4EFE6]'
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

        {/* Menu Grid (Single-Column on Mobile, 2-Col Tablet, 3-Col Desktop) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCategory}-${vegOnly ? 'veg' : 'all'}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="mt-5 grid grid-cols-1 gap-4 md:mt-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredItems.map((item) => {
              const qty = cart[item.id] || 0

              return (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between rounded-2xl border border-[#EAE3D5] bg-[#F4F1EA]/75 p-4 transition-all duration-200 hover:border-[#E9B44C]/70 hover:bg-[#F4F1EA] hover:shadow-[0_12px_28px_-16px_rgba(45,55,72,0.2)] dark:border-[#36302A] dark:bg-[#231F1B] dark:hover:border-[#E9B44C]/55 dark:hover:bg-[#29241F] sm:p-5"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <DietaryDot isVeg={item.isVeg} />
                      {item.tag && (
                        <span className="rounded-lg bg-[#E9B44C]/30 px-2 py-0.5 text-[11px] font-bold text-[#2D3748] dark:bg-[#E9B44C]/20 dark:text-[#E9B44C]">
                          {item.tag}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#2D3748] transition-colors group-hover:text-[#D64045] dark:text-[#F4EFE6] dark:group-hover:text-[#E9B44C]">
                      {item.name}
                    </h3>

                    <p className="mt-1.5 text-sm leading-relaxed text-[#2D3748]/75 dark:text-[#F4EFE6]/70">
                      {item.description}
                    </p>
                  </div>

                  {/* Price + Touch-Friendly 44px Cart Controls */}
                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#E6DFD1] pt-3.5 dark:border-[#36302A]">
                    <span className="font-sans text-lg font-bold tabular-nums text-[#2D3748] dark:text-[#F4EFE6]">
                      ₹{item.price}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {qty > 0 ? (
                        <div className="inline-flex items-center rounded-xl border border-[#D64045]/35 bg-[#FDFBF7] p-0.5 dark:border-[#D64045]/45 dark:bg-[#181512]">
                          <button
                            type="button"
                            onClick={() => onDecrement?.(item.id)}
                            aria-label={`Remove one ${item.name}`}
                            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#D64045] transition-colors hover:bg-[#D64045]/10 active:bg-[#D64045]/20 dark:text-[#EA5E63]"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span
                            aria-live="polite"
                            className="min-w-[28px] text-center font-sans text-sm font-bold tabular-nums text-[#2D3748] dark:text-[#F4EFE6]"
                          >
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onIncrement?.(item.id)}
                            aria-label={`Add one more ${item.name}`}
                            className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#D64045] text-[#FDFBF7] transition-colors hover:bg-[#c1353a]"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onIncrement?.(item.id)}
                          aria-label={`Add ${item.name} to order`}
                          className="inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#E8DFD1] bg-[#FDFBF7] px-3.5 text-xs font-bold text-[#D64045] transition-colors hover:border-[#D64045] hover:bg-[#D64045] hover:text-[#FDFBF7] dark:border-[#3A332C] dark:bg-[#181512] dark:text-[#EA5E63] dark:hover:border-[#D64045] dark:hover:bg-[#D64045] dark:hover:text-[#FDFBF7]"
                        >
                          <Plus className="h-4 w-4" />
                          <span>Add</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </motion.div>
        </AnimatePresence>

        {filteredItems.length === 0 && (
          <div className="mt-6 rounded-2xl border border-[#EAE3D5] bg-[#F4F1EA] p-6 text-center dark:border-[#36302A] dark:bg-[#231F1B] sm:p-8">
            <p className="font-display text-lg font-bold text-[#2D3748] dark:text-[#F4EFE6]">
              No items match this filter in {activeCategory}.
            </p>
            <button
              type="button"
              onClick={() => setVegOnly(false)}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#D64045] px-5 py-2.5 text-xs font-semibold text-[#FDFBF7]"
            >
              Show All Dishes
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
