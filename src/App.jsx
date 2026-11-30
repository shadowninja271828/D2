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

function CafeBrochurePage({ adminOpen = false }) {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2D3748]">
      <SpecialOfferBanner />
      <Header />
      <main>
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
      <RestaurantProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<CafeBrochurePage adminOpen={false} />} />
            <Route path="/admin" element={<CafeBrochurePage adminOpen={true} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </RestaurantProvider>
    </MotionConfig>
  )
}
