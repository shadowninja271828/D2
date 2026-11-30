import {
  ArrowLeft,
  Camera,
  CameraOff,
  Check,
  ChevronDown,
  ChevronUp,
  Flame,
  Hash,
  Home,
  Leaf,
  MessageCircle,
  Minus,
  Plus,
  QrCode,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FloatingCheckoutButton } from '../components/FloatingCheckoutButton'
import { SpecialOfferBanner } from '../components/SpecialOfferBanner'
import { useCafe } from '../context/useCafe'
import { buildWhatsappUrl, externalLinkProps } from '../utils/links'
import { decodeTableCode } from '../utils/tableCode'

const QUICK_TABLES = ['1', '2', '3', '4', '5', '6']

function DietaryDot({ isVeg }) {
  return (
    <span
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border-[1.5px] bg-[#12100E] ${
        isVeg ? 'border-[#48BB78]' : 'border-[#F56565]'
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          isVeg ? 'bg-[#48BB78]' : 'bg-[#F56565]'
        }`}
      />
    </span>
  )
}

export default function OrderPage() {
  const {
    config,
    tableNumber,
    setTableNumber,
    cart,
    incrementItem,
    decrementItem,
    showToast,
  } = useCafe()

  // On-table QR & selector bar state
  const [selectorExpanded, setSelectorExpanded] = useState(!tableNumber)
  const [manualTable, setManualTable] = useState(tableNumber || '')
  const [scannerActive, setScannerActive] = useState(false)
  const [scannerLoading, setScannerLoading] = useState(false)
  const [cameraError, setCameraError] = useState('')
  const [invalidQrNotice, setInvalidQrNotice] = useState('')

  const videoRef = useRef(null)
  const scannerRef = useRef(null)

  // Menu filter state
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [dietFilter, setDietFilter] = useState('all') // 'all' | 'veg' | 'nonveg'

  const stopScanner = () => {
    if (scannerRef.current) {
      try {
        scannerRef.current.stop()
        scannerRef.current.destroy()
      } catch {
        // Ignore teardown errors
      }
      scannerRef.current = null
    }
    setScannerActive(false)
    setScannerLoading(false)
  }

  useEffect(() => {
    return () => {
      if (scannerRef.current) {
        try {
          scannerRef.current.stop()
          scannerRef.current.destroy()
        } catch {
          // Ignore teardown errors
        }
        scannerRef.current = null
      }
    }
  }, [])

  const startQrScanner = async () => {
    setCameraError('')
    setInvalidQrNotice('')
    setScannerLoading(true)
    setScannerActive(true)
    setSelectorExpanded(true)

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('NO_CAMERA_API')
      }

      // Lazy-load qr-scanner chunk only when user opens camera
      const { default: QrScanner } = await import('qr-scanner')

      await new Promise((resolve) => window.requestAnimationFrame(resolve))
      const videoEl = videoRef.current
      if (!videoEl) {
        stopScanner()
        return
      }

      const scanner = new QrScanner(
        videoEl,
        (result) => {
          const scannedText = typeof result === 'string' ? result : result?.data
          const decodedTable = decodeTableCode(scannedText)

          if (decodedTable) {
            setInvalidQrNotice('')
            stopScanner()
            setTableNumber(decodedTable)
            setManualTable(decodedTable)
            setSelectorExpanded(false)
            showToast(`✓ Unlocked Table ${decodedTable}`)
          } else {
            setInvalidQrNotice(
              'Invalid table QR code. Please scan a Zarvera Restaurant ZRV table QR or pick your table below.'
            )
          }
        },
        {
          preferredCamera: 'environment',
          highlightScanRegion: true,
          highlightCodeOutline: true,
          maxScansPerSecond: 5,
        }
      )

      scannerRef.current = scanner
      await scanner.start()
      setScannerLoading(false)
    } catch (err) {
      stopScanner()
      const name = err?.name || err?.message || ''
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        setCameraError(
          'Camera permission was denied. Enter your table number manually below.'
        )
      } else if (name === 'NO_CAMERA_API') {
        setCameraError(
          'Camera scanning is restricted in this in-app browser. Pick your table below.'
        )
      } else {
        setCameraError(
          'Could not open camera on this device. Enter your table number below.'
        )
      }
    }
  }

  const handleManualTableSubmit = (e) => {
    e.preventDefault()
    const clean = manualTable.trim().slice(0, 12)
    if (!clean) return
    stopScanner()
    setTableNumber(clean)
    setSelectorExpanded(false)
    showToast(`✓ Ordering for Table ${clean}`)
  }

  const handleQuickTablePick = (num) => {
    stopScanner()
    setTableNumber(num)
    setManualTable(num)
    setSelectorExpanded(false)
    showToast(`✓ Ordering for Table ${num}`)
  }

  const handleClearTable = () => {
    stopScanner()
    setTableNumber('')
    setManualTable('')
    setSelectorExpanded(false)
    showToast('Switched to Home Delivery / Takeaway')
  }

  const categories = useMemo(
    () => ['All', ...config.menuCategories],
    [config.menuCategories]
  )

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return config.menuItems.filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) return false
      if (dietFilter === 'veg' && !item.isVeg) return false
      if (dietFilter === 'nonveg' && (item.isVeg || item.isInquiry)) return false
      if (q) {
        const hay = `${item.name} ${item.description} ${item.category}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [config.menuItems, activeCategory, dietFilter, searchQuery])

  return (
    <div className="min-h-[100dvh] w-full overflow-x-clip bg-[#12100E] pb-32 text-[#F5EFE6]">
      {/* Clickable Promo Offer Banner (adds promo directly to cart) */}
      <SpecialOfferBanner />

      {/* Sticky Compact Order Header */}
      <header className="sticky top-0 z-40 border-b border-[#D4AF37]/20 bg-[#1D1815]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-2 px-4 sm:h-[72px] sm:px-6">
          <Link
            to="/"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border border-[#D4AF37]/25 bg-[#12100E] px-3 text-xs font-bold text-[#F5EFE6] transition-colors hover:border-[#D4AF37] hover:text-[#E4C590] sm:px-3.5 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-[#D4AF37]" />
            <span>Home</span>
          </Link>

          <div className="min-w-0 text-center">
            <h1 className="truncate font-display text-2xl font-bold italic leading-none text-[#D4AF37] sm:text-[1.7rem]">
              ZarVera
            </h1>
            <p className="mt-0.5 text-[10px] font-bold tracking-[0.22em] text-[#B8AFA6] uppercase">
              Order &amp; Table QR
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSelectorExpanded((prev) => !prev)}
            className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition-colors ${
              tableNumber
                ? 'border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#E4C590]'
                : 'border-[#D4AF37]/25 bg-[#12100E] text-[#F5EFE6] hover:border-[#D4AF37]'
            }`}
          >
            <QrCode className="h-4 w-4 text-[#D4AF37]" />
            <span>{tableNumber ? `Table ${tableNumber}` : 'Table QR'}</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pt-5 sm:px-6 sm:pt-6">
        {/* On-Table QR & Table Selector Bar */}
        <section
          aria-label="Table QR scanner and table selector"
          className="overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#1D1815] shadow-[0_0_24px_rgba(212,175,55,0.08)]"
        >
          {/* Summary Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 px-4 py-3.5 sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  tableNumber
                    ? 'bg-[#D4AF37] text-[#12100E]'
                    : 'border border-[#D4AF37]/30 bg-[#12100E] text-[#D4AF37]'
                }`}
              >
                {tableNumber ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <QrCode className="h-5 w-5" />
                )}
              </span>
              <div className="min-w-0">
                <p className="font-display text-lg font-bold leading-tight text-[#F5EFE6] sm:text-xl">
                  {tableNumber
                    ? `Table ${tableNumber} Unlocked`
                    : 'Dine-In Table QR & Home Ordering'}
                </p>
                <p className="text-xs text-[#B8AFA6]">
                  {tableNumber
                    ? 'Your WhatsApp order will be routed straight to your table.'
                    : 'Scan your ZarVera table QR, pick a table, or order for home delivery.'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {tableNumber && (
                <button
                  type="button"
                  onClick={handleClearTable}
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#D4AF37]/20 bg-[#12100E] px-2.5 text-[11px] font-semibold text-[#B8AFA6] transition-colors hover:border-[#D4AF37]/50 hover:text-[#F5EFE6]"
                >
                  <Home className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>Delivery</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  if (selectorExpanded) stopScanner()
                  setSelectorExpanded((prev) => !prev)
                }}
                aria-expanded={selectorExpanded}
                className="inline-flex min-h-[38px] items-center gap-1 rounded-lg bg-[#D4AF37]/15 px-3 text-xs font-bold text-[#E4C590] transition-colors hover:bg-[#D4AF37]/25"
              >
                <span>{selectorExpanded ? 'Hide' : 'Change / Scan'}</span>
                {selectorExpanded ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Expandable QR Scanner + Manual Input + Quick T1–T6 Pills */}
          {selectorExpanded && (
            <div className="border-t border-[#D4AF37]/15 bg-[#12100E]/60 p-4 sm:p-5">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                {/* Camera QR Scanner Block */}
                <div className="rounded-xl border border-[#D4AF37]/20 bg-[#1D1815] p-3.5 md:col-span-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold tracking-wider text-[#E4C590] uppercase">
                      Scan Table QR Sticker
                    </span>
                    {scannerActive && (
                      <button
                        type="button"
                        onClick={stopScanner}
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-[#8E1E1E]/30 px-2.5 text-xs font-semibold text-[#F5EFE6] hover:bg-[#8E1E1E]"
                      >
                        <CameraOff className="h-3.5 w-3.5" />
                        <span>Stop</span>
                      </button>
                    )}
                  </div>

                  {!scannerActive ? (
                    <button
                      type="button"
                      onClick={startQrScanner}
                      className="mt-3 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#E4C590] px-4 py-2.5 text-xs font-bold tracking-wide text-[#12100E] shadow-xs transition-colors hover:bg-[#D4AF37] sm:text-sm"
                    >
                      <Camera className="h-4 w-4" />
                      <span>Open Camera to Scan QR</span>
                    </button>
                  ) : (
                    <div className="relative mt-3 overflow-hidden rounded-xl border border-[#D4AF37]/40 bg-black">
                      <video
                        ref={videoRef}
                        playsInline
                        muted
                        className="aspect-[4/3] w-full object-cover"
                      />
                      {scannerLoading && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/65 text-xs font-semibold text-[#F5EFE6]">
                          Starting camera…
                        </div>
                      )}
                    </div>
                  )}

                  {invalidQrNotice && (
                    <p
                      role="alert"
                      className="mt-2.5 rounded-lg border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-3 py-2 text-xs font-medium text-[#E4C590]"
                    >
                      {invalidQrNotice}
                    </p>
                  )}

                  {cameraError && (
                    <p className="mt-2.5 rounded-lg border border-[#8E1E1E]/50 bg-[#8E1E1E]/20 px-3 py-2 text-xs font-medium text-[#F5EFE6]">
                      {cameraError}
                    </p>
                  )}
                </div>

                {/* Manual Input + T1–T6 Quick Pills */}
                <div className="flex flex-col justify-between rounded-xl border border-[#D4AF37]/20 bg-[#1D1815] p-3.5 md:col-span-7">
                  <div>
                    <label
                      htmlFor="order-manual-table"
                      className="block text-xs font-bold tracking-wider text-[#E4C590] uppercase"
                    >
                      Or Enter / Tap Your Table
                    </label>

                    <form
                      onSubmit={handleManualTableSubmit}
                      className="mt-2.5 flex gap-2"
                    >
                      <div className="relative flex-1">
                        <Hash className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[#B8AFA6]" />
                        <input
                          id="order-manual-table"
                          type="text"
                          inputMode="numeric"
                          maxLength={12}
                          value={manualTable}
                          onChange={(e) => setManualTable(e.target.value)}
                          placeholder="Table number (e.g. 4)"
                          className="min-h-[44px] w-full rounded-xl border border-[#D4AF37]/25 bg-[#12100E] py-2.5 pl-9 pr-3 text-sm font-bold text-[#F5EFE6] placeholder:font-normal placeholder:text-[#B8AFA6]/60 focus:border-[#D4AF37] focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={!manualTable.trim()}
                        className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#8E1E1E] px-4 py-2.5 text-xs font-bold text-[#F5EFE6] transition-colors hover:bg-[#A62626] disabled:opacity-45"
                      >
                        <Check className="h-4 w-4 text-[#E4C590]" />
                        <span>Set Table</span>
                      </button>
                    </form>
                  </div>

                  {/* T1–T6 Quick Select Pills */}
                  <div className="mt-3 grid grid-cols-6 gap-1.5 sm:gap-2">
                    {QUICK_TABLES.map((num) => {
                      const isSelected = tableNumber === num
                      return (
                        <button
                          key={num}
                          type="button"
                          onClick={() => handleQuickTablePick(num)}
                          className={`inline-flex h-11 items-center justify-center rounded-xl border text-xs font-bold transition-colors ${
                            isSelected
                              ? 'border-[#D4AF37] bg-[#D4AF37] text-[#12100E]'
                              : 'border-[#D4AF37]/25 bg-[#12100E] text-[#F5EFE6] hover:border-[#D4AF37] hover:text-[#E4C590]'
                          }`}
                        >
                          T{num}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Search & Veg / Non-Veg Dietary Filters */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#B8AFA6]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search biriyani, tandoor, paneer, noodles..."
              aria-label="Search dishes"
              className="min-h-[44px] w-full rounded-xl border border-[#D4AF37]/25 bg-[#1D1815] py-2.5 pl-10 pr-10 text-sm font-medium text-[#F5EFE6] placeholder:text-[#B8AFA6]/60 focus:border-[#D4AF37] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-1 top-0.5 inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#B8AFA6] hover:text-[#D4AF37]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* All / Veg / Non-Veg Filter Group */}
          <div
            role="group"
            aria-label="Dietary filter"
            className="grid shrink-0 grid-cols-3 gap-1.5 rounded-xl border border-[#D4AF37]/20 bg-[#1D1815] p-1"
          >
            <button
              type="button"
              onClick={() => setDietFilter('all')}
              aria-pressed={dietFilter === 'all'}
              className={`inline-flex min-h-[38px] items-center justify-center rounded-lg px-3 text-xs font-bold transition-colors ${
                dietFilter === 'all'
                  ? 'bg-[#D4AF37] text-[#12100E]'
                  : 'text-[#B8AFA6] hover:text-[#F5EFE6]'
              }`}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => setDietFilter('veg')}
              aria-pressed={dietFilter === 'veg'}
              className={`inline-flex min-h-[38px] items-center justify-center gap-1 rounded-lg px-3 text-xs font-bold transition-colors ${
                dietFilter === 'veg'
                  ? 'bg-[#2F855A] text-[#F5EFE6]'
                  : 'text-[#B8AFA6] hover:text-[#F5EFE6]'
              }`}
            >
              <Leaf className="h-3.5 w-3.5" />
              <span>Veg</span>
            </button>
            <button
              type="button"
              onClick={() => setDietFilter('nonveg')}
              aria-pressed={dietFilter === 'nonveg'}
              className={`inline-flex min-h-[38px] items-center justify-center gap-1 rounded-lg px-3 text-xs font-bold transition-colors ${
                dietFilter === 'nonveg'
                  ? 'bg-[#8E1E1E] text-[#F5EFE6]'
                  : 'text-[#B8AFA6] hover:text-[#F5EFE6]'
              }`}
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#F56565]"
              />
              <span>Non-Veg</span>
            </button>
          </div>
        </div>

        {/* Horizontal Swipeable Category Tabs */}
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
                  className={`inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? 'bg-[#8E1E1E] text-[#F5EFE6] ring-1 ring-[#D4AF37]/50'
                      : 'border border-[#D4AF37]/20 bg-[#1D1815] text-[#B8AFA6] hover:border-[#D4AF37]/50 hover:text-[#F5EFE6]'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        {/* Result Count */}
        <p className="mt-3 text-xs font-semibold text-[#B8AFA6]">
          Showing {filteredItems.length}{' '}
          {filteredItems.length === 1 ? 'dish' : 'dishes'}
          {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
          {dietFilter === 'veg' ? ' • Vegetarian' : ''}
          {dietFilter === 'nonveg' ? ' • Non-Vegetarian' : ''}
        </p>

        {/* Ordering Menu Grid */}
        {filteredItems.length > 0 ? (
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredItems.map((item) => {
              const qty = cart[item.id] || 0
              const inquiryHref = buildWhatsappUrl(
                config.business.whatsappNumber,
                `Hi ${config.business.name}! 🍽️ I'd like to enquire about ${item.name} (date, guest count & custom menu).`
              )

              return (
                <article
                  key={item.id}
                  className={`flex flex-col justify-between overflow-hidden rounded-2xl border bg-[#1D1815] transition-colors ${
                    item.isInquiry
                      ? 'border-[#D4AF37]/50 shadow-[0_0_24px_rgba(212,175,55,0.14)]'
                      : 'border-[#D4AF37]/20 hover:border-[#D4AF37]/45'
                  }`}
                >
                  <div className="flex gap-3.5 p-4">
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-[#D4AF37]/20 bg-[#12100E] sm:h-28 sm:w-28">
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
                          className="absolute left-1.5 top-1.5 inline-flex items-center gap-0.5 rounded-md bg-[#D4AF37] px-1.5 py-0.5 text-[10px] font-bold text-[#12100E] shadow-xs"
                        >
                          <Flame className="h-2.5 w-2.5 text-[#8E1E1E]" />
                          Top
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {item.isInquiry ? (
                          <Sparkles className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                        ) : (
                          <DietaryDot isVeg={item.isVeg} />
                        )}
                        <span className="text-[11px] font-semibold text-[#B8AFA6]">
                          {item.category}
                        </span>
                        {item.tag && (
                          <span className="rounded-md bg-[#D4AF37]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#E4C590]">
                            {item.tag}
                          </span>
                        )}
                      </div>

                      <h2 className="mt-1.5 font-display text-xl font-bold leading-snug text-[#F5EFE6]">
                        {item.name}
                      </h2>

                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#B8AFA6] sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Price & Add / Stepper Row */}
                  <div className="flex items-center justify-between gap-3 border-t border-[#D4AF37]/15 px-4 py-3">
                    {item.isInquiry ? (
                      <>
                        <span className="text-xs font-bold text-[#E4C590]">
                          Custom Group Packages
                        </span>
                        <a
                          href={inquiryHref}
                          {...externalLinkProps()}
                          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#E4C590] px-4 text-xs font-bold text-[#12100E] shadow-xs transition-colors hover:bg-[#D4AF37]"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>Book on WhatsApp</span>
                        </a>
                      </>
                    ) : (
                      <>
                        <span className="font-sans text-lg font-bold tabular-nums text-[#E4C590]">
                          ₹{item.price}
                        </span>

                        {qty > 0 ? (
                          <div className="inline-flex items-center rounded-xl border border-[#D4AF37]/35 bg-[#12100E] p-0.5">
                            <button
                              type="button"
                              onClick={() => decrementItem(item.id)}
                              aria-label={`Remove one ${item.name}`}
                              className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#E4C590] transition-colors hover:bg-[#D4AF37]/10"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span
                              aria-live="polite"
                              className="min-w-[28px] text-center font-sans text-sm font-bold tabular-nums text-[#F5EFE6]"
                            >
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => incrementItem(item.id)}
                              aria-label={`Add one more ${item.name}`}
                              className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#8E1E1E] text-[#F5EFE6] transition-colors hover:bg-[#A62626]"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => incrementItem(item.id)}
                            aria-label={`Add ${item.name} to order`}
                            className="inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#8E1E1E] px-4 text-xs font-bold text-[#F5EFE6] transition-colors hover:bg-[#A62626]"
                          >
                            <Plus className="h-4 w-4" />
                            <span>Add</span>
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-[#D4AF37]/20 bg-[#1D1815] p-8 text-center">
            <p className="font-display text-xl font-bold text-[#F5EFE6]">
              No dishes found matching your filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('')
                setActiveCategory('All')
                setDietFilter('all')
              }}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#8E1E1E] px-5 py-2.5 text-xs font-bold text-[#F5EFE6] hover:bg-[#A62626]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </main>

      {/* Sticky WhatsApp Checkout Bar (Rendered Exclusively on /order) */}
      <FloatingCheckoutButton />
    </div>
  )
}
