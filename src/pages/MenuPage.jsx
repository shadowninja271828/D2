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
    <div className="min-h-[100dvh] w-full overflow-x-clip bg-[#FBF8F3] pb-36 text-[#1F1A17] transition-colors duration-200 dark:bg-[#171311] dark:text-[#F6EFE6]">
      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E5DBC9] bg-[#FBF8F3] transition-colors duration-200 dark:border-[#352C27] dark:bg-[#171311] md:bg-[#FBF8F3]/95 md:backdrop-blur-sm md:dark:bg-[#171311]/95">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-2 px-4 sm:h-[74px] sm:px-6">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#DFD4C0] bg-[#F3ECE1] px-3 text-xs font-bold text-[#1F1A17] transition-colors hover:border-[#8E2929] hover:text-[#8E2929] dark:border-[#3A302B] dark:bg-[#221C19] dark:text-[#F6EFE6] dark:hover:border-[#D8A243] dark:hover:text-[#D8A243] sm:px-3.5 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span>Back</span>
          </Link>

          <div className="min-w-0 text-center">
            <h1 className="truncate font-display text-lg font-bold leading-tight text-[#1F1A17] dark:text-[#F6EFE6] sm:text-xl">
              {config.business.name}
            </h1>
            <p className="text-[11px] font-semibold text-[#8E2929] dark:text-[#D8A243]">
              Full Dining Menu
            </p>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DFD4C0] bg-[#F3ECE1] text-[#1F1A17] transition-colors hover:border-[#C48B28] dark:border-[#3A302B] dark:bg-[#221C19] dark:text-[#D8A243]"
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
        <div className="sticky top-16 z-30 border-b border-[#E5DBC9] bg-[#F3ECE1] dark:border-[#352C27] dark:bg-[#221C19] sm:top-[74px]">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-1.5 sm:px-6">
            <span className="text-xs font-semibold text-[#5E544E] dark:text-[#B8ABA0]">
              Dining at a table?
            </span>
            <button
              type="button"
              onClick={openTableModal}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-[#C48B28]/25 px-3 text-xs font-bold text-[#1F1A17] hover:bg-[#C48B28]/40 dark:bg-[#C48B28]/25 dark:text-[#D8A243]"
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
            <Search className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#5E544E] dark:text-[#B8ABA0]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search biryani, paneer, kebab, naan, noodles..."
              aria-label="Search dishes"
              className="min-h-[44px] w-full rounded-xl border border-[#DFD4C0] bg-[#F3ECE1] py-2.5 pl-10 pr-10 text-sm font-medium text-[#1F1A17] placeholder:text-[#5E544E]/70 focus:border-[#8E2929] focus:bg-[#FBF8F3] focus:outline-none dark:border-[#352C27] dark:bg-[#221C19] dark:text-[#F6EFE6] dark:placeholder:text-[#B8ABA0]/60 dark:focus:bg-[#1B1613]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-1 top-0.5 inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#5E544E] hover:text-[#8E2929] dark:text-[#B8ABA0]"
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
                ? 'border-[#2F7D4E] bg-[#2F7D4E] text-[#FBF8F3]'
                : 'border-[#DFD4C0] bg-[#F3ECE1] text-[#1F1A17] hover:border-[#2F7D4E]/60 dark:border-[#352C27] dark:bg-[#221C19] dark:text-[#F6EFE6]'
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
                      ? 'bg-[#8E2929] text-[#FBF8F3] shadow-xs'
                      : 'border border-[#E2D7C5] bg-[#F3ECE1] text-[#1F1A17]/85 hover:bg-[#ebe1d2] dark:border-[#352C27] dark:bg-[#221C19] dark:text-[#F6EFE6]/80 dark:hover:bg-[#2C2420]'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        {/* Result Count */}
        <p className="mt-3 text-xs font-semibold text-[#5E544E] dark:text-[#B8ABA0]">
          Showing {filteredItems.length}{' '}
          {filteredItems.length === 1 ? 'dish' : 'dishes'}
          {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
        </p>

        {/* Detailed Menu Cards Grid */}
        {filteredItems.length > 0 ? (
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredItems.map((item) => {
              const qty = cart[item.id] || 0

              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5DBC9] bg-[#F3ECE1]/85 transition-colors hover:border-[#C48B28]/70 dark:border-[#352C27] dark:bg-[#221C19]"
                >
                  <div className="flex gap-3.5 p-4">
                    {/* Dish Thumbnail */}
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#EAE0D0] dark:bg-[#1B1613] sm:h-28 sm:w-28">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                      {item.isTrending && (
                        <span
                          title="Chef's Trending Dish"
                          className="absolute left-1.5 top-1.5 inline-flex items-center gap-0.5 rounded-md bg-[#C48B28] px-1.5 py-0.5 text-[10px] font-bold text-[#1F1A17] shadow-xs"
                        >
                          <Flame className="h-2.5 w-2.5 text-[#8E2929]" />
                          Top
                        </span>
                      )}
                    </div>

                    {/* Dish Details */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <DietaryDot isVeg={item.isVeg} />
                        <span className="text-[11px] font-semibold text-[#5E544E] dark:text-[#B8ABA0]">
                          {item.category}
                        </span>
                        {item.tag && (
                          <span className="rounded-md bg-[#C48B28]/25 px-1.5 py-0.5 text-[10px] font-bold text-[#1F1A17] dark:bg-[#C48B28]/20 dark:text-[#D8A243]">
                            {item.tag}
                          </span>
                        )}
                      </div>

                      <h2 className="mt-1.5 font-display text-base font-bold leading-snug text-[#1F1A17] dark:text-[#F6EFE6] sm:text-lg">
                        {item.name}
                      </h2>

                      <p className="mt-1 text-xs leading-relaxed text-[#5E544E] dark:text-[#B8ABA0] sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Price + 44px Quantity Controls */}
                  <div className="flex items-center justify-between gap-3 border-t border-[#E2D7C5] px-4 py-3 dark:border-[#352C27]">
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
          <div className="mt-6 rounded-2xl border border-[#E5DBC9] bg-[#F3ECE1] p-8 text-center dark:border-[#352C27] dark:bg-[#221C19]">
            <p className="font-display text-lg font-bold text-[#1F1A17] dark:text-[#F6EFE6]">
              No dishes found matching your filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('')
                setActiveCategory('All')
                setVegOnly(false)
              }}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#8E2929] px-5 py-2.5 text-xs font-bold text-[#FBF8F3]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
