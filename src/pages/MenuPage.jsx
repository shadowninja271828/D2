import { ArrowLeft, Flame, Leaf, Minus, Moon, Plus, Search, Sun, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { TableBanner } from '../components/TableBanner'
import { useCafe } from '../context/useCafe'
import { useTheme } from '../context/useTheme'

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

export function MenuPage() {
  const {
    config,
    tableNumber,
    openTableModal,
    cart,
    incrementItem,
    decrementItem,
  } = useCafe()
  const { isDark, toggleTheme } = useTheme()

  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [vegOnly, setVegOnly] = useState(false)

  const categories = useMemo(
    () => ['All', ...config.menuCategories],
    [config.menuCategories]
  )

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return config.menuItems.filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) return false
      if (vegOnly && !item.isVeg) return false
      if (q) {
        const hay = `${item.name} ${item.description} ${item.category}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [config.menuItems, activeCategory, vegOnly, searchQuery])

  return (
    <div className="min-h-[100dvh] w-full overflow-x-clip bg-[#FDFBF7] pb-36 text-[#2D3748] transition-colors duration-200 dark:bg-[#181512] dark:text-[#F4EFE6]">
      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E8E2D6] bg-[#FDFBF7] transition-colors duration-200 dark:border-[#36302A] dark:bg-[#181512] md:bg-[#FDFBF7]/95 md:backdrop-blur-sm md:dark:bg-[#181512]/95">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-2 px-4 sm:h-[72px] sm:px-6">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#E5DFD2] bg-[#F4F1EA] px-3 text-xs font-bold text-[#2D3748] transition-colors hover:border-[#D64045] hover:text-[#D64045] dark:border-[#3A332C] dark:bg-[#231F1B] dark:text-[#F4EFE6] dark:hover:border-[#E9B44C] dark:hover:text-[#E9B44C] sm:px-3.5 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span>Back</span>
          </Link>

          <div className="min-w-0 text-center">
            <h1 className="truncate font-display text-lg font-bold leading-tight text-[#2D3748] dark:text-[#F4EFE6] sm:text-xl">
              {config.business.name}
            </h1>
            <p className="text-[11px] font-semibold text-[#D64045] dark:text-[#E9B44C]">
              Full Digital Menu
            </p>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E5DFD2] bg-[#F4F1EA] text-[#2D3748] transition-colors hover:border-[#E9B44C] dark:border-[#3A332C] dark:bg-[#231F1B] dark:text-[#E9B44C]"
          >
            {isDark ? (
              <Sun className="h-[18px] w-[18px]" />
            ) : (
              <Moon className="h-[18px] w-[18px]" />
            )}
          </button>
        </div>
      </header>

      {/* Active Sticky Table Banner (or Select Table prompt) */}
      {tableNumber ? (
        <TableBanner tableNumber={tableNumber} onChangeTable={openTableModal} />
      ) : (
        <div className="sticky top-16 z-30 border-b border-[#EAE3D5] bg-[#F4F1EA] dark:border-[#36302A] dark:bg-[#231F1B] sm:top-[72px]">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-1.5 sm:px-6">
            <span className="text-xs font-semibold text-[#2D3748]/80 dark:text-[#F4EFE6]/80">
              Dine-in at a table?
            </span>
            <button
              type="button"
              onClick={openTableModal}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-[#E9B44C]/35 px-3 text-xs font-bold text-[#2D3748] hover:bg-[#E9B44C]/55 dark:bg-[#E9B44C]/25 dark:text-[#E9B44C]"
            >
              <span aria-hidden="true">📍</span>
              <span>Select Table</span>
            </button>
          </div>
        </div>
      )}

      {/* Search, Veg Toggle & Category Filter Strip */}
      <main className="mx-auto max-w-5xl px-4 pt-5 sm:px-6 sm:pt-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {/* Lightweight Search Input */}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#2D3748]/50 dark:text-[#F4EFE6]/50" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search pizza, momo, paneer, coffee..."
              aria-label="Search dishes"
              className="min-h-[44px] w-full rounded-xl border border-[#E5DFD2] bg-[#F4F1EA] py-2.5 pl-10 pr-10 text-sm font-medium text-[#2D3748] placeholder:text-[#2D3748]/50 focus:border-[#D64045] focus:bg-[#FDFBF7] focus:outline-none dark:border-[#36302A] dark:bg-[#231F1B] dark:text-[#F4EFE6] dark:placeholder:text-[#F4EFE6]/45 dark:focus:bg-[#1E1A16]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-1 top-0.5 inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#2D3748]/60 hover:text-[#D64045] dark:text-[#F4EFE6]/60"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Veg-Only Toggle */}
          <button
            type="button"
            onClick={() => setVegOnly((prev) => !prev)}
            aria-pressed={vegOnly}
            className={`inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition-colors sm:text-sm ${
              vegOnly
                ? 'border-[#2F855A] bg-[#2F855A] text-[#FDFBF7]'
                : 'border-[#E5DFD2] bg-[#F4F1EA] text-[#2D3748] hover:border-[#2F855A]/60 dark:border-[#36302A] dark:bg-[#231F1B] dark:text-[#F4EFE6]'
            }`}
          >
            <Leaf className="h-4 w-4" />
            <span>Veg Only</span>
          </button>
        </div>

        {/* Horizontal Swipeable Category Pills */}
        <div className="-mx-4 mt-4 overflow-x-auto whitespace-nowrap px-4 pb-2 scrollbar-hide sm:mx-0 sm:px-0">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="inline-flex gap-2 md:flex md:flex-wrap"
          >
            {categories.map((category) => {
              const isActive = category === activeCategory
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#D64045] text-[#FDFBF7] shadow-xs'
                      : 'border border-[#E7E0D2] bg-[#F4F1EA] text-[#2D3748]/85 hover:bg-[#ebe5d8] dark:border-[#36302A] dark:bg-[#231F1B] dark:text-[#F4EFE6]/80 dark:hover:bg-[#2D2722]'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        {/* Result Count */}
        <p className="mt-3 text-xs font-semibold text-[#2D3748]/60 dark:text-[#F4EFE6]/55">
          Showing {filteredItems.length}{' '}
          {filteredItems.length === 1 ? 'dish' : 'dishes'}
          {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
        </p>

        {/* Detailed Menu Cards Grid (1-col Mobile / 2-col Desktop) */}
        {filteredItems.length > 0 ? (
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredItems.map((item) => {
              const qty = cart[item.id] || 0

              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#EAE3D5] bg-[#F4F1EA]/80 transition-colors hover:border-[#E9B44C]/70 dark:border-[#36302A] dark:bg-[#231F1B]"
                >
                  <div className="flex gap-3.5 p-4">
                    {/* Dish Thumbnail */}
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#EDE7DB] dark:bg-[#1E1A16] sm:h-28 sm:w-28">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                      {item.isTrending && (
                        <span
                          title="Trending dish"
                          className="absolute left-1.5 top-1.5 inline-flex items-center gap-0.5 rounded-md bg-[#E9B44C] px-1.5 py-0.5 text-[10px] font-bold text-[#2D3748] shadow-xs"
                        >
                          <Flame className="h-2.5 w-2.5 text-[#D64045]" />
                          Hot
                        </span>
                      )}
                    </div>

                    {/* Dish Details */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <DietaryDot isVeg={item.isVeg} />
                        <span className="text-[11px] font-semibold text-[#2D3748]/60 dark:text-[#F4EFE6]/55">
                          {item.category}
                        </span>
                        {item.tag && (
                          <span className="rounded-md bg-[#E9B44C]/30 px-1.5 py-0.5 text-[10px] font-bold text-[#2D3748] dark:bg-[#E9B44C]/20 dark:text-[#E9B44C]">
                            {item.tag}
                          </span>
                        )}
                      </div>

                      <h2 className="mt-1.5 font-display text-base font-bold leading-snug text-[#2D3748] dark:text-[#F4EFE6] sm:text-lg">
                        {item.name}
                      </h2>

                      <p className="mt-1 text-xs leading-relaxed text-[#2D3748]/75 dark:text-[#F4EFE6]/70 sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Price + 44px Quantity Controls */}
                  <div className="flex items-center justify-between gap-3 border-t border-[#E6DFD1] px-4 py-3 dark:border-[#36302A]">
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
          <div className="mt-6 rounded-2xl border border-[#EAE3D5] bg-[#F4F1EA] p-8 text-center dark:border-[#36302A] dark:bg-[#231F1B]">
            <p className="font-display text-lg font-bold text-[#2D3748] dark:text-[#F4EFE6]">
              No dishes found matching your filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('')
                setActiveCategory('All')
                setVegOnly(false)
              }}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#D64045] px-5 py-2.5 text-xs font-bold text-[#FDFBF7]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
