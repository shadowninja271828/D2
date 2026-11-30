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

    // Warm Cream background
    ctx.fillStyle = '#FDFBF7'
    ctx.fillRect(0, 0, width, height)

    // Soft Paper inner card frame
    drawRoundedRect(ctx, 28, 28, width - 56, height - 56, 32)
    ctx.fillStyle = '#F4F1EA'
    ctx.fill()
    ctx.lineWidth = 5
    ctx.strokeStyle = '#E9B44C'
    ctx.stroke()

    // Top accent bar
    drawRoundedRect(ctx, 56, 56, width - 112, 12, 6)
    ctx.fillStyle = '#D64045'
    ctx.fill()

    // Cafe Title & Prompt
    ctx.fillStyle = '#2D3748'
    ctx.textAlign = 'center'
    ctx.font = 'bold 42px Quicksand, system-ui, sans-serif'
    ctx.fillText(config.business.name, width / 2, 132)

    ctx.fillStyle = '#D64045'
    ctx.font = 'bold 26px Inter, system-ui, sans-serif'
    ctx.fillText('Scan to Order', width / 2, 174)

    // Crisp white QR frame
    const qrBoxSize = 360
    const qrBoxX = (width - qrBoxSize) / 2
    const qrBoxY = 208
    drawRoundedRect(ctx, qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 24)
    ctx.fillStyle = '#FFFFFF'
    ctx.fill()
    ctx.lineWidth = 3
    ctx.strokeStyle = '#E4DDD0'
    ctx.stroke()

    // Draw crisp QR code inside frame
    const qrPad = 24
    ctx.imageSmoothingEnabled = false
    ctx.drawImage(
      sourceCanvas,
      qrBoxX + qrPad,
      qrBoxY + qrPad,
      qrBoxSize - qrPad * 2,
      qrBoxSize - qrPad * 2
    )

    // Table Number Badge
    const pillW = 260
    const pillH = 62
    const pillX = (width - pillW) / 2
    const pillY = 598
    drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 18)
    ctx.fillStyle = '#E9B44C'
    ctx.fill()

    ctx.fillStyle = '#2D3748'
    ctx.font = 'bold 34px Quicksand, system-ui, sans-serif'
    ctx.fillText(`Table ${cleanTable}`, width / 2, pillY + 42)

    // Footer tagline & hidden code
    ctx.fillStyle = '#2D3748'
    ctx.globalAlpha = 0.7
    ctx.font = '600 17px Inter, system-ui, sans-serif'
    ctx.fillText(
      `${config.business.city} • Code: ${encodedCode}`,
      width / 2,
      700
    )
    ctx.globalAlpha = 1

    const link = document.createElement('a')
    link.download = `slice-n-sip-table-${cleanTable}-qr.png`
    link.href = sticker.toDataURL('image/png')
    link.click()

    onDownloaded?.(`Downloaded printable sticker for Table ${cleanTable}!`)
  }

  return (
    <section className="rounded-2xl border border-[#EAE3D5] bg-[#F4F1EA] p-4 dark:border-[#36302A] dark:bg-[#231F1B]">
      <div className="flex items-center gap-2">
        <QrCode className="h-4 w-4 text-[#D64045] dark:text-[#EA5E63]" />
        <h3 className="font-display text-base font-bold text-[#2D3748] dark:text-[#F4EFE6]">
          Table QR Code Generator
        </h3>
      </div>
      <p className="mt-1 text-xs text-[#2D3748]/70 dark:text-[#F4EFE6]/65">
        Generate stateless hidden table QR codes &amp; download printable table stickers.
      </p>

      {/* Table Number Input (1–30) */}
      <div className="mt-3 flex items-center gap-2.5">
        <label
          htmlFor="admin-qr-table-num"
          className="shrink-0 text-xs font-bold text-[#2D3748] dark:text-[#F4EFE6]"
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
          className="min-h-[44px] w-24 rounded-xl border border-[#DFD8C8] bg-[#FDFBF7] px-3 py-2 text-center text-sm font-bold tabular-nums text-[#2D3748] focus:border-[#D64045] focus:outline-none dark:border-[#3A332C] dark:bg-[#181512] dark:text-[#F4EFE6]"
        />
        <span className="min-w-0 flex-1 truncate rounded-xl bg-[#E9B44C]/30 px-2.5 py-2 font-mono text-[11px] font-bold text-[#2D3748] dark:bg-[#E9B44C]/20 dark:text-[#E9B44C]">
          Code: {encodedCode}
        </span>
      </div>

      {/* Live QR Code Preview */}
      <div className="mt-4 flex flex-col items-center rounded-xl border border-[#E4DDD0] bg-[#FDFBF7] p-4 dark:border-[#3A332C] dark:bg-[#181512]">
        <div
          ref={qrContainerRef}
          className="rounded-xl border border-[#EAE3D5] bg-white p-3 shadow-xs"
        >
          <QRCodeCanvas
            value={qrUrl}
            size={184}
            level="M"
            bgColor="#FFFFFF"
            fgColor="#2D3748"
            includeMargin={false}
          />
        </div>
        <p className="mt-2.5 font-display text-sm font-bold text-[#2D3748] dark:text-[#F4EFE6]">
          Slice N Sip — Table {cleanTable}
        </p>
        <p className="mt-0.5 max-w-full truncate text-[10px] font-medium text-[#2D3748]/55 dark:text-[#F4EFE6]/50">
          {qrUrl}
        </p>
      </div>

      {/* Printable PNG Download Button */}
      <button
        type="button"
        onClick={handleDownloadSticker}
        className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#2D3748] px-4 py-2.5 text-xs font-bold text-[#FDFBF7] shadow-xs transition-colors hover:bg-[#1e2633] dark:bg-[#F4EFE6] dark:text-[#181512] dark:hover:bg-[#e7dfd2]"
      >
        <Download className="h-4 w-4 text-[#E9B44C] dark:text-[#D64045]" />
        <span>Download Printable Table Sticker (PNG)</span>
      </button>
    </section>
  )
}
