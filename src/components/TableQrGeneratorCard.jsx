import { Download, QrCode } from 'lucide-react'
import { QRCodeCanvas } from 'qrcode.react'
import { useMemo, useRef, useState } from 'react'
import { useCafe } from '../context/useCafe'
import { buildTableQrUrl, encodeTableCode } from '../utils/tableCode'

function drawRoundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.lineTo(x + width - radius, y)
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius)
  ctx.lineTo(x + width, y + height - radius)
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
  ctx.lineTo(x + radius, y + height)
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius)
  ctx.lineTo(x, y + radius)
  ctx.quadraticCurveTo(x, y, x + radius, y)
  ctx.closePath()
}

export function TableQrGeneratorCard({ onDownloaded }) {
  const { config } = useCafe()
  const [tableInput, setTableInput] = useState('4')
  const qrContainerRef = useRef(null)

  const cleanTable = useMemo(() => {
    const digits = String(tableInput).replace(/[^0-9]/g, '')
    if (!digits) return '1'
    const num = Math.min(30, Math.max(1, Number(digits)))
    return String(num)
  }, [tableInput])

  const encodedCode = useMemo(() => encodeTableCode(cleanTable), [cleanTable])
  const qrUrl = useMemo(() => buildTableQrUrl(cleanTable), [cleanTable])

  const handleDownloadSticker = () => {
    const sourceCanvas = qrContainerRef.current?.querySelector('canvas')
    if (!sourceCanvas) return

    const width = 600
    const height = 760
    const sticker = document.createElement('canvas')
    sticker.width = width
    sticker.height = height
    const ctx = sticker.getContext('2d')
    if (!ctx) return

    // Clean high-contrast #FBF8F3 light sticker background for dim dining lighting
    ctx.fillStyle = '#FBF8F3'
    ctx.fillRect(0, 0, width, height)

    drawRoundedRect(ctx, 28, 28, width - 56, height - 56, 32)
    ctx.fillStyle = '#FFFFFF'
    ctx.fill()
    ctx.lineWidth = 5
    ctx.strokeStyle = '#D4AF37'
    ctx.stroke()

    // Deep Crimson top bar
    drawRoundedRect(ctx, 56, 56, width - 112, 12, 6)
    ctx.fillStyle = '#8E1E1E'
    ctx.fill()

    // Restaurant Title & Subheading
    ctx.fillStyle = '#12100E'
    ctx.textAlign = 'center'
    ctx.font = 'italic bold 42px "Cormorant Garamond", Georgia, serif'
    ctx.fillText(config.business.name, width / 2, 130)

    ctx.fillStyle = '#8E1E1E'
    ctx.font = 'bold 22px "Plus Jakarta Sans", system-ui, sans-serif'
    ctx.fillText('Scan to View Menu & Order', width / 2, 172)

    // High-contrast QR box
    const qrBoxSize = 360
    const qrBoxX = (width - qrBoxSize) / 2
    const qrBoxY = 206
    drawRoundedRect(ctx, qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 24)
    ctx.fillStyle = '#FBF8F3'
    ctx.fill()
    ctx.lineWidth = 3
    ctx.strokeStyle = '#D4AF37'
    ctx.stroke()

    const qrPad = 24
    ctx.imageSmoothingEnabled = false
    ctx.drawImage(
      sourceCanvas,
      qrBoxX + qrPad,
      qrBoxY + qrPad,
      qrBoxSize - qrPad * 2,
      qrBoxSize - qrPad * 2
    )

    // Table Badge
    const pillW = 290
    const pillH = 62
    const pillX = (width - pillW) / 2
    const pillY = 598
    drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 18)
    ctx.fillStyle = '#12100E'
    ctx.fill()

    ctx.fillStyle = '#D4AF37'
    ctx.font = 'bold 34px "Cormorant Garamond", Georgia, serif'
    ctx.fillText(`Table ${cleanTable}`, width / 2, pillY + 41)

    // Footer address & hidden code
    ctx.fillStyle = '#5E544E'
    ctx.font = '600 16px "Plus Jakarta Sans", system-ui, sans-serif'
    ctx.fillText(
      `Saradapally, ${config.business.city} • Code: ${encodedCode}`,
      width / 2,
      700
    )

    const link = document.createElement('a')
    link.download = `zarvera-table-${cleanTable}-qr.png`
    link.href = sticker.toDataURL('image/png')
    link.click()

    onDownloaded?.(`Downloaded printable sticker for Table ${cleanTable}!`)
  }

  return (
    <section className="rounded-2xl border border-[#E5DBC9] bg-[#F3ECE1] p-4 dark:border-[#D4AF37]/20 dark:bg-[#1D1815] sm:p-5">
      <div className="flex items-center gap-2">
        <QrCode className="h-4 w-4 text-[#8E1E1E] dark:text-[#D4AF37]" />
        <h2 className="font-display text-xl font-bold text-[#1F1A17] dark:text-[#F5EFE6]">
          Table QR Code Generator
        </h2>
      </div>
      <p className="mt-1 text-xs text-[#5E544E] dark:text-[#B8AFA6]">
        Generate stateless ZRV table codes &amp; download high-contrast printable table
        stickers.
      </p>

      {/* Table Number Input (1–30) */}
      <div className="mt-3 flex items-center gap-2.5">
        <label
          htmlFor="admin-qr-table-num"
          className="shrink-0 text-xs font-bold text-[#1F1A17] dark:text-[#F5EFE6]"
        >
          Table # (1–30)
        </label>
        <input
          id="admin-qr-table-num"
          type="number"
          min={1}
          max={30}
          value={tableInput}
          onChange={(e) => setTableInput(e.target.value)}
          className="min-h-[44px] w-24 rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] px-3 py-2 text-center text-sm font-bold tabular-nums text-[#1F1A17] focus:border-[#D4AF37] focus:outline-none dark:border-[#D4AF37]/25 dark:bg-[#12100E] dark:text-[#F5EFE6]"
        />
        <span className="min-w-0 flex-1 truncate rounded-xl bg-[#D4AF37]/20 px-2.5 py-2 font-mono text-[11px] font-bold text-[#1F1A17] dark:text-[#D4AF37]">
          Code: {encodedCode}
        </span>
      </div>

      {/* Live QR Code Preview — Always on clean #FBF8F3 light card for reliable dim-room scanning */}
      <div className="mt-4 flex flex-col items-center rounded-xl border-2 border-[#D4AF37]/45 bg-[#FBF8F3] p-4 text-[#12100E] shadow-xs">
        <div
          ref={qrContainerRef}
          className="rounded-xl border border-[#E5DBC9] bg-white p-3 shadow-xs"
        >
          <QRCodeCanvas
            value={qrUrl}
            size={184}
            level="M"
            bgColor="#FFFFFF"
            fgColor="#12100E"
            includeMargin={false}
          />
        </div>
        <p className="mt-2.5 font-display text-lg font-bold text-[#12100E]">
          Zarvera Restaurant — Table {cleanTable}
        </p>
        <p className="mt-0.5 max-w-full truncate text-[10px] font-semibold text-[#5E544E]">
          {qrUrl}
        </p>
      </div>

      {/* Printable PNG Download Button */}
      <button
        type="button"
        onClick={handleDownloadSticker}
        className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#8E1E1E] px-4 py-2.5 text-xs font-bold text-[#F5EFE6] shadow-xs transition-colors hover:bg-[#A62626]"
      >
        <Download className="h-4 w-4 text-[#D4AF37]" />
        <span>Download Printable Table Sticker (PNG)</span>
      </button>
    </section>
  )
}
