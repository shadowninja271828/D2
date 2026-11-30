import {
  ArrowLeft,
  Check,
  ExternalLink,
  KeyRound,
  MessageCircle,
  Moon,
  Plus,
  PlusCircle,
  QrCode,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  Star,
  Sun,
  Trash2,
  UtensilsCrossed,
  X,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { TableQrGeneratorCard } from '../components/TableQrGeneratorCard'
import { useCafe } from '../context/useCafe'
import { useTheme } from '../context/useTheme'
import { buildWhatsappUrl } from '../utils/links'

const MOBILE_TABS = [
  { id: 'qr', label: 'QR Codes', icon: QrCode },
  { id: 'menu', label: 'Edit Menu', icon: UtensilsCrossed },
  { id: 'add', label: 'Add Dish', icon: PlusCircle },
  { id: 'settings', label: 'Settings', icon: SlidersHorizontal },
]

export default function AdminPage() {
  const {
    config,
    defaultConfig,
    hasCustomOverrides,
    hasCustomMenu,
    updateWhatsappNumber,
    updateSpecialOffer,
    updateMenuItem,
    addMenuItem,
    removeMenuItem,
    resetMenuToDefaults,
    resetToDefaults,
  } = useCafe()
  const { isDark, toggleTheme } = useTheme()

  const [unlocked, setUnlocked] = useState(false)
  const [pinInput, setPinInput] = useState('')
  const [pinError, setPinError] = useState(false)

  const [activeTab, setActiveTab] = useState('qr')
  const [whatsappInput, setWhatsappInput] = useState(config.business.whatsappNumber)
  const [savedNotice, setSavedNotice] = useState('')

  // Edit Menu filters
  const [menuSearch, setMenuSearch] = useState('')
  const [menuCategoryFilter, setMenuCategoryFilter] = useState('All')
  const [trendingOnly, setTrendingOnly] = useState(false)

  // Add New Dish form state
  const [newDish, setNewDish] = useState({
    name: '',
    category: defaultConfig.menuCategories[0],
    price: '',
    description: '',
    isVeg: true,
    isTrending: true,
  })

  const flashSaved = (label) => {
    setSavedNotice(label)
    window.setTimeout(() => {
      setSavedNotice((prev) => (prev === label ? '' : prev))
    }, 2400)
  }

  const trendingCount = useMemo(
    () => config.menuItems.filter((item) => item.isTrending).length,
    [config.menuItems]
  )

  const filteredMenuItems = useMemo(() => {
    const q = menuSearch.trim().toLowerCase()
    return config.menuItems.filter((item) => {
      if (trendingOnly && !item.isTrending) return false
      if (menuCategoryFilter !== 'All' && item.category !== menuCategoryFilter) {
        return false
      }
      if (q) {
        const hay = `${item.name} ${item.description} ${item.category}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [config.menuItems, trendingOnly, menuCategoryFilter, menuSearch])

  const handlePinSubmit = (e) => {
    e.preventDefault()
    if (pinInput.trim() === defaultConfig.admin.demoPin) {
      setUnlocked(true)
      setPinError(false)
    } else {
      setPinError(true)
      setPinInput('')
    }
  }

  const handleSaveWhatsapp = (e) => {
    e.preventDefault()
    updateWhatsappNumber(whatsappInput)
    flashSaved('WhatsApp number updated live!')
  }

  const handleAddDish = (e) => {
    e.preventDefault()
    const created = addMenuItem(newDish)
    if (!created) return
    setNewDish({
      name: '',
      category: newDish.category,
      price: '',
      description: '',
      isVeg: true,
      isTrending: true,
    })
    flashSaved(`Added "${created.name}" to ${created.category}!`)
  }

  const handleRemoveDish = (item) => {
    removeMenuItem(item.id)
    flashSaved(`Removed "${item.name}" from menu`)
  }

  const handleResetMenu = () => {
    if (!window.confirm('Reset all menu dishes back to the default Zarvera menu?')) {
      return
    }
    resetMenuToDefaults()
    flashSaved('Restored default menu items')
  }

  const handleResetAll = () => {
    if (!window.confirm('Reset all settings, promo banner, and menu edits to defaults?')) {
      return
    }
    resetToDefaults()
    setWhatsappInput(defaultConfig.business.whatsappNumber)
    flashSaved('Restored all default Zarvera config values')
  }

  // Full-Screen Centered PIN Lock Screen
  if (!unlocked) {
    return (
      <div className="flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-x-hidden bg-[#FBF8F3] px-4 py-10 text-[#1F1A17] transition-colors duration-200 dark:bg-[#12100E] dark:text-[#F5EFE6]">
        <div className="w-full max-w-sm rounded-2xl border border-[#E5DBC9] bg-[#F3ECE1] p-6 shadow-2xl dark:border-[#D4AF37]/25 dark:bg-[#1D1815] dark:shadow-[0_0_28px_rgba(212,175,55,0.12)] sm:p-7">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-2.5 text-xs font-bold text-[#5E544E] transition-colors hover:bg-[#FBF8F3] hover:text-[#8E1E1E] dark:text-[#B8AFA6] dark:hover:bg-[#12100E] dark:hover:text-[#D4AF37]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Restaurant</span>
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] text-[#1F1A17] dark:border-[#D4AF37]/25 dark:bg-[#12100E] dark:text-[#D4AF37]"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>

          <div className="mt-5 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF37]/35 bg-[#D4AF37]/15 text-[#D4AF37]">
              <KeyRound className="h-7 w-7" />
            </div>
            <h1 className="mt-4 font-display text-3xl font-bold italic text-[#1F1A17] dark:text-[#D4AF37]">
              ZarVera Admin
            </h1>
            <p className="mt-1.5 text-sm text-[#5E544E] dark:text-[#B8AFA6]">
              Enter your PIN to manage table QR codes, menu dishes, trending selections,
              and restaurant settings.
            </p>

            <form onSubmit={handlePinSubmit} className="mt-6 space-y-3">
              <input
                type="password"
                inputMode="numeric"
                maxLength={6}
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value)
                  if (pinError) setPinError(false)
                }}
                placeholder="••••"
                autoFocus
                className={`min-h-[52px] w-full rounded-xl border bg-[#FBF8F3] px-4 py-3 text-center font-sans text-2xl font-bold tracking-[0.5em] text-[#1F1A17] focus:outline-none focus:ring-2 dark:bg-[#12100E] dark:text-[#F5EFE6] ${
                  pinError
                    ? 'border-[#8E1E1E] ring-[#8E1E1E]/30'
                    : 'border-[#DFD4C0] focus:border-[#D4AF37] focus:ring-[#D4AF37]/20 dark:border-[#D4AF37]/25'
                }`}
              />

              {pinError && (
                <p className="text-xs font-semibold text-[#8E1E1E] dark:text-[#F56565]">
                  Incorrect PIN. Try 1234 for the demo pitch.
                </p>
              )}

              <button
                type="submit"
                className="min-h-[48px] w-full rounded-xl bg-[#8E1E1E] px-4 py-3 text-sm font-bold text-[#F5EFE6] shadow-xs transition-colors hover:bg-[#A62626]"
              >
                Unlock Admin Panel
              </button>
            </form>

            <p className="mt-5 rounded-xl border border-[#E5DBC9] bg-[#FBF8F3] px-3 py-2 text-xs font-medium text-[#5E544E] dark:border-[#D4AF37]/20 dark:bg-[#12100E] dark:text-[#B8AFA6]">
              Admin Demo PIN:{' '}
              <span className="font-mono font-bold text-[#1F1A17] dark:text-[#D4AF37]">
                1234
              </span>
            </p>
          </div>
        </div>
      </div>
    )
  }

  // Unlocked Full-Screen Admin Dashboard
  return (
    <div className="min-h-[100dvh] w-full overflow-x-hidden bg-[#FBF8F3] text-[#1F1A17] transition-colors duration-200 dark:bg-[#12100E] dark:text-[#F5EFE6]">
      {/* Compact Sticky Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E5DBC9] bg-[#FBF8F3] transition-colors duration-200 dark:border-[#D4AF37]/20 dark:bg-[#1D1815] md:bg-[#FBF8F3]/95 md:backdrop-blur-sm md:dark:bg-[#1D1815]/95">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <h1 className="truncate font-display text-xl font-bold italic leading-tight text-[#1F1A17] dark:text-[#D4AF37] sm:text-2xl">
              ZarVera Admin
            </h1>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#2F855A]/15 px-2 py-0.5 text-[10px] font-bold text-[#2F855A] dark:bg-[#48BB78]/20 dark:text-[#68D391]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2F855A] dark:bg-[#68D391]" />
              Live
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={handleResetAll}
              disabled={!hasCustomOverrides}
              className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-[#DFD4C0] bg-[#F3ECE1] px-2.5 text-xs font-bold text-[#1F1A17] transition-colors hover:border-[#D4AF37] disabled:opacity-45 dark:border-[#D4AF37]/25 dark:bg-[#12100E] dark:text-[#F5EFE6] sm:px-3.5"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>

            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#8E1E1E] px-3 text-xs font-bold text-[#F5EFE6] shadow-xs transition-colors hover:bg-[#A62626] sm:px-4 sm:text-sm"
            >
              <span>View Site</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Live Save Toast */}
      {savedNotice && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed inset-x-0 top-[74px] z-40 flex justify-center px-4"
        >
          <div className="flex items-center gap-2 rounded-xl border border-[#2F7D4E]/35 bg-[#1F1A17] px-4 py-2.5 text-xs font-bold text-[#FBF8F3] shadow-lg dark:bg-[#F3ECE1] dark:text-[#1F1A17]">
            <Check className="h-4 w-4 shrink-0 text-[#48BB78] dark:text-[#2F7D4E]" />
            <span>{savedNotice}</span>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 pb-24 pt-5 md:px-6 md:py-6 md:pb-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
          {/* LEFT COLUMN (Desktop): QR Codes + Settings */}
          <div className="space-y-6 md:col-span-5">
            {/* TAB 1: QR Codes */}
            <div className={`${activeTab === 'qr' ? 'block' : 'hidden'} md:block`}>
              <TableQrGeneratorCard onDownloaded={flashSaved} />
            </div>

            {/* TAB 4: Settings */}
            <div
              className={`${activeTab === 'settings' ? 'block' : 'hidden'} space-y-5 md:block`}
            >
              {/* WhatsApp & Phone Number */}
              <section className="rounded-2xl border border-[#E5DBC9] bg-[#F3ECE1] p-4 dark:border-[#352C27] dark:bg-[#221C19] sm:p-5">
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-[#8E2929] dark:text-[#D8A243]" />
                  <h2 className="font-display text-base font-bold text-[#1F1A17] dark:text-[#F6EFE6]">
                    WhatsApp &amp; Phone Number
                  </h2>
                </div>
                <p className="mt-1 text-xs text-[#5E544E] dark:text-[#B8ABA0]">
                  Updates all WhatsApp Checkout, Order, and Call buttons instantly.
                </p>

                <form onSubmit={handleSaveWhatsapp} className="mt-3 flex gap-2">
                  <input
                    type="tel"
                    value={whatsappInput}
                    onChange={(e) => setWhatsappInput(e.target.value)}
                    placeholder="919339954211"
                    className="min-h-[44px] min-w-0 flex-1 rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] px-3 py-2 text-sm font-semibold tabular-nums text-[#1F1A17] focus:border-[#8E2929] focus:outline-none dark:border-[#3A302B] dark:bg-[#171311] dark:text-[#F6EFE6]"
                  />
                  <button
                    type="submit"
                    className="min-h-[44px] shrink-0 rounded-xl bg-[#8E2929] px-4 py-2 text-xs font-bold text-[#FBF8F3] hover:bg-[#752020]"
                  >
                    Apply
                  </button>
                </form>

                <a
                  href={buildWhatsappUrl(
                    config.business.whatsappNumber,
                    config.business.whatsappDefaultMessage
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#5E544E] hover:text-[#8E2929] dark:text-[#B8ABA0] dark:hover:text-[#D8A243]"
                >
                  <span>Live link: wa.me/{config.business.whatsappNumber}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </section>

              {/* Promo Offer Banner */}
              <section className="rounded-2xl border border-[#E5DBC9] bg-[#F3ECE1] p-4 dark:border-[#352C27] dark:bg-[#221C19] sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[#C48B28]" />
                    <h2 className="font-display text-base font-bold text-[#1F1A17] dark:text-[#F6EFE6]">
                      Promo Offer Banner
                    </h2>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={config.specialOffer.enabled}
                    onClick={() => {
                      updateSpecialOffer({ enabled: !config.specialOffer.enabled })
                      flashSaved(
                        !config.specialOffer.enabled
                          ? 'Promo banner enabled'
                          : 'Promo banner hidden'
                      )
                    }}
                    className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                      config.specialOffer.enabled
                        ? 'bg-[#8E2929]'
                        : 'bg-[#C8BCAE] dark:bg-[#463B34]'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 rounded-full bg-[#FBF8F3] shadow-xs transition-transform ${
                        config.specialOffer.enabled
                          ? 'translate-x-6'
                          : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="mt-3.5 space-y-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#5E544E] uppercase dark:text-[#B8ABA0]">
                      Badge Label
                    </label>
                    <input
                      type="text"
                      value={config.specialOffer.badge}
                      onChange={(e) =>
                        updateSpecialOffer({ badge: e.target.value })
                      }
                      className="mt-1 min-h-[44px] w-full rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] px-3 py-2 text-sm font-semibold text-[#1F1A17] focus:border-[#8E2929] focus:outline-none dark:border-[#3A302B] dark:bg-[#171311] dark:text-[#F6EFE6]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#5E544E] uppercase dark:text-[#B8ABA0]">
                      Offer Message
                    </label>
                    <textarea
                      rows={2}
                      value={config.specialOffer.text}
                      onChange={(e) =>
                        updateSpecialOffer({ text: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] px-3 py-2.5 text-sm text-[#1F1A17] focus:border-[#8E2929] focus:outline-none dark:border-[#3A302B] dark:bg-[#171311] dark:text-[#F6EFE6]"
                    />
                  </div>
                  <div className="grid grid-cols-12 gap-2.5">
                    <div className="col-span-8">
                      <label className="block text-[11px] font-bold text-[#5E544E] uppercase dark:text-[#B8ABA0]">
                        Cart Item Name
                      </label>
                      <input
                        type="text"
                        value={config.specialOffer.itemName || ''}
                        onChange={(e) =>
                          updateSpecialOffer({ itemName: e.target.value })
                        }
                        placeholder="Chef's Feast (Complimentary Gulab Jamun)"
                        className="mt-1 min-h-[44px] w-full rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] px-3 py-2 text-xs font-semibold text-[#1F1A17] focus:border-[#8E2929] focus:outline-none dark:border-[#3A302B] dark:bg-[#171311] dark:text-[#F6EFE6]"
                      />
                    </div>
                    <div className="col-span-4">
                      <label className="block text-[11px] font-bold text-[#5E544E] uppercase dark:text-[#B8ABA0]">
                        Deal ₹ (0=Free)
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={config.specialOffer.price ?? 0}
                        onChange={(e) =>
                          updateSpecialOffer({
                            price: Math.max(0, Number(e.target.value) || 0),
                          })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] px-3 py-2 text-xs font-bold tabular-nums text-[#1F1A17] focus:border-[#8E2929] focus:outline-none dark:border-[#3A302B] dark:bg-[#171311] dark:text-[#F6EFE6]"
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* Appearance & Reset Controls */}
              <section className="rounded-2xl border border-[#E5DBC9] bg-[#F3ECE1] p-4 dark:border-[#352C27] dark:bg-[#221C19] sm:p-5">
                <h2 className="font-display text-base font-bold text-[#1F1A17] dark:text-[#F6EFE6]">
                  Appearance &amp; Demo Reset
                </h2>
                <div className="mt-3 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="inline-flex min-h-[44px] w-full items-center justify-between rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] px-4 py-2.5 text-xs font-bold text-[#1F1A17] dark:border-[#3A302B] dark:bg-[#171311] dark:text-[#F6EFE6]"
                  >
                    <span>Theme Mode ({isDark ? 'Candlelit Dark' : 'Warm Ivory'})</span>
                    {isDark ? (
                      <Sun className="h-4 w-4 text-[#D8A243]" />
                    ) : (
                      <Moon className="h-4 w-4 text-[#8E2929]" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleResetAll}
                    disabled={!hasCustomOverrides}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#8E2929]/40 bg-[#FBF8F3] px-4 py-2.5 text-xs font-bold text-[#8E2929] transition-colors hover:bg-[#8E2929] hover:text-[#FBF8F3] disabled:opacity-45 dark:bg-[#171311] dark:text-[#E06464]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Reset All Demo Customizations</span>
                  </button>
                </div>
              </section>
            </div>
          </div>

          {/* RIGHT COLUMN (Desktop): Add New Dish + Searchable Editable Dish List */}
          <div className="space-y-6 md:col-span-7">
            {/* TAB 3: Add Dish */}
            <div className={`${activeTab === 'add' ? 'block' : 'hidden'} md:block`}>
              <section className="rounded-2xl border border-[#E5DBC9] bg-[#F3ECE1] p-4 dark:border-[#352C27] dark:bg-[#221C19] sm:p-5">
                <div className="flex items-center gap-2">
                  <PlusCircle className="h-5 w-5 text-[#8E2929] dark:text-[#D8A243]" />
                  <div>
                    <h2 className="font-display text-base font-bold text-[#1F1A17] dark:text-[#F6EFE6] sm:text-lg">
                      Add New Dish
                    </h2>
                    <p className="text-xs text-[#5E544E] dark:text-[#B8ABA0]">
                      Adds immediately to the live `/menu` and optional Home Trending grid.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleAddDish} className="mt-4 space-y-3">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                    <div className="sm:col-span-7">
                      <label className="block text-[11px] font-bold text-[#5E544E] uppercase dark:text-[#B8ABA0]">
                        Category
                      </label>
                      <select
                        aria-label="New dish category"
                        value={newDish.category}
                        onChange={(e) =>
                          setNewDish((prev) => ({
                            ...prev,
                            category: e.target.value,
                          }))
                        }
                        className="mt-1 min-h-[44px] w-full rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] px-3 py-2 text-sm font-semibold text-[#1F1A17] focus:border-[#8E2929] focus:outline-none dark:border-[#3A302B] dark:bg-[#171311] dark:text-[#F6EFE6]"
                      >
                        {config.menuCategories.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-5">
                      <label className="block text-[11px] font-bold text-[#5E544E] uppercase dark:text-[#B8ABA0]">
                        Dietary Type
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setNewDish((prev) => ({ ...prev, isVeg: !prev.isVeg }))
                        }
                        className={`mt-1 min-h-[44px] w-full rounded-xl text-xs font-bold transition-colors ${
                          newDish.isVeg
                            ? 'bg-[#2F7D4E]/15 text-[#2F7D4E] dark:bg-[#48BB78]/20 dark:text-[#68D391]'
                            : 'bg-[#A62626]/15 text-[#A62626] dark:bg-[#E05252]/20 dark:text-[#FC8181]'
                        }`}
                      >
                        {newDish.isVeg ? '● Vegetarian' : '● Non-Vegetarian'}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                    <div className="sm:col-span-8">
                      <label className="block text-[11px] font-bold text-[#5E544E] uppercase dark:text-[#B8ABA0]">
                        Dish Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Chicken Tikka Masala"
                        value={newDish.name}
                        onChange={(e) =>
                          setNewDish((prev) => ({ ...prev, name: e.target.value }))
                        }
                        className="mt-1 min-h-[44px] w-full rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] px-3 py-2 text-sm font-semibold text-[#1F1A17] focus:border-[#8E2929] focus:outline-none dark:border-[#3A302B] dark:bg-[#171311] dark:text-[#F6EFE6]"
                      />
                    </div>

                    <div className="sm:col-span-4">
                      <label className="block text-[11px] font-bold text-[#5E544E] uppercase dark:text-[#B8ABA0]">
                        Price (₹)
                      </label>
                      <div className="relative mt-1">
                        <span className="pointer-events-none absolute left-3 top-3 text-sm font-bold text-[#5E544E] dark:text-[#B8ABA0]">
                          ₹
                        </span>
                        <input
                          type="number"
                          required
                          min={1}
                          placeholder="260"
                          value={newDish.price}
                          onChange={(e) =>
                            setNewDish((prev) => ({
                              ...prev,
                              price: e.target.value,
                            }))
                          }
                          className="min-h-[44px] w-full rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] py-2 pl-7 pr-3 text-sm font-bold tabular-nums text-[#1F1A17] focus:border-[#8E2929] focus:outline-none dark:border-[#3A302B] dark:bg-[#171311] dark:text-[#F6EFE6]"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#5E544E] uppercase dark:text-[#B8ABA0]">
                      Short Description
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Char-grilled chicken simmered in spiced tomato-butter gravy..."
                      value={newDish.description}
                      onChange={(e) =>
                        setNewDish((prev) => ({
                          ...prev,
                          description: e.target.value,
                        }))
                      }
                      className="mt-1 w-full rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] px-3 py-2.5 text-sm text-[#1F1A17] focus:border-[#8E2929] focus:outline-none dark:border-[#3A302B] dark:bg-[#171311] dark:text-[#F6EFE6]"
                    />
                  </div>

                  <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] px-3.5 py-2 text-xs font-bold text-[#1F1A17] dark:border-[#3A302B] dark:bg-[#171311] dark:text-[#F6EFE6]">
                    <input
                      type="checkbox"
                      checked={newDish.isTrending}
                      onChange={(e) =>
                        setNewDish((prev) => ({
                          ...prev,
                          isTrending: e.target.checked,
                        }))
                      }
                      className="h-4 w-4 accent-[#8E2929]"
                    />
                    <Star className="h-4 w-4 text-[#C48B28]" />
                    <span>Show in Trending Dishes on Home Page</span>
                  </label>

                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#8E2929] px-5 py-3 text-sm font-bold text-[#FBF8F3] shadow-xs transition-colors hover:bg-[#752020]"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Save Dish to Live Menu</span>
                  </button>
                </form>
              </section>
            </div>

            {/* TAB 2: Edit Menu */}
            <div className={`${activeTab === 'menu' ? 'block' : 'hidden'} md:block`}>
              <section className="rounded-2xl border border-[#E5DBC9] bg-[#F3ECE1] p-4 dark:border-[#352C27] dark:bg-[#221C19] sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <UtensilsCrossed className="h-4 w-4 text-[#8E2929] dark:text-[#D8A243]" />
                    <h2 className="font-display text-base font-bold text-[#1F1A17] dark:text-[#F6EFE6] sm:text-lg">
                      Edit Menu &amp; Trending ({config.menuItems.length})
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={handleResetMenu}
                    disabled={!hasCustomMenu}
                    className="inline-flex min-h-[44px] items-center gap-1 rounded-xl px-2.5 text-xs font-bold text-[#8E2929] hover:underline disabled:opacity-40 dark:text-[#D8A243]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset Menu</span>
                  </button>
                </div>

                {/* Search + Category + Trending Filters */}
                <div className="mt-3 space-y-2.5">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#5E544E] dark:text-[#B8ABA0]" />
                    <input
                      type="search"
                      value={menuSearch}
                      onChange={(e) => setMenuSearch(e.target.value)}
                      placeholder="Search dishes by name or category..."
                      className="min-h-[44px] w-full rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] py-2.5 pl-10 pr-10 text-sm font-medium text-[#1F1A17] focus:border-[#8E2929] focus:outline-none dark:border-[#3A302B] dark:bg-[#171311] dark:text-[#F6EFE6]"
                    />
                    {menuSearch && (
                      <button
                        type="button"
                        onClick={() => setMenuSearch('')}
                        aria-label="Clear search"
                        className="absolute right-1 top-0.5 inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#5E544E]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      aria-label="Filter by category"
                      value={menuCategoryFilter}
                      onChange={(e) => setMenuCategoryFilter(e.target.value)}
                      className="min-h-[44px] flex-1 rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] px-3 py-2 text-xs font-bold text-[#1F1A17] focus:border-[#8E2929] focus:outline-none dark:border-[#3A302B] dark:bg-[#171311] dark:text-[#F6EFE6]"
                    >
                      <option value="All">All Categories</option>
                      {config.menuCategories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => setTrendingOnly((prev) => !prev)}
                      aria-pressed={trendingOnly}
                      className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border px-3.5 text-xs font-bold transition-colors ${
                        trendingOnly
                          ? 'border-[#C48B28] bg-[#C48B28] text-[#1F1A17]'
                          : 'border-[#DFD4C0] bg-[#FBF8F3] text-[#1F1A17]/80 dark:border-[#3A302B] dark:bg-[#171311] dark:text-[#F6EFE6]/80'
                      }`}
                    >
                      <Star
                        className={`h-3.5 w-3.5 ${trendingOnly ? 'fill-current' : ''}`}
                      />
                      <span>Trending ({trendingCount})</span>
                    </button>
                  </div>
                </div>

                {/* Dish Cards List */}
                <div className="mt-4 space-y-3">
                  {filteredMenuItems.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] p-3.5 dark:border-[#3A302B] dark:bg-[#171311]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#8E2929] dark:text-[#D8A243]">
                          {item.category}
                        </span>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              updateMenuItem(item.id, {
                                isTrending: !item.isTrending,
                              })
                            }
                            aria-pressed={Boolean(item.isTrending)}
                            className={`inline-flex min-h-[44px] items-center gap-1 rounded-xl px-2.5 text-[11px] font-bold transition-colors ${
                              item.isTrending
                                ? 'bg-[#C48B28] text-[#1F1A17]'
                                : 'border border-[#DFD4C0] text-[#5E544E] dark:border-[#3A302B] dark:text-[#B8ABA0]'
                            }`}
                          >
                            <Star
                              className={`h-3.5 w-3.5 ${
                                item.isTrending ? 'fill-current' : ''
                              }`}
                            />
                            <span>{item.isTrending ? 'Trending' : 'Trend'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              updateMenuItem(item.id, { isVeg: !item.isVeg })
                            }
                            className={`min-h-[44px] rounded-xl px-2.5 text-[11px] font-bold ${
                              item.isVeg
                                ? 'bg-[#2F7D4E]/15 text-[#2F7D4E] dark:bg-[#48BB78]/20 dark:text-[#68D391]'
                                : 'bg-[#A62626]/15 text-[#A62626] dark:bg-[#E05252]/20 dark:text-[#FC8181]'
                            }`}
                          >
                            {item.isVeg ? '● Veg' : '● Non-Veg'}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleRemoveDish(item)}
                            aria-label={`Remove ${item.name}`}
                            title={`Remove ${item.name}`}
                            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DFD4C0] text-[#8E2929] transition-colors hover:border-[#8E2929] hover:bg-[#8E2929] hover:text-[#FBF8F3] dark:border-[#3A302B] dark:text-[#E06464]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-2.5 grid grid-cols-12 gap-2">
                        <input
                          type="text"
                          aria-label={`${item.name} title`}
                          value={item.name}
                          onChange={(e) =>
                            updateMenuItem(item.id, { name: e.target.value })
                          }
                          className="col-span-8 min-h-[44px] rounded-xl border border-[#DFD4C0] bg-[#F3ECE1]/70 px-3 py-2 text-xs font-semibold text-[#1F1A17] focus:border-[#8E2929] focus:outline-none dark:border-[#352C27] dark:bg-[#221C19] dark:text-[#F6EFE6] sm:text-sm"
                        />
                        <div className="relative col-span-4">
                          <span className="pointer-events-none absolute left-2.5 top-3 text-xs font-bold text-[#5E544E] dark:text-[#B8ABA0]">
                            ₹
                          </span>
                          <input
                            type="number"
                            min={1}
                            aria-label={`${item.name} price`}
                            value={item.price}
                            onChange={(e) =>
                              updateMenuItem(item.id, {
                                price: Math.max(0, Number(e.target.value) || 0),
                              })
                            }
                            className="min-h-[44px] w-full rounded-xl border border-[#DFD4C0] bg-[#F3ECE1]/70 py-2 pl-6 pr-2 text-xs font-bold tabular-nums text-[#1F1A17] focus:border-[#8E2929] focus:outline-none dark:border-[#352C27] dark:bg-[#221C19] dark:text-[#F6EFE6] sm:text-sm"
                          />
                        </div>
                      </div>

                      <textarea
                        rows={2}
                        aria-label={`${item.name} description`}
                        value={item.description}
                        onChange={(e) =>
                          updateMenuItem(item.id, {
                            description: e.target.value,
                          })
                        }
                        className="mt-2 w-full rounded-xl border border-[#DFD4C0] bg-[#F3ECE1]/70 px-3 py-2 text-xs text-[#5E544E] focus:border-[#8E2929] focus:outline-none dark:border-[#352C27] dark:bg-[#221C19] dark:text-[#B8ABA0]"
                      />
                    </div>
                  ))}

                  {filteredMenuItems.length === 0 && (
                    <div className="rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] p-6 text-center dark:border-[#3A302B] dark:bg-[#171311]">
                      <p className="font-display text-sm font-bold text-[#1F1A17] dark:text-[#F6EFE6]">
                        No dishes match your filter.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setMenuSearch('')
                          setMenuCategoryFilter('All')
                          setTrendingOnly(false)
                        }}
                        className="mt-2.5 inline-flex min-h-[44px] items-center rounded-xl bg-[#8E2929] px-4 text-xs font-bold text-[#FBF8F3]"
                      >
                        Clear Filters
                      </button>
                    </div>
                  )}
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile App-Style Bottom Navigation Bar (< 768px) */}
      <nav
        aria-label="Admin sections"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#1F1A17]/10 bg-[#F3ECE1]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur dark:border-[#D4AF37]/25 dark:bg-[#1D1815]/95 md:hidden"
      >
        <div className="grid grid-cols-4">
          {MOBILE_TABS.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex min-h-[60px] flex-col items-center justify-center gap-1 px-1 py-2 transition-colors ${
                  isActive
                    ? 'text-[#8E1E1E] dark:text-[#D4AF37]'
                    : 'text-[#5E544E] hover:text-[#1F1A17] dark:text-[#B8AFA6] dark:hover:text-[#F5EFE6]'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 h-1 w-10 rounded-b-full bg-[#8E1E1E] dark:bg-[#D4AF37]"
                  />
                )}
                <Icon className="h-5 w-5" />
                <span className="text-[11px] font-bold leading-none">
                  {tab.label}
                </span>
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
