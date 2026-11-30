import { MotionConfig } from 'framer-motion'
import { useEffect, useRef } from 'react'
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom'
import { AdminDrawer } from './components/AdminDrawer'
import { FloatingCheckoutButton } from './components/FloatingCheckoutButton'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { SpecialOfferBanner } from './components/SpecialOfferBanner'
import { TableBanner } from './components/TableBanner'
import { TableSelectorModal } from './components/TableSelectorModal'
import { TrendingSection } from './components/TrendingSection'
import { VibeGallery } from './components/VibeGallery'
import { VisitSection } from './components/VisitSection'
import { CafeProvider } from './context/CafeContext'
import { ThemeProvider } from './context/ThemeContext'
import { useCafe } from './context/useCafe'
import { MenuPage } from './pages/MenuPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function HomePage({ adminOpen = false }) {
  const { tableNumber, openTableModal } = useCafe()

  return (
    <div className="min-h-[100dvh] w-full overflow-x-clip bg-[#FDFBF7] text-[#2D3748] transition-colors duration-200 dark:bg-[#181512] dark:text-[#F4EFE6]">
      <SpecialOfferBanner />
      <Header />
      <TableBanner tableNumber={tableNumber} onChangeTable={openTableModal} />
      <main className="w-full overflow-x-clip">
        <HeroSection />
        <TrendingSection />
        <VibeGallery />
        <VisitSection />
      </main>
      <Footer />
      <AdminDrawer isOpen={adminOpen} />
    </div>
  )
}

function AppShell() {
  const {
    tableNumber,
    setTableNumber,
    tableModalOpen,
    closeTableModal,
    toastMessage,
    showToast,
  } = useCafe()
  const navigate = useNavigate()
  const location = useLocation()
  const didAutoOpenMenuRef = useRef(false)

  // If user landed via a scanned table QR URL (?tc=SNS-...), automatically open /menu
  useEffect(() => {
    if (didAutoOpenMenuRef.current) return
    didAutoOpenMenuRef.current = true
    const params = new URLSearchParams(window.location.search)
    if (params.get('tc') && tableNumber && location.pathname === '/') {
      showToast(`✓ Unlocked Table ${tableNumber}`)
      navigate('/menu', { replace: true })
    }
  }, [location.pathname, navigate, showToast, tableNumber])

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage adminOpen={false} />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/admin" element={<HomePage adminOpen={true} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed inset-x-0 top-20 z-50 flex justify-center px-4"
        >
          <div className="rounded-xl border border-[#2F855A]/40 bg-[#2D3748] px-4 py-2.5 text-xs font-bold text-[#FDFBF7] shadow-lg dark:bg-[#F4EFE6] dark:text-[#181512] sm:text-sm">
            {toastMessage}
          </div>
        </div>
      )}
      <FloatingCheckoutButton />
      <TableSelectorModal
        isOpen={tableModalOpen}
        currentTable={tableNumber}
        onSelectTable={setTableNumber}
        onTableUnlocked={(table) => {
          showToast(`✓ Unlocked Table ${table}`)
          if (location.pathname !== '/menu') {
            navigate('/menu')
          }
        }}
        onClose={closeTableModal}
      />
    </>
  )
}

export default function App() {
  const basename = window.location.hostname.endsWith('github.io') ? '/D2' : '/'

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <CafeProvider>
          <BrowserRouter basename={basename}>
            <AppShell />
          </BrowserRouter>
        </CafeProvider>
      </ThemeProvider>
    </MotionConfig>
  )
}
