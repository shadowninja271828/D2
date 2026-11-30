import { ShoppingCart } from 'lucide-react'
import { useRestaurant } from '../context/useRestaurant'
import { buildWhatsappUrl } from '../utils/links'

export function FloatingCheckoutButton({ cartItems, totalCount, totalPrice, tableNumber }) {
  const { config } = useRestaurant()

  if (totalCount <= 0) return null

  const handleCheckout = () => {
    const locationLine = tableNumber
      ? `📍 *Table ${tableNumber}*`
      : '📍 *Takeaway / Delivery*'

    const orderLines = cartItems
      .map(({ item, quantity }) => `${quantity}x ${item.name}`)
      .join('\n')

    const message = [
      `Hi ${config.business.name}! 🍕`,
      '',
      locationLine,
      '',
      '*Order Details:*',
      orderLines,
      '',
      `*Total: ₹${totalPrice}*`,
    ].join('\n')

    const url = buildWhatsappUrl(config.business.whatsappNumber, message)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-20 sm:pb-6">
      <button
        type="button"
        onClick={handleCheckout}
        className="pointer-events-auto inline-flex min-h-[52px] w-full max-w-md items-center justify-center gap-2.5 rounded-xl bg-[#D64045] px-5 py-3 text-sm font-bold text-[#FDFBF7] shadow-[0_14px_34px_-10px_rgba(214,64,69,0.65)] ring-2 ring-[#FDFBF7] transition-transform hover:-translate-y-0.5 hover:bg-[#c1353a] active:translate-y-0 dark:ring-[#181512] sm:w-auto sm:min-w-[300px] sm:text-base"
      >
        <ShoppingCart className="h-5 w-5 shrink-0 text-[#E9B44C]" />
        <span className="truncate">
          Checkout • {totalCount} {totalCount === 1 ? 'item' : 'items'} • ₹{totalPrice}
        </span>
      </button>
    </div>
  )
}
