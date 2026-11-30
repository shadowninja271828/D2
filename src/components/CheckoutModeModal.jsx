import { AnimatePresence, motion } from 'framer-motion'
import {
  Camera,
  CameraOff,
  Check,
  Hash,
  Home,
  MessageCircle,
  Minus,
  Plus,
  QrCode,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { decodeTableCode } from '../utils/tableCode'

const QUICK_TABLES = ['1', '2', '3', '4', '5', '6']

export function CheckoutModeModal({
  isOpen,
  cartItems,
  totalCount,
  totalPrice,
  currentTable,
  onIncrementItem,
  onDecrementItem,
  onClearCart,
  onConfirmTableOrder,
  onConfirmHomeOrder,
  onClose,
}) {
  const [selectedMode, setSelectedMode] = useState('table') // 'table' | 'home'
  const [changingTable, setChangingTable] = useState(false)
  const [tableInput, setTableInput] = useState('')
  const [homeAddress, setHomeAddress] = useState('')
  const [scannerActive, setScannerActive] = useState(false)
  const [scannerLoading, setScannerLoading] = useState(false)
  const [cameraError, setCameraError] = useState('')
  const [invalidQrNotice, setInvalidQrNotice] = useState('')

  const videoRef = useRef(null)
  const scannerRef = useRef(null)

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
    if (!isOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        stopScanner()
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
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
  }, [isOpen, onClose])

  const startQrScanner = async () => {
    setCameraError('')
    setInvalidQrNotice('')
    setScannerLoading(true)
    setScannerActive(true)

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('NO_CAMERA_API')
      }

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
            setChangingTable(false)
            onConfirmTableOrder(decodedTable)
          } else {
            setInvalidQrNotice(
              'Invalid table QR code. Please scan a Slice N Sip table QR or enter your table number below.'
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
          'Camera permission denied. Enter your table number manually below.'
        )
      } else if (name === 'NO_CAMERA_API') {
        setCameraError(
          'Camera is restricted in this browser. Enter your table number below.'
        )
      } else {
        setCameraError(
          'Could not open camera on this device. Enter your table number below.'
        )
      }
    }
  }

  const handleTableSubmit = (e) => {
    e.preventDefault()
    const clean = tableInput.trim().slice(0, 12)
    if (!clean) return
    stopScanner()
    setChangingTable(false)
    onConfirmTableOrder(clean)
  }

  const handleHomeSubmit = (e) => {
    e.preventDefault()
    stopScanner()
    setChangingTable(false)
    onConfirmHomeOrder(homeAddress.trim())
  }

  const showLockedTableDirect = Boolean(currentTable) && !changingTable

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Review your cart and choose order method"
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Close cart and checkout"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              stopScanner()
              setChangingTable(false)
              onClose()
            }}
            className="fixed inset-0 bg-[#2D3748]/50 dark:bg-black/70"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative z-10 flex max-h-[92dvh] w-full max-w-md flex-col overflow-hidden rounded-t-2xl border border-[#E4DDD0] bg-[#FDFBF7] shadow-2xl dark:border-[#36302A] dark:bg-[#181512] sm:rounded-2xl"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-[#EAE3D5] bg-[#F4F1EA] px-5 py-4 dark:border-[#36302A] dark:bg-[#231F1B]">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D64045] text-[#FDFBF7]">
                  <ShoppingBag className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold leading-tight text-[#2D3748] dark:text-[#F4EFE6]">
                    Your Cart &amp; Checkout
                  </h2>
                  <p className="text-xs font-semibold text-[#D64045] dark:text-[#E9B44C]">
                    {totalCount} {totalCount === 1 ? 'item' : 'items'} • ₹{totalPrice}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  stopScanner()
                  setChangingTable(false)
                  onClose()
                }}
                aria-label="Close cart and checkout"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2DBCC] bg-[#FDFBF7] text-[#2D3748] hover:bg-[#ebe5d8] dark:border-[#3A332C] dark:bg-[#181512] dark:text-[#F4EFE6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-5 overflow-y-auto p-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:pb-5">
              {totalCount === 0 ? (
                <div className="rounded-2xl border border-[#EAE3D5] bg-[#F4F1EA] p-6 text-center dark:border-[#36302A] dark:bg-[#231F1B]">
                  <p className="font-display text-base font-bold text-[#2D3748] dark:text-[#F4EFE6]">
                    Your cart is empty
                  </p>
                  <p className="mt-1 text-xs text-[#2D3748]/70 dark:text-[#F4EFE6]/65">
                    Add your favorite dishes from the menu to place an order.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#D64045] px-5 text-xs font-bold text-[#FDFBF7]"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                <>
                  {/* SECTION 1: Editable Cart Items */}
                  <section className="rounded-2xl border border-[#EAE3D5] bg-[#F4F1EA] p-4 dark:border-[#36302A] dark:bg-[#231F1B]">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-sm font-bold text-[#2D3748] dark:text-[#F4EFE6]">
                        Review &amp; Edit Items
                      </h3>
                      <button
                        type="button"
                        onClick={onClearCart}
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2 text-[11px] font-bold text-[#D64045] hover:bg-[#D64045]/10 dark:text-[#EA5E63]"
                      >
                        <Trash2 className="h-3 w-3" />
                        <span>Clear</span>
                      </button>
                    </div>

                    <div className="mt-3 divide-y divide-[#E4DDD0] dark:divide-[#36302A]">
                      {cartItems.map(({ item, quantity }) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-2.5 py-2.5 first:pt-0 last:pb-0"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-display text-sm font-bold text-[#2D3748] dark:text-[#F4EFE6]">
                              {item.name}
                            </p>
                            <p className="text-xs font-semibold tabular-nums text-[#2D3748]/65 dark:text-[#F4EFE6]/60">
                              {item.price > 0
                                ? `₹${item.price} × ${quantity} = ₹${item.price * quantity}`
                                : 'Promo Freebie'}
                            </p>
                          </div>

                          <div className="inline-flex shrink-0 items-center rounded-xl border border-[#D64045]/30 bg-[#FDFBF7] p-0.5 dark:border-[#D64045]/40 dark:bg-[#181512]">
                            <button
                              type="button"
                              onClick={() => onDecrementItem(item.id)}
                              aria-label={`Remove one ${item.name}`}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#D64045] hover:bg-[#D64045]/10 dark:text-[#EA5E63]"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className="min-w-[24px] text-center font-sans text-xs font-bold tabular-nums text-[#2D3748] dark:text-[#F4EFE6]">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onIncrementItem(item.id)}
                              aria-label={`Add one more ${item.name}`}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#D64045] text-[#FDFBF7] hover:bg-[#c1353a]"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-[#E4DDD0] pt-3 dark:border-[#36302A]">
                      <span className="font-display text-sm font-bold text-[#2D3748] dark:text-[#F4EFE6]">
                        Total Payable
                      </span>
                      <span className="font-sans text-lg font-bold tabular-nums text-[#D64045] dark:text-[#E9B44C]">
                        ₹{totalPrice}
                      </span>
                    </div>
                  </section>

                  {/* SECTION 2: Order Method (Table / Home) */}
                  {showLockedTableDirect ? (
                    <div className="space-y-3 rounded-2xl border border-[#E9B44C]/60 bg-[#E9B44C]/20 p-4 dark:border-[#E9B44C]/35 dark:bg-[#E9B44C]/12">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-[#2D3748] dark:text-[#F4EFE6]">
                          📍 Ordering for Table {currentTable}
                        </span>
                        <button
                          type="button"
                          onClick={() => setChangingTable(true)}
                          className="inline-flex min-h-[36px] items-center rounded-lg px-2.5 text-xs font-bold text-[#D64045] underline underline-offset-2 dark:text-[#E9B44C]"
                        >
                          Change / Home
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onConfirmTableOrder(currentTable)}
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#D64045] px-5 py-3 text-sm font-bold text-[#FDFBF7] shadow-xs transition-colors hover:bg-[#c1353a]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Send Order on WhatsApp • ₹{totalPrice}</span>
                      </button>
                    </div>
                  ) : (
                    <div>
                      <p className="mb-2.5 font-display text-sm font-bold text-[#2D3748] dark:text-[#F4EFE6]">
                        Choose Order Method
                      </p>

                      {/* Mode Switcher Tabs (2 Islands) */}
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setSelectedMode('table')}
                          className={`flex min-h-[68px] flex-col items-center justify-center gap-1 rounded-2xl border-2 px-3 py-3 text-center transition-all ${
                            selectedMode === 'table'
                              ? 'border-[#D64045] bg-[#E9B44C]/30 text-[#2D3748] dark:border-[#E9B44C] dark:bg-[#E9B44C]/20 dark:text-[#F4EFE6]'
                              : 'border-[#E6DFD1] bg-[#F4F1EA] text-[#2D3748]/75 dark:border-[#36302A] dark:bg-[#231F1B] dark:text-[#F4EFE6]/70'
                          }`}
                        >
                          <QrCode className="h-5 w-5 text-[#D64045] dark:text-[#E9B44C]" />
                          <span className="font-display text-xs font-bold sm:text-sm">
                            At a Table
                          </span>
                          <span className="text-[10px] font-medium opacity-75">
                            Scan QR or Table #
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            stopScanner()
                            setSelectedMode('home')
                          }}
                          className={`flex min-h-[68px] flex-col items-center justify-center gap-1 rounded-2xl border-2 px-3 py-3 text-center transition-all ${
                            selectedMode === 'home'
                              ? 'border-[#D64045] bg-[#D64045]/12 text-[#2D3748] dark:border-[#EA5E63] dark:bg-[#D64045]/20 dark:text-[#F4EFE6]'
                              : 'border-[#E6DFD1] bg-[#F4F1EA] text-[#2D3748]/75 dark:border-[#36302A] dark:bg-[#231F1B] dark:text-[#F4EFE6]/70'
                          }`}
                        >
                          <Home className="h-5 w-5 text-[#D64045] dark:text-[#EA5E63]" />
                          <span className="font-display text-xs font-bold sm:text-sm">
                            Order at Home
                          </span>
                          <span className="text-[10px] font-medium opacity-75">
                            Delivery / Takeaway
                          </span>
                        </button>
                      </div>

                      {/* Option 1 Panel: Dine-In (Scan QR or Enter Table Number) */}
                      {selectedMode === 'table' ? (
                        <div className="mt-4 space-y-4">
                          {/* Live QR Scanner */}
                          <div className="rounded-2xl border border-[#EAE3D5] bg-[#F4F1EA] p-4 dark:border-[#36302A] dark:bg-[#231F1B]">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display text-sm font-bold text-[#2D3748] dark:text-[#F4EFE6]">
                                Scan Table QR Code
                              </span>
                              {scannerActive && (
                                <button
                                  type="button"
                                  onClick={stopScanner}
                                  className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-[#2D3748]/10 px-2.5 text-xs font-semibold text-[#2D3748] dark:bg-[#F4EFE6]/10 dark:text-[#F4EFE6]"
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
                                className="mt-2.5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#E9B44C] px-4 py-2.5 text-sm font-bold text-[#2D3748] shadow-xs hover:bg-[#dfa73a]"
                              >
                                <Camera className="h-4 w-4 text-[#D64045]" />
                                <span>Scan QR &amp; Send on WhatsApp</span>
                              </button>
                            ) : (
                              <div className="relative mt-2.5 overflow-hidden rounded-xl bg-black">
                                <video
                                  ref={videoRef}
                                  playsInline
                                  muted
                                  className="aspect-[4/3] w-full object-cover"
                                />
                                {scannerLoading && (
                                  <div className="absolute inset-0 flex items-center justify-center bg-black/60 text-xs font-semibold text-white">
                                    Starting camera…
                                  </div>
                                )}
                              </div>
                            )}

                            {invalidQrNotice && (
                              <p
                                role="alert"
                                className="mt-2.5 rounded-xl border border-[#E9B44C]/60 bg-[#E9B44C]/20 px-3 py-2 text-xs font-semibold text-[#2D3748] dark:text-[#E9B44C]"
                              >
                                {invalidQrNotice}
                              </p>
                            )}

                            {cameraError && (
                              <p className="mt-2.5 rounded-xl border border-[#D64045]/30 bg-[#D64045]/10 px-3 py-2 text-xs font-medium text-[#D64045] dark:text-[#FC8181]">
                                {cameraError}
                              </p>
                            )}
                          </div>

                          {/* Manual Table Number Entry */}
                          <div className="rounded-2xl border border-[#EAE3D5] bg-[#F4F1EA] p-4 dark:border-[#36302A] dark:bg-[#231F1B]">
                            <label
                              htmlFor="checkout-table-input"
                              className="block font-display text-sm font-bold text-[#2D3748] dark:text-[#F4EFE6]"
                            >
                              Or Enter Table Number
                            </label>
                            <form onSubmit={handleTableSubmit} className="mt-2.5 flex gap-2">
                              <div className="relative flex-1">
                                <Hash className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[#2D3748]/50 dark:text-[#F4EFE6]/50" />
                                <input
                                  id="checkout-table-input"
                                  type="text"
                                  inputMode="numeric"
                                  maxLength={12}
                                  value={tableInput}
                                  onChange={(e) => setTableInput(e.target.value)}
                                  placeholder="e.g. 4"
                                  className="min-h-[44px] w-full rounded-xl border border-[#DFD8C8] bg-[#FDFBF7] py-2.5 pl-9 pr-3 text-sm font-bold text-[#2D3748] focus:border-[#D64045] focus:outline-none dark:border-[#3A332C] dark:bg-[#181512] dark:text-[#F4EFE6]"
                                />
                              </div>
                              <button
                                type="submit"
                                disabled={!tableInput.trim()}
                                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#D64045] px-4 py-2.5 text-xs font-bold text-[#FDFBF7] transition-colors hover:bg-[#c1353a] disabled:opacity-45"
                              >
                                <Check className="h-4 w-4" />
                                <span>Order</span>
                              </button>
                            </form>

                            {/* Quick Tap Table Chips */}
                            <div className="mt-3 flex flex-wrap gap-2">
                              {QUICK_TABLES.map((num) => (
                                <button
                                  key={num}
                                  type="button"
                                  onClick={() => {
                                    stopScanner()
                                    setChangingTable(false)
                                    onConfirmTableOrder(num)
                                  }}
                                  className="inline-flex h-11 min-w-[44px] flex-1 items-center justify-center rounded-xl border border-[#E2DBCC] bg-[#FDFBF7] text-xs font-bold text-[#2D3748] transition-colors hover:border-[#D64045] hover:bg-[#D64045] hover:text-[#FDFBF7] dark:border-[#3A332C] dark:bg-[#181512] dark:text-[#F4EFE6]"
                                >
                                  T{num}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      ) : (
                        /* Option 2 Panel: Order at Home (Delivery / Takeaway) */
                        <form
                          onSubmit={handleHomeSubmit}
                          className="mt-4 space-y-3 rounded-2xl border border-[#EAE3D5] bg-[#F4F1EA] p-4 dark:border-[#36302A] dark:bg-[#231F1B]"
                        >
                          <div>
                            <label
                              htmlFor="checkout-home-address"
                              className="block font-display text-sm font-bold text-[#2D3748] dark:text-[#F4EFE6]"
                            >
                              Delivery Address or Pickup Note (Optional)
                            </label>
                            <p className="mt-0.5 text-xs text-[#2D3748]/65 dark:text-[#F4EFE6]/60">
                              Share your Tarakeswar landmark/address or leave blank for quick
                              pickup.
                            </p>
                            <textarea
                              id="checkout-home-address"
                              rows={2}
                              value={homeAddress}
                              onChange={(e) => setHomeAddress(e.target.value)}
                              placeholder="e.g. Near Tarakeswar Station Road, House #12..."
                              className="mt-2 w-full rounded-xl border border-[#DFD8C8] bg-[#FDFBF7] px-3 py-2.5 text-sm text-[#2D3748] focus:border-[#D64045] focus:outline-none dark:border-[#3A332C] dark:bg-[#181512] dark:text-[#F4EFE6]"
                            />
                          </div>

                          <button
                            type="submit"
                            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#D64045] px-5 py-3 text-sm font-bold text-[#FDFBF7] shadow-xs transition-colors hover:bg-[#c1353a]"
                          >
                            <MessageCircle className="h-4 w-4" />
                            <span>Continue to WhatsApp • ₹{totalPrice}</span>
                          </button>
                        </form>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
