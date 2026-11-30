import { AnimatePresence, motion } from 'framer-motion'
import { Menu, MessageCircle, Moon, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCafe } from '../context/useCafe'
import { useTheme } from '../context/useTheme'
import { buildWhatsappUrl, externalLinkProps } from '../utils/links'

const NAV_LINKS = [
  { label: 'Menu', to: '/menu' },
  { label: 'Vibe', id: 'vibe' },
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
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 72
      const top =
        target.getBoundingClientRect().top + window.scrollY - headerHeight - 8
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
    }

    // Wait briefly for the mobile menu drawer to collapse before measuring offset
    if (wasOpen) {
      window.setTimeout(scrollToSection, 180)
    } else {
      scrollToSection()
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8E2D6] bg-[#FDFBF7] transition-colors duration-200 dark:border-[#36302A] dark:bg-[#181512] md:bg-[#FDFBF7]/95 md:backdrop-blur-sm md:dark:bg-[#181512]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:h-[72px] sm:gap-3 sm:px-6">
        {/* Brand Logo & Name */}
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, 'top')}
          className="group flex min-h-[44px] min-w-0 items-center gap-2 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D64045] sm:gap-2.5"
        >
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-[#E9B44C]/60 bg-white shadow-xs transition-transform duration-200 group-hover:scale-105 sm:h-11 sm:w-11">
            <img
              src={config.business.logoUrl}
              alt={`${config.business.name} logo`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <span className="block truncate font-display text-base font-bold leading-tight tracking-tight text-[#2D3748] dark:text-[#F4EFE6] sm:text-xl">
              {config.business.name}
            </span>
            <span className="hidden text-[11px] font-medium tracking-wide text-[#2D3748]/65 dark:text-[#F4EFE6]/65 sm:block">
              {config.business.city} Café
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) =>
            link.to ? (
              <Link
                key={link.label}
                to={link.to}
                className="inline-flex min-h-[44px] items-center rounded-xl px-4 py-2 text-sm font-semibold text-[#2D3748]/80 transition-colors hover:bg-[#F4F1EA] hover:text-[#D64045] dark:text-[#F4EFE6]/80 dark:hover:bg-[#231F1B] dark:hover:text-[#E9B44C]"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className="inline-flex min-h-[44px] items-center rounded-xl px-4 py-2 text-sm font-semibold text-[#2D3748]/80 transition-colors hover:bg-[#F4F1EA] hover:text-[#D64045] dark:text-[#F4EFE6]/80 dark:hover:bg-[#231F1B] dark:hover:text-[#E9B44C]"
              >
                {link.label}
              </a>
            )
          )}
        </nav>

        {/* Right Actions: Theme Toggle + WhatsApp CTA + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5DFD2] bg-[#F4F1EA] text-[#2D3748] transition-colors hover:border-[#E9B44C] hover:bg-[#ebe5d8] dark:border-[#3A332C] dark:bg-[#231F1B] dark:text-[#E9B44C] dark:hover:bg-[#2D2722]"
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
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#D64045] px-3.5 py-2.5 text-xs font-semibold text-[#FDFBF7] shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#c1353a] active:translate-y-0 sm:px-4 sm:text-sm"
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
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5DFD2] bg-[#F4F1EA] text-[#2D3748] transition-colors hover:bg-[#ebe5d8] dark:border-[#3A332C] dark:bg-[#231F1B] dark:text-[#F4EFE6] dark:hover:bg-[#2D2722] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer (Reliable JS smooth-scroll to #menu, #vibe, #visit) */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.nav
            key="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-[#E8E2D6] bg-[#FDFBF7] dark:border-[#36302A] dark:bg-[#181512] md:hidden"
          >
            <div className="grid grid-cols-3 gap-2 px-4 py-3">
              {NAV_LINKS.map((link) =>
                link.to ? (
                  <Link
                    key={link.label}
                    to={link.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[44px] items-center justify-center rounded-xl bg-[#F4F1EA] px-3 py-2.5 text-sm font-semibold text-[#2D3748] transition-colors active:bg-[#E9B44C]/30 dark:bg-[#231F1B] dark:text-[#F4EFE6]"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <button
                    key={link.id}
                    type="button"
                    onClick={(e) => handleNavClick(e, link.id)}
                    className="flex min-h-[44px] items-center justify-center rounded-xl bg-[#F4F1EA] px-3 py-2.5 text-sm font-semibold text-[#2D3748] transition-colors active:bg-[#E9B44C]/30 dark:bg-[#231F1B] dark:text-[#F4EFE6]"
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
