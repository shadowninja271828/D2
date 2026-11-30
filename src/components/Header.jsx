import { AnimatePresence, motion } from 'framer-motion'
import { Menu, MessageCircle, Moon, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCafe } from '../context/useCafe'
import { useTheme } from '../context/useTheme'
import { buildWhatsappUrl, externalLinkProps } from '../utils/links'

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
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 72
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
    <header className="sticky top-0 z-40 border-b border-[#E5DBC9] bg-[#FBF8F3] transition-colors duration-200 dark:border-[#352C27] dark:bg-[#171311] md:bg-[#FBF8F3]/95 md:backdrop-blur-sm md:dark:bg-[#171311]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:h-[74px] sm:gap-3 sm:px-6">
        {/* Brand Crest & Name */}
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, 'top')}
          className="group flex min-h-[44px] min-w-0 items-center gap-2.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8E2929]"
        >
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#C48B28]/70 bg-[#8E2929] shadow-xs transition-transform duration-200 group-hover:scale-105 sm:h-11 sm:w-11">
            <img
              src={config.business.logoUrl}
              alt={`${config.business.name} emblem`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <span className="block truncate font-display text-base font-bold leading-tight tracking-tight text-[#1F1A17] dark:text-[#F6EFE6] sm:text-xl">
              {config.business.name}
            </span>
            <span className="hidden text-[11px] font-medium tracking-wide text-[#5E544E] dark:text-[#B8ABA0] sm:block">
              {config.business.subtitle}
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
                className="inline-flex min-h-[44px] items-center rounded-xl px-4 py-2 text-sm font-semibold text-[#5E544E] transition-colors hover:bg-[#F3ECE1] hover:text-[#8E2929] dark:text-[#B8ABA0] dark:hover:bg-[#221C19] dark:hover:text-[#D8A243]"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className="inline-flex min-h-[44px] items-center rounded-xl px-4 py-2 text-sm font-semibold text-[#5E544E] transition-colors hover:bg-[#F3ECE1] hover:text-[#8E2929] dark:text-[#B8ABA0] dark:hover:bg-[#221C19] dark:hover:text-[#D8A243]"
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
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2D7C5] bg-[#F3ECE1] text-[#1F1A17] transition-colors hover:border-[#C48B28] hover:bg-[#ebe1d2] dark:border-[#352C27] dark:bg-[#221C19] dark:text-[#D8A243] dark:hover:bg-[#2C2420]"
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
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#8E2929] px-3.5 py-2.5 text-xs font-semibold text-[#FBF8F3] shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#752020] active:translate-y-0 sm:px-4 sm:text-sm"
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
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2D7C5] bg-[#F3ECE1] text-[#1F1A17] transition-colors hover:bg-[#ebe1d2] dark:border-[#352C27] dark:bg-[#221C19] dark:text-[#F6EFE6] dark:hover:bg-[#2C2420] md:hidden"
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
            className="overflow-hidden border-t border-[#E5DBC9] bg-[#FBF8F3] dark:border-[#352C27] dark:bg-[#171311] md:hidden"
          >
            <div className="grid grid-cols-2 gap-2 px-4 py-3">
              {NAV_LINKS.map((link) =>
                link.to ? (
                  <Link
                    key={link.label}
                    to={link.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[44px] items-center justify-center rounded-xl bg-[#F3ECE1] px-3 py-2.5 text-sm font-semibold text-[#1F1A17] transition-colors active:bg-[#C48B28]/25 dark:bg-[#221C19] dark:text-[#F6EFE6]"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <button
                    key={link.id}
                    type="button"
                    onClick={(e) => handleNavClick(e, link.id)}
                    className="flex min-h-[44px] items-center justify-center rounded-xl bg-[#F3ECE1] px-3 py-2.5 text-sm font-semibold text-[#1F1A17] transition-colors active:bg-[#C48B28]/25 dark:bg-[#221C19] dark:text-[#F6EFE6]"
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
