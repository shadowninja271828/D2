import { AnimatePresence, motion } from 'framer-motion'
import {
  Camera,
  CameraOff,
  Check,
  Hash,
  Home,
  MessageCircle,
  QrCode,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { decodeTableCode } from '../utils/tableCode'

const QUICK_TABLES = ['1', '2', '3', '4', '5', '6']

export function CheckoutModeModal({
  isOpen,
  totalCount,
  totalPrice,
  onConfirmTableOrder,
  onConfirmHomeOrder,
  onClose,
}) {
  const [selectedMode, setSelectedMode] = useState('table') // 'table' | 'home'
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
    onConfirmTableOrder(clean)
  }

  const handleHomeSubmit = (e) => {
    e.preventDefault()
    stopScanner()
    onConfirmHomeOrder(homeAddress.trim())
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Choose how to place your order"
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Close checkout options"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              stopScanner()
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
            className="relative z-10 max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-t-2xl border border-[#E4DDD0] bg-[#FDFBF7] pb-[calc(1.25rem+env(safe-area-inset-bottom))] shadow-2xl dark:border-[#36302A] dark:bg-[#181512] sm:rounded-2xl sm:pb-5"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#EAE3D5] bg-[#F4F1EA] px-5 py-4 dark:border-[#36302A] dark:bg-[#231F1B]">
              <div>
                <h2 className="font-display text-lg font-bold leading-tight text-[#2D3748] dark:text-[#F4EFE6]">
                  How are you ordering?
                </h2>
                <p className="mt-0.5 text-xs font-semibold text-[#D64045] dark:text-[#E9B44C]">
                  {totalCount} {totalCount === 1 ? 'item' : 'items'} • ₹{totalPrice}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  stopScanner()
                  onClose()
                }}
                aria-label="Close checkout options"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2DBCC] bg-[#FDFBF7] text-[#2D3748] hover:bg-[#ebe5d8] dark:border-[#3A332C] dark:bg-[#181512] dark:text-[#F4EFE6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Mode Switcher Tabs (2 Islands) */}
            <div className="p-5">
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
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
