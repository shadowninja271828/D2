import { ArrowRight, Flame, Minus, Plus } from 'lucide-react'
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useCafe } from '../context/useCafe'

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

export function TrendingSection() {
  const { config, cart, incrementItem, decrementItem } = useCafe()

  const trendingItems = useMemo(
    () => config.menuItems.filter((item) => item.isTrending).slice(0, 6),
    [config.menuItems]
  )

  return (
    <section
      id="menu"
      className="bg-[#FDFBF7] py-12 transition-colors duration-200 dark:bg-[#181512] md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F1EA] px-3 py-1 text-xs font-bold tracking-wide text-[#D64045] uppercase dark:bg-[#231F1B] dark:text-[#EA5E63]">
              <Flame className="h-3.5 w-3.5 text-[#E9B44C]" />
              <span>Trending Dishes</span>
            </div>
            <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#2D3748] dark:text-[#F4EFE6] sm:text-3xl md:text-4xl">
              Most Loved at Slice N Sip
            </h2>
            <p className="mt-1.5 max-w-lg text-sm text-[#2D3748]/75 dark:text-[#F4EFE6]/70 sm:text-base">
              Quick-add our crowd favorites right here, or explore the full multi-cuisine
              menu.
            </p>
          </div>

          <Link
            to="/menu"
            className="hidden min-h-[44px] items-center gap-1.5 rounded-xl border border-[#E5DFD2] bg-[#F4F1EA] px-4 py-2 text-sm font-bold text-[#2D3748] transition-colors hover:border-[#D64045] hover:text-[#D64045] dark:border-[#36302A] dark:bg-[#231F1B] dark:text-[#F4EFE6] dark:hover:border-[#E9B44C] dark:hover:text-[#E9B44C] sm:inline-flex"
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
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#EAE3D5] bg-[#F4F1EA]/80 transition-all duration-200 hover:border-[#E9B44C]/70 hover:bg-[#F4F1EA] hover:shadow-[0_12px_28px_-16px_rgba(45,55,72,0.2)] dark:border-[#36302A] dark:bg-[#231F1B] dark:hover:border-[#E9B44C]/55 dark:hover:bg-[#29241F]"
                >
                  <div>
                    <div className="relative overflow-hidden bg-[#EDE7DB] dark:bg-[#1E1A16]">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-xl bg-[#FDFBF7]/95 px-2.5 py-1 text-[11px] font-bold text-[#2D3748] shadow-xs dark:bg-[#181512]/90 dark:text-[#E9B44C]">
                        <Flame className="h-3 w-3 text-[#D64045]" />
                        {item.tag || 'Trending'}
                      </span>
                    </div>

                    <div className="p-4 sm:p-5">
                      <div className="flex items-center gap-2">
                        <DietaryDot isVeg={item.isVeg} />
                        <span className="text-xs font-semibold text-[#2D3748]/60 dark:text-[#F4EFE6]/55">
                          {item.category}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#2D3748] transition-colors group-hover:text-[#D64045] dark:text-[#F4EFE6] dark:group-hover:text-[#E9B44C]">
                        {item.name}
                      </h3>

                      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#2D3748]/75 dark:text-[#F4EFE6]/70">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Price + 44px Touch Cart Controls */}
                  <div className="flex items-center justify-between gap-3 border-t border-[#E6DFD1] px-4 py-3 dark:border-[#36302A] sm:px-5">
                    <span className="font-sans text-lg font-bold tabular-nums text-[#2D3748] dark:text-[#F4EFE6]">
                      ₹{item.price}
                    </span>

                    {qty > 0 ? (
                      <div className="inline-flex items-center rounded-xl border border-[#D64045]/35 bg-[#FDFBF7] p-0.5 dark:border-[#D64045]/45 dark:bg-[#181512]">
                        <button
                          type="button"
                          onClick={() => decrementItem(item.id)}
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
                          onClick={() => incrementItem(item.id)}
                          aria-label={`Add one more ${item.name}`}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#D64045] text-[#FDFBF7] transition-colors hover:bg-[#c1353a]"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => incrementItem(item.id)}
                        aria-label={`Add ${item.name} to order`}
                        className="inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#E8DFD1] bg-[#FDFBF7] px-4 text-xs font-bold text-[#D64045] transition-colors hover:border-[#D64045] hover:bg-[#D64045] hover:text-[#FDFBF7] dark:border-[#3A332C] dark:bg-[#181512] dark:text-[#EA5E63] dark:hover:border-[#D64045] dark:hover:bg-[#D64045] dark:hover:text-[#FDFBF7]"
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
          <div className="mt-6 rounded-2xl border border-[#EAE3D5] bg-[#F4F1EA] p-6 text-center dark:border-[#36302A] dark:bg-[#231F1B]">
            <p className="font-display text-base font-bold text-[#2D3748] dark:text-[#F4EFE6]">
              Explore our full menu to see all available dishes!
            </p>
          </div>
        )}

        {/* Prominent Explore Full Menu CTA */}
        <div className="mt-8 flex justify-center">
          <Link
            to="/menu"
            className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#D64045] px-7 py-3.5 text-sm font-bold text-[#FDFBF7] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#c1353a] sm:w-auto sm:text-base"
          >
            <span>Explore Full Menu &rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
