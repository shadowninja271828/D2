import { MotionConfig } from 'framer-motion'
import { useMemo, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AdminDrawer } from './components/AdminDrawer'
import { FloatingCheckoutButton } from './components/FloatingCheckoutButton'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { MenuSection } from './components/MenuSection'
import { SpecialOfferBanner } from './components/SpecialOfferBanner'
import { TableBanner } from './components/TableBanner'
import { TableSelectorModal } from './components/TableSelectorModal'
import { VibeGallery } from './components/VibeGallery'
import { VisitSection } from './components/VisitSection'
import { RestaurantProvider } from './context/RestaurantContext'
import { ThemeProvider } from './context/ThemeContext'
import { useRestaurant } from './context/useRestaurant'

function readTableParam() {
  if (typeof window === 'undefined') return ''
  const raw = new URLSearchParams(window.location.search).get('table')
  return raw ? raw.trim().slice(0, 12) : ''
}

function CafeBrochurePage({ adminOpen = false }) {
  const { config } = useRestaurant()
  const [tableNumber, setTableNumber] = useState(readTableParam)
  const [tableModalOpen, setTableModalOpen] = useState(false)
  const [cart, setCart] = useState({})

  const handleSelectTable = (nextTable) => {
    setTableNumber(nextTable)
    try {
      const url = new URL(window.location.href)
      if (nextTable) {
        url.searchParams.set('table', nextTable)
      } else {
        url.searchParams.delete('table')
      }
      window.history.replaceState({}, '', url.toString())
    } catch {
      // Ignore history errors in restricted WebViews
    }
  }

  const handleIncrement = (itemId) => {
    setCart((prev) => ({ ...prev, [itemId]: (prev[itemId] || 0) + 1 }))
  }

  const handleDecrement = (itemId) => {
    setCart((prev) => {
      const nextQty = (prev[itemId] || 0) - 1
      if (nextQty <= 0) {
        const next = { ...prev }
        delete next[itemId]
        return next
      }
      return { ...prev, [itemId]: nextQty }
    })
  }

  const { cartItems, totalCount, totalPrice } = useMemo(() => {
    const items = []
    let count = 0
    let price = 0
    for (const item of config.menuItems) {
      const qty = cart[item.id] || 0
      if (qty > 0) {
        items.push({ item, quantity: qty })
        count += qty
        price += item.price * qty
      }
    }
    return { cartItems: items, totalCount: count, totalPrice: price }
  }, [cart, config.menuItems])

  return (
    <div className="min-h-[100dvh] w-full overflow-x-clip bg-[#FDFBF7] text-[#2D3748] transition-colors duration-200 dark:bg-[#181512] dark:text-[#F4EFE6]">
      <SpecialOfferBanner />
      <Header />
      <TableBanner
        tableNumber={tableNumber}
        onChangeTable={() => setTableModalOpen(true)}
      />
      <main className="w-full overflow-x-clip">
        <HeroSection
          tableNumber={tableNumber}
          onOpenTableModal={() => setTableModalOpen(true)}
        />
        <MenuSection
          cart={cart}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
        />
        <VibeGallery />
        <VisitSection />
      </main>
      <Footer />
      <FloatingCheckoutButton
        cartItems={cartItems}
        totalCount={totalCount}
        totalPrice={totalPrice}
        tableNumber={tableNumber}
      />
      <TableSelectorModal
        isOpen={tableModalOpen}
        currentTable={tableNumber}
        onSelectTable={handleSelectTable}
        onClose={() => setTableModalOpen(false)}
      />
      <AdminDrawer isOpen={adminOpen} />
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <RestaurantProvider>
          <BrowserRouter basename={import.meta.env.BASE_URL}>
            <Routes>
              <Route path="/" element={<CafeBrochurePage adminOpen={false} />} />
              <Route path="/admin" element={<CafeBrochurePage adminOpen={true} />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </RestaurantProvider>
      </ThemeProvider>
    </MotionConfig>
  )
}
