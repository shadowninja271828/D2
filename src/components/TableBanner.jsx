export function TableBanner({ tableNumber }) {
  if (!tableNumber) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="sticky top-16 z-30 border-b border-[#E9B44C]/45 bg-[#F4F1EA]/95 backdrop-blur-sm transition-colors duration-200 dark:border-[#E9B44C]/30 dark:bg-[#231F1B]/95 sm:top-[72px]"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-2 text-center text-xs font-bold text-[#2D3748] dark:text-[#F4EFE6] sm:px-6 sm:text-sm">
        <span aria-hidden="true">📍</span>
        <span>
          Ordering for{' '}
          <span className="rounded-lg bg-[#E9B44C]/35 px-2 py-0.5 text-[#2D3748] dark:bg-[#E9B44C]/25 dark:text-[#E9B44C]">
            Table {tableNumber}
          </span>
        </span>
      </div>
    </div>
  )
}
