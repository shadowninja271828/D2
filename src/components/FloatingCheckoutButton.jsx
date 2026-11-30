import { Check, Copy, ShoppingCart } from 'lucide-react'
import { useState } from 'react'
import { useCafe } from '../context/useCafe'
import {
  buildWhatsappUrl,
  copyTextSafe,
  isInAppBrowser,
  openExternalSafe,
} from '../utils/links'
import { CheckoutModeModal } from './CheckoutModeModal'

export function FloatingCheckoutButton() {
  const {
    config,
    cartItems,
    totalCount,
    totalPrice,
    tableNumber,
    setTableNumber,
    incrementItem,
    decrementItem,
    clearCart,
    showToast,
  } = useCafe()
  const [copied, setCopied] = useState(false)
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false)
  const [inApp] = useState(() => isInAppBrowser())

  if (totalCount <= 0 && !checkoutModalOpen) return null

  const buildOrderMessage = ({ tableOverride, homeAddress } = {}) => {
    const activeTable = tableOverride ?? tableNumber
    let locationLine = '📍 *Order at Home (Delivery / Takeaway)*'
    if (activeTable) {
      locationLine = `📍 *Table ${activeTable}*`
    } else if (homeAddress) {
      locationLine = `🏠 *Order at Home*\nAddress: ${homeAddress}`
    }

    const orderLines = cartItems
      .map(({ item, quantity }) => `${quantity}x ${item.name}`)
      .join('\n')

    return [
      `Hi ${config.business.name}! 🍽️`,
      '',
      locationLine,
      '',
      '*Order Details:*',
      orderLines,
      '',
      `*Total: ₹${totalPrice}*`,
    ].join('\n')
  }

  const redirectToWhatsapp = (options = {}) => {
    const url = buildWhatsappUrl(
      config.business.whatsappNumber,
      buildOrderMessage(options)
    )
    openExternalSafe(url)
  }

  const handleCheckoutClick = () => {
    setCheckoutModalOpen(true)
  }

  const handleConfirmTableOrder = (chosenTable) => {
    setTableNumber(chosenTable)
    showToast(`✓ Ordering for Table ${chosenTable}`)
    setCheckoutModalOpen(false)
    redirectToWhatsapp({ tableOverride: chosenTable })
  }

  const handleConfirmHomeOrder = (addressNote) => {
    setCheckoutModalOpen(false)
    redirectToWhatsapp({ tableOverride: '', homeAddress: addressNote })
  }

  const handleCopyOrder = async () => {
    const ok = await copyTextSafe(buildOrderMessage())
    if (ok) {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <>
      {totalCount > 0 && (
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:pb-6">
          <div className="pointer-events-auto flex w-full max-w-md items-center gap-2 sm:w-auto">
            <button
              type="button"
              onClick={handleCheckoutClick}
              className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2.5 rounded-xl bg-[#8E2929] px-5 py-3 text-sm font-bold text-[#FBF8F3] shadow-[0_14px_34px_-10px_rgba(142,41,41,0.65)] ring-2 ring-[#FBF8F3] transition-transform hover:-translate-y-0.5 hover:bg-[#752020] active:translate-y-0 dark:ring-[#171311] sm:min-w-[300px] sm:flex-none sm:text-base"
            >
              <ShoppingCart className="h-5 w-5 shrink-0 text-[#C48B28]" />
              <span className="truncate">
                Checkout • {totalCount} {totalCount === 1 ? 'item' : 'items'} • ₹
                {totalPrice}
              </span>
            </button>

            {inApp && (
              <button
                type="button"
                onClick={handleCopyOrder}
                aria-label="Copy order text"
                title="Copy order text"
                className="inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-xl bg-[#1F1A17] text-[#FBF8F3] shadow-lg ring-2 ring-[#FBF8F3] dark:bg-[#F3ECE1] dark:text-[#1F1A17] dark:ring-[#171311]"
              >
                {copied ? (
                  <Check className="h-5 w-5 text-[#48BB78]" />
                ) : (
                  <Copy className="h-5 w-5" />
                )}
              </button>
            )}
          </div>
        </div>
      )}

      <CheckoutModeModal
        isOpen={checkoutModalOpen}
        cartItems={cartItems}
        totalCount={totalCount}
        totalPrice={totalPrice}
        currentTable={tableNumber}
        onIncrementItem={incrementItem}
        onDecrementItem={decrementItem}
        onClearCart={clearCart}
        onConfirmTableOrder={handleConfirmTableOrder}
        onConfirmHomeOrder={handleConfirmHomeOrder}
        onClose={() => setCheckoutModalOpen(false)}
      />
    </>
  )
}
