export function TableBanner({ tableNumber, onChangeTable }) {
  if (!tableNumber) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="sticky top-16 z-30 border-b border-[#E9B44C]/45 bg-[#F4F1EA] transition-colors duration-200 dark:border-[#E9B44C]/30 dark:bg-[#231F1B] sm:top-[72px]"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-1.5 text-center text-xs font-bold text-[#2D3748] dark:text-[#F4EFE6] sm:px-6 sm:text-sm">
        <span aria-hidden="true">📍</span>
        <span>
          Ordering for{' '}
          <span className="rounded-lg bg-[#E9B44C]/35 px-2 py-0.5 text-[#2D3748] dark:bg-[#E9B44C]/25 dark:text-[#E9B44C]">
            Table {tableNumber}
          </span>
        </span>
        <span className="text-[#2D3748]/40 dark:text-[#F4EFE6]/40" aria-hidden="true">
          •
        </span>
        <button
          type="button"
          onClick={onChangeTable}
          className="inline-flex min-h-[36px] items-center rounded-lg px-2 text-xs font-bold text-[#D64045] underline underline-offset-2 transition-colors hover:bg-[#D64045]/10 dark:text-[#E9B44C]"
        >
          Change
        </button>
      </div>
    </div>
  )
}
