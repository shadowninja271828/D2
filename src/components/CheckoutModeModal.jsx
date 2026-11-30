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
  const [selectedMode, setSelectedMode] = useState('table')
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
              'Invalid table QR code. Please scan a Zarvera Restaurant table QR or enter your table number below.'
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
            className="fixed inset-0 bg-[#1F1A17]/55 dark:bg-black/75"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative z-10 flex max-h-[92dvh] w-full max-w-md flex-col overflow-hidden rounded-t-2xl border border-[#DFD4C0] bg-[#FBF8F3] shadow-2xl dark:border-[#D4AF37]/25 dark:bg-[#12100E] sm:rounded-2xl"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-[#E5DBC9] bg-[#F3ECE1] px-5 py-4 dark:border-[#D4AF37]/20 dark:bg-[#1D1815]">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#8E1E1E] text-[#D4AF37]">
                  <ShoppingBag className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-bold leading-tight text-[#1F1A17] dark:text-[#F5EFE6]">
                    Your Order &amp; Checkout
                  </h2>
                  <p className="text-xs font-semibold text-[#8E1E1E] dark:text-[#D4AF37]">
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
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] text-[#1F1A17] hover:bg-[#ebe1d2] dark:border-[#D4AF37]/25 dark:bg-[#12100E] dark:text-[#F5EFE6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-5 overflow-y-auto p-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:pb-5">
              {totalCount === 0 ? (
                <div className="rounded-2xl border border-[#E5DBC9] bg-[#F3ECE1] p-6 text-center dark:border-[#352C27] dark:bg-[#221C19]">
                  <p className="font-display text-base font-bold text-[#1F1A17] dark:text-[#F6EFE6]">
                    Your cart is empty
                  </p>
                  <p className="mt-1 text-xs text-[#5E544E] dark:text-[#B8ABA0]">
                    Add your favorite dishes from the menu to place an order.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#8E2929] px-5 text-xs font-bold text-[#FBF8F3]"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                <>
                  {/* SECTION 1: Editable Cart Items */}
                  <section className="rounded-2xl border border-[#E5DBC9] bg-[#F3ECE1] p-4 dark:border-[#352C27] dark:bg-[#221C19]">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-sm font-bold text-[#1F1A17] dark:text-[#F6EFE6]">
                        Review &amp; Edit Items
                      </h3>
                      <button
                        type="button"
                        onClick={onClearCart}
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2 text-[11px] font-bold text-[#8E2929] hover:bg-[#8E2929]/10 dark:text-[#E06464]"
                      >
                        <Trash2 className="h-3 w-3" />
                        <span>Clear</span>
                      </button>
                    </div>

                    <div className="mt-3 divide-y divide-[#E2D7C5] dark:divide-[#352C27]">
                      {cartItems.map(({ item, quantity }) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-2.5 py-2.5 first:pt-0 last:pb-0"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-display text-sm font-bold text-[#1F1A17] dark:text-[#F6EFE6]">
                              {item.name}
                            </p>
                            <p className="text-xs font-semibold tabular-nums text-[#5E544E] dark:text-[#B8ABA0]">
                              {item.price > 0
                                ? `₹${item.price} × ${quantity} = ₹${item.price * quantity}`
                                : 'Complimentary Offer'}
                            </p>
                          </div>

                          <div className="inline-flex shrink-0 items-center rounded-xl border border-[#8E2929]/30 bg-[#FBF8F3] p-0.5 dark:border-[#B83B3B]/40 dark:bg-[#171311]">
                            <button
                              type="button"
                              onClick={() => onDecrementItem(item.id)}
                              aria-label={`Remove one ${item.name}`}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#8E2929] hover:bg-[#8E2929]/10 dark:text-[#E06464]"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className="min-w-[24px] text-center font-sans text-xs font-bold tabular-nums text-[#1F1A17] dark:text-[#F6EFE6]">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onIncrementItem(item.id)}
                              aria-label={`Add one more ${item.name}`}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#8E2929] text-[#FBF8F3] hover:bg-[#752020]"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-[#E2D7C5] pt-3 dark:border-[#352C27]">
                      <span className="font-display text-sm font-bold text-[#1F1A17] dark:text-[#F6EFE6]">
                        Total Payable
                      </span>
                      <span className="font-sans text-lg font-bold tabular-nums text-[#8E2929] dark:text-[#D8A243]">
                        ₹{totalPrice}
                      </span>
                    </div>
                  </section>

                  {/* SECTION 2: Order Method (Table / Home) */}
                  {showLockedTableDirect ? (
                    <div className="space-y-3 rounded-2xl border border-[#C48B28]/55 bg-[#C48B28]/15 p-4 dark:border-[#C48B28]/35 dark:bg-[#C48B28]/12">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-[#1F1A17] dark:text-[#F6EFE6]">
                          📍 Ordering for Table {currentTable}
                        </span>
                        <button
                          type="button"
                          onClick={() => setChangingTable(true)}
                          className="inline-flex min-h-[36px] items-center rounded-lg px-2.5 text-xs font-bold text-[#8E2929] underline underline-offset-2 dark:text-[#D8A243]"
                        >
                          Change / Home
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onConfirmTableOrder(currentTable)}
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#8E2929] px-5 py-3 text-sm font-bold text-[#FBF8F3] shadow-xs transition-colors hover:bg-[#752020]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Send Order on WhatsApp • ₹{totalPrice}</span>
                      </button>
                    </div>
                  ) : (
                    <div>
                      <p className="mb-2.5 font-display text-sm font-bold text-[#1F1A17] dark:text-[#F6EFE6]">
                        Choose Order Method
                      </p>

                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setSelectedMode('table')}
                          className={`flex min-h-[68px] flex-col items-center justify-center gap-1 rounded-2xl border-2 px-3 py-3 text-center transition-all ${
                            selectedMode === 'table'
                              ? 'border-[#8E2929] bg-[#C48B28]/20 text-[#1F1A17] dark:border-[#D8A243] dark:bg-[#C48B28]/20 dark:text-[#F6EFE6]'
                              : 'border-[#E2D7C5] bg-[#F3ECE1] text-[#5E544E] dark:border-[#352C27] dark:bg-[#221C19] dark:text-[#B8ABA0]'
                          }`}
                        >
                          <QrCode className="h-5 w-5 text-[#8E2929] dark:text-[#D8A243]" />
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
                              ? 'border-[#8E2929] bg-[#8E2929]/12 text-[#1F1A17] dark:border-[#D8A243] dark:bg-[#8E2929]/25 dark:text-[#F6EFE6]'
                              : 'border-[#E2D7C5] bg-[#F3ECE1] text-[#5E544E] dark:border-[#352C27] dark:bg-[#221C19] dark:text-[#B8ABA0]'
                          }`}
                        >
                          <Home className="h-5 w-5 text-[#8E2929] dark:text-[#D8A243]" />
                          <span className="font-display text-xs font-bold sm:text-sm">
                            Order at Home
                          </span>
                          <span className="text-[10px] font-medium opacity-75">
                            Delivery / Takeaway
                          </span>
                        </button>
                      </div>

                      {selectedMode === 'table' ? (
                        <div className="mt-4 space-y-4">
                          <div className="rounded-2xl border border-[#E5DBC9] bg-[#F3ECE1] p-4 dark:border-[#352C27] dark:bg-[#221C19]">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display text-sm font-bold text-[#1F1A17] dark:text-[#F6EFE6]">
                                Scan Table QR Code
                              </span>
                              {scannerActive && (
                                <button
                                  type="button"
                                  onClick={stopScanner}
                                  className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-[#1F1A17]/10 px-2.5 text-xs font-semibold text-[#1F1A17] dark:bg-[#F6EFE6]/10 dark:text-[#F6EFE6]"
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
                                className="mt-2.5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#C48B28] px-4 py-2.5 text-sm font-bold text-[#1F1A17] shadow-xs hover:bg-[#b07b20]"
                              >
                                <Camera className="h-4 w-4 text-[#1F1A17]" />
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
                                className="mt-2.5 rounded-xl border border-[#C48B28]/60 bg-[#C48B28]/20 px-3 py-2 text-xs font-semibold text-[#1F1A17] dark:text-[#D8A243]"
                              >
                                {invalidQrNotice}
                              </p>
                            )}

                            {cameraError && (
                              <p className="mt-2.5 rounded-xl border border-[#8E2929]/30 bg-[#8E2929]/10 px-3 py-2 text-xs font-medium text-[#8E2929] dark:text-[#E06464]">
                                {cameraError}
                              </p>
                            )}
                          </div>

                          <div className="rounded-2xl border border-[#E5DBC9] bg-[#F3ECE1] p-4 dark:border-[#352C27] dark:bg-[#221C19]">
                            <label
                              htmlFor="checkout-table-input"
                              className="block font-display text-sm font-bold text-[#1F1A17] dark:text-[#F6EFE6]"
                            >
                              Or Enter Table Number
                            </label>
                            <form onSubmit={handleTableSubmit} className="mt-2.5 flex gap-2">
                              <div className="relative flex-1">
                                <Hash className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[#5E544E] dark:text-[#B8ABA0]" />
                                <input
                                  id="checkout-table-input"
                                  type="text"
                                  inputMode="numeric"
                                  maxLength={12}
                                  value={tableInput}
                                  onChange={(e) => setTableInput(e.target.value)}
                                  placeholder="e.g. 4"
                                  className="min-h-[44px] w-full rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] py-2.5 pl-9 pr-3 text-sm font-bold text-[#1F1A17] focus:border-[#8E2929] focus:outline-none dark:border-[#3A302B] dark:bg-[#171311] dark:text-[#F6EFE6]"
                                />
                              </div>
                              <button
                                type="submit"
                                disabled={!tableInput.trim()}
                                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#8E2929] px-4 py-2.5 text-xs font-bold text-[#FBF8F3] transition-colors hover:bg-[#752020] disabled:opacity-45"
                              >
                                <Check className="h-4 w-4" />
                                <span>Order</span>
                              </button>
                            </form>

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
                                  className="inline-flex h-11 min-w-[44px] flex-1 items-center justify-center rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] text-xs font-bold text-[#1F1A17] transition-colors hover:border-[#8E2929] hover:bg-[#8E2929] hover:text-[#FBF8F3] dark:border-[#3A302B] dark:bg-[#171311] dark:text-[#F6EFE6]"
                                >
                                  T{num}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <form
                          onSubmit={handleHomeSubmit}
                          className="mt-4 space-y-3 rounded-2xl border border-[#E5DBC9] bg-[#F3ECE1] p-4 dark:border-[#352C27] dark:bg-[#221C19]"
                        >
                          <div>
                            <label
                              htmlFor="checkout-home-address"
                              className="block font-display text-sm font-bold text-[#1F1A17] dark:text-[#F6EFE6]"
                            >
                              Delivery Address or Pickup Note (Optional)
                            </label>
                            <p className="mt-0.5 text-xs text-[#5E544E] dark:text-[#B8ABA0]">
                              Share your Tarkeshwar address/landmark or leave blank for
                              takeaway pickup.
                            </p>
                            <textarea
                              id="checkout-home-address"
                              rows={2}
                              value={homeAddress}
                              onChange={(e) => setHomeAddress(e.target.value)}
                              placeholder="e.g. Saradapally, Near New Busstand..."
                              className="mt-2 w-full rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] px-3 py-2.5 text-sm text-[#1F1A17] focus:border-[#8E2929] focus:outline-none dark:border-[#3A302B] dark:bg-[#171311] dark:text-[#F6EFE6]"
                            />
                          </div>

                          <button
                            type="submit"
                            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#8E2929] px-5 py-3 text-sm font-bold text-[#FBF8F3] shadow-xs transition-colors hover:bg-[#752020]"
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
