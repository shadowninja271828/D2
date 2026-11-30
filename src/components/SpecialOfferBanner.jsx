import { AnimatePresence, motion } from 'framer-motion'
import { Check, Plus, Sparkles, X } from 'lucide-react'
import { useState } from 'react'
import { useCafe } from '../context/useCafe'

export function SpecialOfferBanner() {
  const { config, addPromoToCart, promoCartQty } = useCafe()
  const [dismissed, setDismissed] = useState(false)

  const visible = Boolean(config.specialOffer.enabled) && !dismissed
  const promoPrice = Math.max(0, Number(config.specialOffer.price) || 0)

  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.div
          key="special-offer-banner"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="overflow-hidden border-b border-[#D4AF37]/25 bg-[#1D1815] text-[#F5EFE6]"
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-1.5 px-3 py-1 text-xs sm:gap-3 sm:px-6 sm:py-1.5 sm:text-sm">
            <button
              type="button"
              onClick={addPromoToCart}
              className="group flex min-h-[44px] flex-1 flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-xl px-2 py-1 text-center font-medium transition-colors hover:bg-[#D4AF37]/10 active:bg-[#D4AF37]/15"
            >
              <span className="inline-flex items-center gap-1 rounded-full bg-[#D4AF37] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#12100E] uppercase">
                <Sparkles className="h-3 w-3 text-[#12100E]" />
                {config.specialOffer.badge || 'Royal Feast'}
              </span>
              <span className="font-medium text-[#F5EFE6]/95">
                {config.specialOffer.text}
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg bg-[#8E1E1E] px-2.5 py-0.5 text-[11px] font-bold text-[#F5EFE6] shadow-xs transition-transform group-hover:scale-105 group-hover:bg-[#A62626]">
                {promoCartQty > 0 ? (
                  <>
                    <Check className="h-3 w-3 text-[#D4AF37]" />
                    <span>In Cart ({promoCartQty})</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-3 w-3" />
                    <span>{promoPrice > 0 ? `Add ₹${promoPrice}` : 'Claim Offer'}</span>
                  </>
                )}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Dismiss offer banner"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#B8AFA6] transition-colors hover:bg-white/10 hover:text-[#F5EFE6]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
