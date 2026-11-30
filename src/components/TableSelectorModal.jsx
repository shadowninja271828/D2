import { AnimatePresence, motion } from 'framer-motion'
import { Camera, CameraOff, Check, Hash, QrCode, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { decodeTableCode } from '../utils/tableCode'

const QUICK_TABLES = ['1', '2', '3', '4', '5', '6']

export function TableSelectorModal({
  isOpen,
  currentTable,
  onSelectTable,
  onTableUnlocked,
  onClose,
}) {
  const [manualInput, setManualInput] = useState(currentTable || '')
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
            onSelectTable(decodedTable)
            onTableUnlocked?.(decodedTable)
            onClose()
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
          'Camera permission was denied. Please enter your table number manually below.'
        )
      } else if (name === 'NO_CAMERA_API') {
        setCameraError(
          'Camera scanning is restricted in this in-app browser. Enter your table number manually below.'
        )
      } else {
        setCameraError(
          'Could not open camera on this device. Use the manual table input below.'
        )
      }
    }
  }

  const handleManualSubmit = (e) => {
    e.preventDefault()
    const clean = manualInput.trim().slice(0, 12)
    if (!clean) return
    stopScanner()
    onSelectTable(clean)
    onClose()
  }

  const handleQuickPick = (num) => {
    stopScanner()
    onSelectTable(num)
    onClose()
  }

  const handleClearTable = () => {
    stopScanner()
    onSelectTable('')
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Select Table to Order"
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Close table selector"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              stopScanner()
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
            className="relative z-10 w-full max-w-md overflow-hidden rounded-t-2xl border border-[#DFD4C0] bg-[#FBF8F3] pb-[calc(1.25rem+env(safe-area-inset-bottom))] shadow-2xl dark:border-[#352C27] dark:bg-[#171311] sm:rounded-2xl sm:pb-5"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E5DBC9] bg-[#F3ECE1] px-5 py-4 dark:border-[#352C27] dark:bg-[#221C19]">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C48B28]/30 text-[#8E2929] dark:bg-[#C48B28]/20 dark:text-[#D8A243]">
                  <QrCode className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold leading-tight text-[#1F1A17] dark:text-[#F6EFE6]">
                    Select Your Table
                  </h2>
                  <p className="text-xs text-[#5E544E] dark:text-[#B8ABA0]">
                    Scan the Zarvera table QR or enter your table number
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  stopScanner()
                  onClose()
                }}
                aria-label="Close table selector"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] text-[#1F1A17] hover:bg-[#ebe1d2] dark:border-[#3A302B] dark:bg-[#171311] dark:text-[#F6EFE6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-5 p-5">
              {/* Option A: Live QR Camera Scanner */}
              <div className="rounded-2xl border border-[#E5DBC9] bg-[#F3ECE1] p-4 dark:border-[#352C27] dark:bg-[#221C19]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold text-[#1F1A17] dark:text-[#F6EFE6]">
                    Option 1: Scan Table QR Code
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
                    className="mt-3 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#8E2929] px-4 py-3 text-sm font-bold text-[#FBF8F3] shadow-xs transition-colors hover:bg-[#752020]"
                  >
                    <Camera className="h-4 w-4" />
                    <span>Open Camera to Scan QR</span>
                  </button>
                ) : (
                  <div className="relative mt-3 overflow-hidden rounded-xl bg-black">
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

              {/* Option B: Manual Table Number Input Fallback */}
              <div className="rounded-2xl border border-[#E5DBC9] bg-[#F3ECE1] p-4 dark:border-[#352C27] dark:bg-[#221C19]">
                <label
                  htmlFor="manual-table-input"
                  className="block font-display text-sm font-bold text-[#1F1A17] dark:text-[#F6EFE6]"
                >
                  Option 2: Enter Table Number
                </label>

                <form onSubmit={handleManualSubmit} className="mt-2.5 flex gap-2">
                  <div className="relative flex-1">
                    <Hash className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[#5E544E] dark:text-[#B8ABA0]" />
                    <input
                      id="manual-table-input"
                      type="text"
                      inputMode="numeric"
                      maxLength={12}
                      value={manualInput}
                      onChange={(e) => setManualInput(e.target.value)}
                      placeholder="e.g. 4"
                      className="min-h-[44px] w-full rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] py-2.5 pl-9 pr-3 text-sm font-bold text-[#1F1A17] focus:border-[#8E2929] focus:outline-none dark:border-[#3A302B] dark:bg-[#171311] dark:text-[#F6EFE6]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#1F1A17] px-4 py-2.5 text-xs font-bold text-[#FBF8F3] transition-colors hover:bg-[#2d2521] dark:bg-[#F3ECE1] dark:text-[#1F1A17]"
                  >
                    <Check className="h-4 w-4 text-[#C48B28] dark:text-[#8E2929]" />
                    <span>Confirm</span>
                  </button>
                </form>

                {/* Quick Table Chips */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {QUICK_TABLES.map((num) => {
                    const isSelected = currentTable === num
                    return (
                      <button
                        key={num}
                        type="button"
                        onClick={() => handleQuickPick(num)}
                        className={`inline-flex h-11 min-w-[44px] flex-1 items-center justify-center rounded-xl border text-xs font-bold transition-colors ${
                          isSelected
                            ? 'border-[#8E2929] bg-[#8E2929] text-[#FBF8F3]'
                            : 'border-[#DFD4C0] bg-[#FBF8F3] text-[#1F1A17] hover:border-[#C48B28] dark:border-[#3A302B] dark:bg-[#171311] dark:text-[#F6EFE6]'
                        }`}
                      >
                        T{num}
                      </button>
                    )
                  })}
                </div>
              </div>

              {currentTable && (
                <button
                  type="button"
                  onClick={handleClearTable}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-[#DFD4C0] bg-transparent px-4 py-2.5 text-xs font-semibold text-[#5E544E] hover:border-[#8E2929] hover:text-[#8E2929] dark:border-[#3A302B] dark:text-[#B8ABA0] dark:hover:text-[#D8A243]"
                >
                  Switch to Home Delivery / Takeaway instead
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
