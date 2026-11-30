export function TableBanner({ tableNumber, onChangeTable }) {
  if (!tableNumber) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="sticky top-16 z-30 border-b border-[#D4AF37]/30 bg-[#F3ECE1] transition-colors duration-200 dark:bg-[#1D1815] sm:top-[74px]"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-1.5 text-center text-xs font-bold text-[#1F1A17] dark:text-[#F5EFE6] sm:px-6 sm:text-sm">
        <span aria-hidden="true">📍</span>
        <span>
          Ordering for{' '}
          <span className="rounded-lg bg-[#D4AF37]/20 px-2 py-0.5 text-[#1F1A17] dark:text-[#D4AF37]">
            Table {tableNumber}
          </span>
        </span>
        <span className="text-[#5E544E]/45 dark:text-[#B8AFA6]/40" aria-hidden="true">
          •
        </span>
        <button
          type="button"
          onClick={onChangeTable}
          className="inline-flex min-h-[36px] items-center rounded-lg px-2 text-xs font-bold text-[#8E1E1E] underline underline-offset-2 transition-colors hover:bg-[#D4AF37]/10 dark:text-[#D4AF37]"
        >
          Change
        </button>
      </div>
    </div>
  )
}
