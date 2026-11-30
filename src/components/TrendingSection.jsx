import { ArrowRight, Flame, Minus, Plus } from 'lucide-react'
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useCafe } from '../context/useCafe'

function DietaryDot({ isVeg }) {
  return (
    <span
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border-[1.5px] bg-[#FBF8F3] dark:bg-[#171311] ${
        isVeg
          ? 'border-[#2F7D4E] dark:border-[#48BB78]'
          : 'border-[#A62626] dark:border-[#E05252]'
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          isVeg ? 'bg-[#2F7D4E] dark:bg-[#48BB78]' : 'bg-[#A62626] dark:bg-[#E05252]'
        }`}
      />
    </span>
  )
}

export function TrendingSection() {
  const { config, cart, incrementItem, decrementItem } = useCafe()

  const trendingItems = useMemo(
    () => config.menuItems.filter((item) => item.isTrending).slice(0, 6),
    [config.menuItems]
  )

  return (
    <section
      id="menu"
      className="bg-[#FBF8F3] py-12 transition-colors duration-200 dark:bg-[#171311] md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F3ECE1] px-3 py-1 text-xs font-bold tracking-wide text-[#8E2929] uppercase dark:bg-[#221C19] dark:text-[#D8A243]">
              <Flame className="h-3.5 w-3.5 text-[#C48B28]" />
              <span>Signature &amp; Trending Dishes</span>
            </div>
            <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#1F1A17] dark:text-[#F6EFE6] sm:text-3xl md:text-4xl">
              Chef’s Favorites at Zarvera
            </h2>
            <p className="mt-1.5 max-w-lg text-sm text-[#5E544E] dark:text-[#B8ABA0] sm:text-base">
              Tap + to add our most-loved Indian curries, kebabs, and dum biryani directly
              to your order.
            </p>
          </div>

          <Link
            to="/menu"
            className="hidden min-h-[44px] items-center gap-1.5 rounded-xl border border-[#DFD4C0] bg-[#F3ECE1] px-4 py-2 text-sm font-bold text-[#1F1A17] transition-colors hover:border-[#8E2929] hover:text-[#8E2929] dark:border-[#352C27] dark:bg-[#221C19] dark:text-[#F6EFE6] dark:hover:border-[#D8A243] dark:hover:text-[#D8A243] sm:inline-flex"
          >
            <span>View Full Menu ({config.menuItems.length})</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Trending Grid */}
        {trendingItems.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {trendingItems.map((item) => {
              const qty = cart[item.id] || 0

              return (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5DBC9] bg-[#F3ECE1]/85 transition-all duration-200 hover:border-[#C48B28]/75 hover:bg-[#F3ECE1] hover:shadow-[0_14px_30px_-18px_rgba(31,26,23,0.22)] dark:border-[#352C27] dark:bg-[#221C19] dark:hover:border-[#C48B28]/55 dark:hover:bg-[#28211D]"
                >
                  <div>
                    <div className="relative overflow-hidden bg-[#EAE0D0] dark:bg-[#1B1613]">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-xl bg-[#FBF8F3]/95 px-2.5 py-1 text-[11px] font-bold text-[#1F1A17] shadow-xs dark:bg-[#171311]/90 dark:text-[#D8A243]">
                        <Flame className="h-3 w-3 text-[#8E2929] dark:text-[#D8A243]" />
                        {item.tag || 'Trending'}
                      </span>
                    </div>

                    <div className="p-4 sm:p-5">
                      <div className="flex items-center gap-2">
                        <DietaryDot isVeg={item.isVeg} />
                        <span className="text-xs font-semibold text-[#5E544E] dark:text-[#B8ABA0]">
                          {item.category}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#1F1A17] transition-colors group-hover:text-[#8E2929] dark:text-[#F6EFE6] dark:group-hover:text-[#D8A243]">
                        {item.name}
                      </h3>

                      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#5E544E] dark:text-[#B8ABA0]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Price + 44px Touch Cart Controls */}
                  <div className="flex items-center justify-between gap-3 border-t border-[#E2D7C5] px-4 py-3 dark:border-[#352C27] sm:px-5">
                    <span className="font-sans text-lg font-bold tabular-nums text-[#1F1A17] dark:text-[#F6EFE6]">
                      ₹{item.price}
                    </span>

                    {qty > 0 ? (
                      <div className="inline-flex items-center rounded-xl border border-[#8E2929]/35 bg-[#FBF8F3] p-0.5 dark:border-[#B83B3B]/45 dark:bg-[#171311]">
                        <button
                          type="button"
                          onClick={() => decrementItem(item.id)}
                          aria-label={`Remove one ${item.name}`}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#8E2929] transition-colors hover:bg-[#8E2929]/10 active:bg-[#8E2929]/20 dark:text-[#E06464]"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span
                          aria-live="polite"
                          className="min-w-[28px] text-center font-sans text-sm font-bold tabular-nums text-[#1F1A17] dark:text-[#F6EFE6]"
                        >
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => incrementItem(item.id)}
                          aria-label={`Add one more ${item.name}`}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#8E2929] text-[#FBF8F3] transition-colors hover:bg-[#752020]"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => incrementItem(item.id)}
                        aria-label={`Add ${item.name} to order`}
                        className="inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] px-4 text-xs font-bold text-[#8E2929] transition-colors hover:border-[#8E2929] hover:bg-[#8E2929] hover:text-[#FBF8F3] dark:border-[#3A302B] dark:bg-[#171311] dark:text-[#D8A243] dark:hover:border-[#8E2929] dark:hover:bg-[#8E2929] dark:hover:text-[#FBF8F3]"
                      >
                        <Plus className="h-4 w-4" />
                        <span>Add</span>
                      </button>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-[#E5DBC9] bg-[#F3ECE1] p-6 text-center dark:border-[#352C27] dark:bg-[#221C19]">
            <p className="font-display text-base font-bold text-[#1F1A17] dark:text-[#F6EFE6]">
              Explore our full menu to see all available dishes!
            </p>
          </div>
        )}

        {/* Prominent Explore Full Menu CTA */}
        <div className="mt-8 flex justify-center">
          <Link
            to="/menu"
            className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#8E2929] px-7 py-3.5 text-sm font-bold text-[#FBF8F3] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#752020] sm:w-auto sm:text-base"
          >
            <span>Explore Full Menu &rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
