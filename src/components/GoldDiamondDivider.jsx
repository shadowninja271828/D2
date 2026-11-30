/**
 * Minimalist antique-gold diamond ornament divider (——— ◇ ◇ ◇ ———)
 * echoing classic fine-dining editorial typography.
 */
export function GoldDiamondDivider({ className = '', align = 'center' }) {
  const justifyClass =
    align === 'left' ? 'justify-start' : 'justify-center'

  return (
    <div
      aria-hidden="true"
      className={`flex items-center gap-2 ${justifyClass} ${className}`}
    >
      <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#D4AF37]/70 sm:w-12" />
      <span className="h-1.5 w-1.5 rotate-45 border border-[#E4C590]/80" />
      <span className="h-2 w-2 rotate-45 border border-[#D4AF37] bg-[#D4AF37]/25" />
      <span className="h-1.5 w-1.5 rotate-45 border border-[#E4C590]/80" />
      <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#D4AF37]/70 sm:w-12" />
    </div>
  )
}
