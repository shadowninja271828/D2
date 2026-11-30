import { MotionConfig } from 'framer-motion'
import { lazy, Suspense, useEffect, useRef } from 'react'
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { StorySection } from './components/StorySection'
import { TrendingSection } from './components/TrendingSection'
import { CafeProvider } from './context/CafeContext'
import { ThemeProvider } from './context/ThemeContext'
import { useCafe } from './context/useCafe'

// Lazy-load /order and /admin so the editorial Home showcase stays ultra-fast
const OrderPage = lazy(() => import('./pages/OrderPage'))
const AdminPage = lazy(() => import('./pages/AdminPage'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function HomePage() {
  return (
    <div className="min-h-[100dvh] w-full overflow-x-clip bg-[#12100E] text-[#F5EFE6]">
      <Header />
      <main className="w-full overflow-x-clip">
        <HeroSection />
        <StorySection />
        <TrendingSection />
      </main>
      <Footer />
    </div>
  )
}

function MenuRedirect() {
  const { search } = useLocation()
  return <Navigate to={`/order${search}`} replace />
}

function RouteLoadingFallback({ label }) {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-[#12100E] text-sm font-semibold tracking-wider text-[#E4C590] uppercase">
      {label}
    </div>
  )
}

function AppShell() {
  const { tableNumber, toastMessage, showToast } = useCafe()
  const navigate = useNavigate()
  const location = useLocation()
  const didAutoRedirectRef = useRef(false)

  // Automatic QR sticker redirect: /?tc=ZRV-... -> /order?tc=ZRV-...
  useEffect(() => {
    if (didAutoRedirectRef.current) return
    didAutoRedirectRef.current = true
    const params = new URLSearchParams(location.search)
    const hasTableParam = Boolean(params.get('tc') || params.get('table'))
    if (hasTableParam && tableNumber && location.pathname === '/') {
      showToast(`✓ Unlocked Table ${tableNumber}`)
      navigate(`/order${location.search}`, { replace: true })
    }
  }, [location.pathname, location.search, navigate, showToast, tableNumber])

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/order"
          element={
            <Suspense
              fallback={<RouteLoadingFallback label="Loading ZarVera Menu…" />}
            >
              <OrderPage />
            </Suspense>
          }
        />
        <Route path="/menu" element={<MenuRedirect />} />
        <Route
          path="/admin"
          element={
            <Suspense
              fallback={<RouteLoadingFallback label="Loading ZarVera Admin…" />}
            >
              <AdminPage />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed inset-x-0 top-20 z-50 flex justify-center px-4"
        >
          <div className="rounded-xl border border-[#D4AF37]/50 bg-[#1D1815] px-4 py-2.5 text-xs font-bold text-[#F5EFE6] shadow-[0_12px_30px_rgba(0,0,0,0.65)] sm:text-sm">
            {toastMessage}
          </div>
        </div>
      )}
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
