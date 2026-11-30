import { AnimatePresence, motion } from 'framer-motion'
import {
  Check,
  ExternalLink,
  KeyRound,
  Lock,
  MessageCircle,
  Plus,
  RotateCcw,
  Sparkles,
  Star,
  Trash2,
  Utensils,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCafe } from '../context/useCafe'
import { buildWhatsappUrl } from '../utils/links'
import { TableQrGeneratorCard } from './TableQrGeneratorCard'

export function AdminDrawer({ isOpen }) {
  const navigate = useNavigate()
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

  const [unlocked, setUnlocked] = useState(false)
  const [pinInput, setPinInput] = useState('')
  const [pinError, setPinError] = useState(false)

  const [whatsappInput, setWhatsappInput] = useState(config.business.whatsappNumber)
  const [savedNotice, setSavedNotice] = useState('')
  const [trendingFilterOnly, setTrendingFilterOnly] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)

  const [newDish, setNewDish] = useState({
    name: '',
    category: defaultConfig.menuCategories[0],
    price: '',
    description: '',
    isVeg: true,
    isTrending: true,
  })

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') navigate('/')
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, navigate])

  const editableItems = useMemo(() => {
    if (trendingFilterOnly) {
      return config.menuItems.filter((item) => item.isTrending)
    }
    return config.menuItems
  }, [config.menuItems, trendingFilterOnly])

  const trendingCount = useMemo(
    () => config.menuItems.filter((item) => item.isTrending).length,
    [config.menuItems]
  )

  const flashSaved = (label) => {
    setSavedNotice(label)
    window.setTimeout(() => setSavedNotice(''), 2200)
  }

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
    setShowAddForm(false)
    flashSaved(`Added "${created.name}" to ${created.category}!`)
  }

  const handleRemoveDish = (item) => {
    removeMenuItem(item.id)
    flashSaved(`Removed "${item.name}" from menu`)
  }

  const handleResetMenu = () => {
    resetMenuToDefaults()
    flashSaved('Restored default menu items')
  }

  const handleResetAll = () => {
    resetToDefaults()
    setWhatsappInput(defaultConfig.business.whatsappNumber)
    flashSaved('Restored all default restaurantConfig.js values')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Slice N Sip Local Demo Admin Drawer"
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Close admin drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => navigate('/')}
            className="fixed inset-0 bg-[#2D3748]/45 dark:bg-black/65"
          />

          {/* Slide-over Drawer Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="relative z-10 flex h-[100dvh] w-full max-w-md flex-col border-l border-[#E4DDD0] bg-[#FDFBF7] shadow-2xl dark:border-[#36302A] dark:bg-[#181512]"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-[#EAE3D5] bg-[#F4F1EA] px-5 py-4 dark:border-[#36302A] dark:bg-[#231F1B]">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D64045] text-[#FDFBF7]">
                  <Lock className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold leading-tight text-[#2D3748] dark:text-[#F4EFE6]">
                    Demo Pitch Admin
                  </h2>
                  <p className="text-xs text-[#2D3748]/65 dark:text-[#F4EFE6]/60">
                    Live localStorage overrides • Instant preview
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate('/')}
                aria-label="Close admin panel"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E2DBCC] bg-[#FDFBF7] text-[#2D3748] hover:bg-[#ebe5d8] dark:border-[#3A332C] dark:bg-[#181512] dark:text-[#F4EFE6] dark:hover:bg-[#2D2722]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto p-5">
              {!unlocked ? (
                /* PIN Lock Screen */
                <div className="mx-auto mt-8 max-w-xs text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9B44C]/30 text-[#D64045] dark:bg-[#E9B44C]/20 dark:text-[#E9B44C]">
                    <KeyRound className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-[#2D3748] dark:text-[#F4EFE6]">
                    Enter Demo PIN
                  </h3>
                  <p className="mt-1.5 text-sm text-[#2D3748]/70 dark:text-[#F4EFE6]/70">
                    Unlock live editing for WhatsApp, Special Offer banner, and the full
                    Menu &amp; Trending Manager.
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
                      className={`w-full rounded-xl border bg-[#F4F1EA] px-4 py-3 text-center font-sans text-2xl font-bold tracking-[0.5em] text-[#2D3748] focus:outline-none focus:ring-2 dark:bg-[#231F1B] dark:text-[#F4EFE6] ${
                        pinError
                          ? 'border-[#D64045] ring-[#D64045]/30'
                          : 'border-[#E2DBCC] focus:border-[#D64045] focus:ring-[#D64045]/20 dark:border-[#3A332C]'
                      }`}
                    />

                    {pinError && (
                      <p className="text-xs font-semibold text-[#D64045] dark:text-[#EA5E63]">
                        Incorrect PIN. Try 1234 for the client pitch demo.
                      </p>
                    )}

                    <button
                      type="submit"
                      className="min-h-[44px] w-full rounded-xl bg-[#D64045] px-4 py-3 text-sm font-bold text-[#FDFBF7] transition-colors hover:bg-[#c1353a]"
                    >
                      Unlock Demo Controls
                    </button>
                  </form>

                  <p className="mt-5 rounded-xl bg-[#F4F1EA] px-3 py-2 text-xs font-medium text-[#2D3748]/70 dark:bg-[#231F1B] dark:text-[#F4EFE6]/70">
                    Client Demo PIN:{' '}
                    <span className="font-mono font-bold text-[#2D3748] dark:text-[#E9B44C]">
                      1234
                    </span>
                  </p>
                </div>
              ) : (
                /* Unlocked Controls */
                <div className="space-y-6">
                  {savedNotice && (
                    <div className="flex items-center gap-2 rounded-xl border border-[#2F855A]/30 bg-[#2F855A]/10 px-3.5 py-2.5 text-xs font-semibold text-[#2F855A] dark:border-[#48BB78]/40 dark:bg-[#2F855A]/20 dark:text-[#68D391]">
                      <Check className="h-4 w-4 shrink-0" />
                      <span>{savedNotice}</span>
                    </div>
                  )}

                  {/* 1. Table QR Code Generator */}
                  <TableQrGeneratorCard onDownloaded={flashSaved} />

                  {/* 2. WhatsApp Number Live Edit */}
                  <section className="rounded-2xl border border-[#EAE3D5] bg-[#F4F1EA] p-4 dark:border-[#36302A] dark:bg-[#231F1B]">
                    <div className="flex items-center gap-2">
                      <MessageCircle className="h-4 w-4 text-[#D64045] dark:text-[#EA5E63]" />
                      <h3 className="font-display text-base font-bold text-[#2D3748] dark:text-[#F4EFE6]">
                        WhatsApp &amp; Phone Number
                      </h3>
                    </div>
                    <p className="mt-1 text-xs text-[#2D3748]/70 dark:text-[#F4EFE6]/65">
                      Updates all Order buttons &amp; click-to-call links instantly.
                    </p>
                    <form onSubmit={handleSaveWhatsapp} className="mt-3 flex gap-2">
                      <input
                        type="tel"
                        value={whatsappInput}
                        onChange={(e) => setWhatsappInput(e.target.value)}
                        placeholder="918972365233"
                        className="min-h-[44px] min-w-0 flex-1 rounded-xl border border-[#DFD8C8] bg-[#FDFBF7] px-3 py-2 text-sm font-semibold tabular-nums text-[#2D3748] focus:border-[#D64045] focus:outline-none dark:border-[#3A332C] dark:bg-[#181512] dark:text-[#F4EFE6]"
                      />
                      <button
                        type="submit"
                        className="min-h-[44px] shrink-0 rounded-xl bg-[#D64045] px-4 py-2 text-xs font-bold text-[#FDFBF7] hover:bg-[#c1353a]"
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
                      className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#2D3748]/65 hover:text-[#D64045] dark:text-[#F4EFE6]/60 dark:hover:text-[#E9B44C]"
                    >
                      <span>Live link: wa.me/{config.business.whatsappNumber}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </section>

                  {/* 2. Special Offer Banner Toggle & Editor */}
                  <section className="rounded-2xl border border-[#EAE3D5] bg-[#F4F1EA] p-4 dark:border-[#36302A] dark:bg-[#231F1B]">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-[#E9B44C]" />
                        <h3 className="font-display text-base font-bold text-[#2D3748] dark:text-[#F4EFE6]">
                          Special Offer Banner
                        </h3>
                      </div>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={config.specialOffer.enabled}
                        onClick={() => {
                          updateSpecialOffer({
                            enabled: !config.specialOffer.enabled,
                          })
                          flashSaved(
                            !config.specialOffer.enabled
                              ? 'Special Offer banner enabled'
                              : 'Special Offer banner hidden'
                          )
                        }}
                        className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                          config.specialOffer.enabled
                            ? 'bg-[#D64045]'
                            : 'bg-[#CBC4B5] dark:bg-[#49413A]'
                        }`}
                      >
                        <span
                          className={`inline-block h-5 w-5 rounded-full bg-[#FDFBF7] shadow-xs transition-transform ${
                            config.specialOffer.enabled
                              ? 'translate-x-6'
                              : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>

                    <div className="mt-3 space-y-2.5">
                      <div>
                        <label className="block text-[11px] font-bold text-[#2D3748]/70 uppercase dark:text-[#F4EFE6]/65">
                          Badge Label
                        </label>
                        <input
                          type="text"
                          value={config.specialOffer.badge}
                          onChange={(e) =>
                            updateSpecialOffer({ badge: e.target.value })
                          }
                          className="mt-1 min-h-[44px] w-full rounded-xl border border-[#DFD8C8] bg-[#FDFBF7] px-3 py-2 text-sm font-medium text-[#2D3748] focus:border-[#D64045] focus:outline-none dark:border-[#3A332C] dark:bg-[#181512] dark:text-[#F4EFE6]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#2D3748]/70 uppercase dark:text-[#F4EFE6]/65">
                          Offer Message
                        </label>
                        <textarea
                          rows={2}
                          value={config.specialOffer.text}
                          onChange={(e) =>
                            updateSpecialOffer({ text: e.target.value })
                          }
                          className="mt-1 w-full rounded-xl border border-[#DFD8C8] bg-[#FDFBF7] px-3 py-2 text-sm text-[#2D3748] focus:border-[#D64045] focus:outline-none dark:border-[#3A332C] dark:bg-[#181512] dark:text-[#F4EFE6]"
                        />
                      </div>
                    </div>
                  </section>

                  {/* 3. Menu & Trending Manager */}
                  <section className="rounded-2xl border border-[#EAE3D5] bg-[#F4F1EA] p-4 dark:border-[#36302A] dark:bg-[#231F1B]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Utensils className="h-4 w-4 text-[#D64045] dark:text-[#EA5E63]" />
                        <h3 className="font-display text-base font-bold text-[#2D3748] dark:text-[#F4EFE6]">
                          Menu &amp; Trending Manager
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => setShowAddForm((prev) => !prev)}
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-xl bg-[#D64045] px-3 py-1.5 text-xs font-bold text-[#FDFBF7] hover:bg-[#c1353a]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>{showAddForm ? 'Cancel' : 'Add Dish'}</span>
                      </button>
                    </div>

                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex rounded-xl border border-[#DFD8C8] bg-[#FDFBF7] p-0.5 dark:border-[#3A332C] dark:bg-[#181512]">
                        <button
                          type="button"
                          onClick={() => setTrendingFilterOnly(false)}
                          className={`min-h-[32px] rounded-lg px-2.5 text-[11px] font-bold transition-colors ${
                            !trendingFilterOnly
                              ? 'bg-[#2D3748] text-[#FDFBF7] dark:bg-[#F4EFE6] dark:text-[#181512]'
                              : 'text-[#2D3748]/70 dark:text-[#F4EFE6]/70'
                          }`}
                        >
                          All ({config.menuItems.length})
                        </button>
                        <button
                          type="button"
                          onClick={() => setTrendingFilterOnly(true)}
                          className={`min-h-[32px] rounded-lg px-2.5 text-[11px] font-bold transition-colors ${
                            trendingFilterOnly
                              ? 'bg-[#E9B44C] text-[#2D3748]'
                              : 'text-[#2D3748]/70 dark:text-[#F4EFE6]/70'
                          }`}
                        >
                          Trending ({trendingCount})
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={handleResetMenu}
                        disabled={!hasCustomMenu}
                        className="inline-flex min-h-[32px] items-center gap-1 rounded-lg px-2 text-[11px] font-bold text-[#D64045] hover:underline disabled:opacity-40 dark:text-[#E9B44C]"
                      >
                        <RotateCcw className="h-3 w-3" />
                        <span>Reset to Default Menu</span>
                      </button>
                    </div>

                    {/* Add New Dish Form */}
                    {showAddForm && (
                      <form
                        onSubmit={handleAddDish}
                        className="mt-3 space-y-2.5 rounded-xl border border-[#D64045]/35 bg-[#FDFBF7] p-3.5 dark:border-[#D64045]/45 dark:bg-[#181512]"
                      >
                        <p className="font-display text-xs font-bold text-[#D64045] uppercase dark:text-[#E9B44C]">
                          Add New Dish
                        </p>

                        <div className="grid grid-cols-12 gap-2">
                          <select
                            aria-label="New dish category"
                            value={newDish.category}
                            onChange={(e) =>
                              setNewDish((prev) => ({
                                ...prev,
                                category: e.target.value,
                              }))
                            }
                            className="col-span-7 min-h-[44px] rounded-xl border border-[#E4DDD0] bg-[#F4F1EA]/70 px-2.5 py-2 text-xs font-semibold text-[#2D3748] focus:border-[#D64045] focus:outline-none dark:border-[#36302A] dark:bg-[#231F1B] dark:text-[#F4EFE6]"
                          >
                            {config.menuCategories.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>

                          <button
                            type="button"
                            onClick={() =>
                              setNewDish((prev) => ({ ...prev, isVeg: !prev.isVeg }))
                            }
                            className={`col-span-5 min-h-[44px] rounded-xl text-xs font-bold ${
                              newDish.isVeg
                                ? 'bg-[#2F855A]/15 text-[#2F855A] dark:bg-[#48BB78]/20 dark:text-[#68D391]'
                                : 'bg-[#C53030]/15 text-[#C53030] dark:bg-[#F56565]/20 dark:text-[#FC8181]'
                            }`}
                          >
                            {newDish.isVeg ? '● Veg' : '● Non-Veg'}
                          </button>
                        </div>

                        <div className="grid grid-cols-12 gap-2">
                          <input
                            type="text"
                            required
                            placeholder="Dish name (e.g. Cheese Corn Pizza)"
                            value={newDish.name}
                            onChange={(e) =>
                              setNewDish((prev) => ({ ...prev, name: e.target.value }))
                            }
                            className="col-span-8 min-h-[44px] rounded-xl border border-[#E4DDD0] bg-[#F4F1EA]/70 px-3 py-2 text-xs font-semibold text-[#2D3748] focus:border-[#D64045] focus:outline-none dark:border-[#36302A] dark:bg-[#231F1B] dark:text-[#F4EFE6]"
                          />
                          <div className="relative col-span-4">
                            <span className="pointer-events-none absolute left-2.5 top-3 text-xs font-bold text-[#2D3748]/60 dark:text-[#F4EFE6]/60">
                              ₹
                            </span>
                            <input
                              type="number"
                              required
                              min={1}
                              placeholder="149"
                              value={newDish.price}
                              onChange={(e) =>
                                setNewDish((prev) => ({
                                  ...prev,
                                  price: e.target.value,
                                }))
                              }
                              className="min-h-[44px] w-full rounded-xl border border-[#E4DDD0] bg-[#F4F1EA]/70 py-2 pl-6 pr-2 text-xs font-bold tabular-nums text-[#2D3748] focus:border-[#D64045] focus:outline-none dark:border-[#36302A] dark:bg-[#231F1B] dark:text-[#F4EFE6]"
                            />
                          </div>
                        </div>

                        <textarea
                          rows={2}
                          placeholder="Short description..."
                          value={newDish.description}
                          onChange={(e) =>
                            setNewDish((prev) => ({
                              ...prev,
                              description: e.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-[#E4DDD0] bg-[#F4F1EA]/70 px-3 py-2 text-xs text-[#2D3748] focus:border-[#D64045] focus:outline-none dark:border-[#36302A] dark:bg-[#231F1B] dark:text-[#F4EFE6]"
                        />

                        <label className="flex min-h-[40px] cursor-pointer items-center gap-2.5 rounded-xl bg-[#F4F1EA]/70 px-3 py-2 text-xs font-bold text-[#2D3748] dark:bg-[#231F1B] dark:text-[#F4EFE6]">
                          <input
                            type="checkbox"
                            checked={newDish.isTrending}
                            onChange={(e) =>
                              setNewDish((prev) => ({
                                ...prev,
                                isTrending: e.target.checked,
                              }))
                            }
                            className="h-4 w-4 accent-[#D64045]"
                          />
                          <Star className="h-3.5 w-3.5 text-[#E9B44C]" />
                          <span>Show in Trending on Home Page</span>
                        </label>

                        <button
                          type="submit"
                          className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#D64045] px-4 py-2.5 text-xs font-bold text-[#FDFBF7] hover:bg-[#c1353a]"
                        >
                          <Plus className="h-4 w-4" />
                          <span>Save Dish to Menu</span>
                        </button>
                      </form>
                    )}

                    {/* Editable Menu List */}
                    <div className="mt-3 space-y-3">
                      {editableItems.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-xl border border-[#E4DDD0] bg-[#FDFBF7] p-3 dark:border-[#3A332C] dark:bg-[#181512]"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <span className="text-[11px] font-bold text-[#D64045] dark:text-[#E9B44C]">
                              {item.category}
                            </span>

                            <div className="flex items-center gap-1.5">
                              {/* Trending ON/OFF Toggle */}
                              <button
                                type="button"
                                onClick={() =>
                                  updateMenuItem(item.id, {
                                    isTrending: !item.isTrending,
                                  })
                                }
                                aria-pressed={Boolean(item.isTrending)}
                                className={`inline-flex min-h-[32px] items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold transition-colors ${
                                  item.isTrending
                                    ? 'bg-[#E9B44C] text-[#2D3748]'
                                    : 'border border-[#E4DDD0] text-[#2D3748]/65 dark:border-[#3A332C] dark:text-[#F4EFE6]/60'
                                }`}
                              >
                                <Star
                                  className={`h-3 w-3 ${
                                    item.isTrending ? 'fill-current' : ''
                                  }`}
                                />
                                <span>
                                  Trending: {item.isTrending ? 'ON' : 'OFF'}
                                </span>
                              </button>

                              {/* Veg / Non-Veg Toggle */}
                              <button
                                type="button"
                                onClick={() =>
                                  updateMenuItem(item.id, { isVeg: !item.isVeg })
                                }
                                className={`min-h-[32px] rounded-lg px-2 py-1 text-[10px] font-bold ${
                                  item.isVeg
                                    ? 'bg-[#2F855A]/15 text-[#2F855A] dark:bg-[#48BB78]/20 dark:text-[#68D391]'
                                    : 'bg-[#C53030]/15 text-[#C53030] dark:bg-[#F56565]/20 dark:text-[#FC8181]'
                                }`}
                              >
                                {item.isVeg ? '● Veg' : '● Non-Veg'}
                              </button>

                              {/* Remove Dish */}
                              <button
                                type="button"
                                onClick={() => handleRemoveDish(item)}
                                aria-label={`Remove ${item.name}`}
                                title={`Remove ${item.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4DDD0] text-[#D64045] transition-colors hover:border-[#D64045] hover:bg-[#D64045] hover:text-[#FDFBF7] dark:border-[#3A332C] dark:text-[#EA5E63]"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="mt-2 grid grid-cols-12 gap-2">
                            <input
                              type="text"
                              aria-label={`${item.name} title`}
                              value={item.name}
                              onChange={(e) =>
                                updateMenuItem(item.id, { name: e.target.value })
                              }
                              className="col-span-8 min-h-[40px] rounded-lg border border-[#E4DDD0] bg-[#F4F1EA]/70 px-2.5 py-1.5 text-xs font-semibold text-[#2D3748] focus:border-[#D64045] focus:outline-none dark:border-[#36302A] dark:bg-[#231F1B] dark:text-[#F4EFE6]"
                            />
                            <div className="relative col-span-4">
                              <span className="pointer-events-none absolute left-2.5 top-2.5 text-xs font-bold text-[#2D3748]/60 dark:text-[#F4EFE6]/60">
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
                                className="min-h-[40px] w-full rounded-lg border border-[#E4DDD0] bg-[#F4F1EA]/70 py-1.5 pl-6 pr-2 text-xs font-bold tabular-nums text-[#2D3748] focus:border-[#D64045] focus:outline-none dark:border-[#36302A] dark:bg-[#231F1B] dark:text-[#F4EFE6]"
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
                            className="mt-2 w-full rounded-lg border border-[#E4DDD0] bg-[#F4F1EA]/70 px-2.5 py-1.5 text-xs text-[#2D3748]/85 focus:border-[#D64045] focus:outline-none dark:border-[#36302A] dark:bg-[#231F1B] dark:text-[#F4EFE6]/85"
                          />
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              )}
            </div>

            {/* Drawer Footer */}
            {unlocked && (
              <div className="flex items-center justify-between gap-3 border-t border-[#EAE3D5] bg-[#F4F1EA] px-5 pb-20 pt-3.5 dark:border-[#36302A] dark:bg-[#231F1B] sm:pb-3.5">
                <button
                  type="button"
                  onClick={handleResetAll}
                  disabled={!hasCustomOverrides}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#DFD8C8] bg-[#FDFBF7] px-3.5 py-2 text-xs font-semibold text-[#2D3748] transition-colors hover:border-[#D64045] hover:text-[#D64045] disabled:cursor-not-allowed disabled:opacity-45 dark:border-[#3A332C] dark:bg-[#181512] dark:text-[#F4EFE6] dark:hover:border-[#E9B44C] dark:hover:text-[#E9B44C]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset All</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#2D3748] px-4 py-2 text-xs font-bold text-[#FDFBF7] hover:bg-[#1e2633] dark:bg-[#F4EFE6] dark:text-[#181512] dark:hover:bg-[#e7dfd2]"
                >
                  Done &amp; View Site
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
