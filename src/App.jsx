import { MotionConfig } from 'framer-motion'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AdminDrawer } from './components/AdminDrawer'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { MenuSection } from './components/MenuSection'
import { SpecialOfferBanner } from './components/SpecialOfferBanner'
import { VibeGallery } from './components/VibeGallery'
import { VisitSection } from './components/VisitSection'
import { RestaurantProvider } from './context/RestaurantContext'
import { ThemeProvider } from './context/ThemeContext'

function CafeBrochurePage({ adminOpen = false }) {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#FDFBF7] text-[#2D3748] transition-colors duration-200 dark:bg-[#181512] dark:text-[#F4EFE6]">
      <SpecialOfferBanner />
      <Header />
      <main className="w-full overflow-x-hidden">
        <HeroSection />
        <MenuSection />
        <VibeGallery />
        <VisitSection />
      </main>
      <Footer />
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
