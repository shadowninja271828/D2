import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles, X } from 'lucide-react'
import { useState } from 'react'
import { useRestaurant } from '../context/useRestaurant'

export function SpecialOfferBanner() {
  const { config } = useRestaurant()
  const [dismissed, setDismissed] = useState(false)

  const visible = Boolean(config.specialOffer.enabled) && !dismissed

  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.div
          key="special-offer-banner"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="overflow-hidden bg-[#E9B44C] text-[#2D3748]"
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-1.5 text-xs sm:px-6 sm:py-2 sm:text-sm">
            <div className="flex flex-1 flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center font-medium">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#2D3748] px-2.5 py-0.5 font-display text-[11px] font-bold tracking-wide text-[#FDFBF7] uppercase">
                <Sparkles className="h-3 w-3 text-[#E9B44C]" />
                {config.specialOffer.badge || 'Special Offer'}
              </span>
              <span className="font-semibold text-[#2D3748]">
                {config.specialOffer.text}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Dismiss offer banner"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#2D3748]/75 transition-colors hover:bg-[#2D3748]/10 hover:text-[#2D3748]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
