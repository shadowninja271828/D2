export function TableBanner({ tableNumber, onChangeTable }) {
  if (!tableNumber) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="sticky top-16 z-30 border-b border-[#C48B28]/40 bg-[#F3ECE1] transition-colors duration-200 dark:border-[#C48B28]/30 dark:bg-[#221C19] sm:top-[74px]"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-1.5 text-center text-xs font-bold text-[#1F1A17] dark:text-[#F6EFE6] sm:px-6 sm:text-sm">
        <span aria-hidden="true">📍</span>
        <span>
          Ordering for{' '}
          <span className="rounded-lg bg-[#C48B28]/25 px-2 py-0.5 text-[#1F1A17] dark:bg-[#C48B28]/25 dark:text-[#D8A243]">
            Table {tableNumber}
          </span>
        </span>
        <span className="text-[#5E544E]/45 dark:text-[#B8ABA0]/40" aria-hidden="true">
          •
        </span>
        <button
          type="button"
          onClick={onChangeTable}
          className="inline-flex min-h-[36px] items-center rounded-lg px-2 text-xs font-bold text-[#8E2929] underline underline-offset-2 transition-colors hover:bg-[#8E2929]/10 dark:text-[#D8A243]"
        >
          Change
        </button>
      </div>
    </div>
  )
}
