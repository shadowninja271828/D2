/**
 * Custom inline SVG + calligraphic typography emblem for ZarVera Restaurant.
 * Zero external image requests — renders crisply at any pixel density.
 */
export function ZarveraEmblem({ compact = false }) {
  return (
    <div className="flex min-w-0 items-center gap-2.5">
      {/* Minimalist Gold Chef-Hat / Cloche Emblem */}
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#12100E] shadow-[0_0_18px_rgba(212,175,55,0.16)] sm:h-11 sm:w-11">
        <svg
          aria-hidden="true"
          viewBox="0 0 40 40"
          fill="none"
          className="h-6 w-6 text-[#D4AF37] sm:h-7 sm:w-7"
        >
          {/* Minimalist chef-hat crown */}
          <path
            d="M12.5 22.5c-3 0-5-2.1-5-4.8 0-2.4 1.8-4.4 4.2-4.7 1-2.8 3.8-4.5 6.8-4.5h3c3 0 5.8 1.7 6.8 4.5 2.4.3 4.2 2.3 4.2 4.7 0 2.7-2 4.8-5 4.8h-15Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13 22.5v4.5c0 .8.7 1.5 1.5 1.5h11c.8 0 1.5-.7 1.5-1.5v-4.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          {/* Subtle cloche serving tray line */}
          <path
            d="M9.5 32h21"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeOpacity="0.8"
          />
        </svg>
      </span>

      {/* Calligraphic Serif Wordmark */}
      <div className="min-w-0 leading-none">
        <span className="block truncate font-display text-2xl font-bold italic tracking-tight text-[#D4AF37] sm:text-[1.7rem]">
          ZarVera
        </span>
        {!compact && (
          <span className="mt-0.5 block truncate text-[9px] font-bold tracking-[0.26em] text-[#D4AF37]/80 uppercase sm:text-[10px]">
            RESTAURANT
          </span>
        )}
      </div>
    </div>
  )
}
