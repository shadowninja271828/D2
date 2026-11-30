import { AnimatePresence, motion } from 'framer-motion'
import { Menu, MessageCircle, Moon, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCafe } from '../context/useCafe'
import { useTheme } from '../context/useTheme'
import { buildWhatsappUrl, externalLinkProps } from '../utils/links'
import { ZarveraEmblem } from './ZarveraEmblem'

const NAV_LINKS = [
  { label: 'Menu', to: '/menu' },
  { label: 'Ambience', id: 'vibe' },
  { label: 'Reviews', id: 'reviews' },
  { label: 'Visit', id: 'visit' },
]

export function Header() {
  const { config } = useCafe()
  const { isDark, toggleTheme } = useTheme()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const whatsappHref = buildWhatsappUrl(
    config.business.whatsappNumber,
    config.business.whatsappDefaultMessage
  )

  const handleNavClick = (e, sectionId) => {
    e.preventDefault()
    const wasOpen = mobileMenuOpen
    setMobileMenuOpen(false)

    const scrollToSection = () => {
      const target = document.getElementById(sectionId)
      if (!target) return
      const headerEl = document.querySelector('header')
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 74
      const top =
        target.getBoundingClientRect().top + window.scrollY - headerHeight - 8
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
    }

    if (wasOpen) {
      window.setTimeout(scrollToSection, 180)
    } else {
      scrollToSection()
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5DBC9] bg-[#FBF8F3] transition-colors duration-200 dark:border-[#D4AF37]/20 dark:bg-[#1D1815] md:bg-[#FBF8F3]/95 md:backdrop-blur-sm md:dark:bg-[#1D1815]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:h-[74px] sm:gap-3 sm:px-6">
        {/* Custom SVG + Calligraphic Brand Emblem */}
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, 'top')}
          className="inline-flex min-h-[44px] min-w-0 items-center rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          <ZarveraEmblem />
        </a>

        {/* Desktop Nav Links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) =>
            link.to ? (
              <Link
                key={link.label}
                to={link.to}
                className="inline-flex min-h-[44px] items-center rounded-xl px-4 py-2 text-sm font-semibold text-[#5E544E] transition-colors hover:bg-[#F3ECE1] hover:text-[#8E1E1E] dark:text-[#B8AFA6] dark:hover:bg-[#12100E]/60 dark:hover:text-[#D4AF37]"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className="inline-flex min-h-[44px] items-center rounded-xl px-4 py-2 text-sm font-semibold text-[#5E544E] transition-colors hover:bg-[#F3ECE1] hover:text-[#8E1E1E] dark:text-[#B8AFA6] dark:hover:bg-[#12100E]/60 dark:hover:text-[#D4AF37]"
              >
                {link.label}
              </a>
            )
          )}
        </nav>

        {/* Right Actions: Theme Toggle + Deep Crimson WhatsApp CTA + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DFD4C0] bg-[#F3ECE1] text-[#1F1A17] transition-colors hover:border-[#D4AF37] dark:border-[#D4AF37]/25 dark:bg-[#12100E] dark:text-[#D4AF37] dark:hover:border-[#D4AF37]/60"
          >
            {isDark ? (
              <Sun className="h-[18px] w-[18px]" />
            ) : (
              <Moon className="h-[18px] w-[18px]" />
            )}
          </button>

          <a
            href={whatsappHref}
            {...externalLinkProps()}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#8E1E1E] px-3.5 py-2.5 text-xs font-semibold text-[#F5EFE6] shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#A62626] active:translate-y-0 sm:px-4 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">Order on WhatsApp</span>
            <span className="sm:hidden">Order</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DFD4C0] bg-[#F3ECE1] text-[#1F1A17] transition-colors dark:border-[#D4AF37]/25 dark:bg-[#12100E] dark:text-[#F5EFE6] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.nav
            key="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-[#E5DBC9] bg-[#FBF8F3] dark:border-[#D4AF37]/20 dark:bg-[#1D1815] md:hidden"
          >
            <div className="grid grid-cols-2 gap-2 px-4 py-3">
              {NAV_LINKS.map((link) =>
                link.to ? (
                  <Link
                    key={link.label}
                    to={link.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[44px] items-center justify-center rounded-xl border border-transparent bg-[#F3ECE1] px-3 py-2.5 text-sm font-semibold text-[#1F1A17] transition-colors dark:border-[#D4AF37]/20 dark:bg-[#12100E] dark:text-[#F5EFE6] active:border-[#D4AF37]"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <button
                    key={link.id}
                    type="button"
                    onClick={(e) => handleNavClick(e, link.id)}
                    className="flex min-h-[44px] items-center justify-center rounded-xl border border-transparent bg-[#F3ECE1] px-3 py-2.5 text-sm font-semibold text-[#1F1A17] transition-colors dark:border-[#D4AF37]/20 dark:bg-[#12100E] dark:text-[#F5EFE6] active:border-[#D4AF37]"
                  >
                    {link.label}
                  </button>
                )
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
