import { AnimatePresence, motion } from 'framer-motion'
import { Clock, MapPin, Menu, Phone, Star, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCafe } from '../context/useCafe'
import { buildTelHref, externalLinkProps } from '../utils/links'
import { ZarveraEmblem } from './ZarveraEmblem'

const NAV_LINKS = [
  { label: 'HOME', id: 'top' },
  { label: 'SPECIALTIES', id: 'specialties' },
  { label: 'OUR STORY', id: 'story' },
  { label: 'ORDER & QR', to: '/order' },
  { label: 'VISIT', id: 'visit' },
]

function UtilityDiamond() {
  return (
    <span
      aria-hidden="true"
      className="mx-3 inline-block h-1.5 w-1.5 rotate-45 border border-[#D4AF37]/75"
    />
  )
}

export function Header() {
  const { config } = useCafe()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('top')

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 36)

      const sections = ['visit', 'specialties', 'story', 'top']
      let current = 'top'
      for (const id of sections) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= 160) {
          current = id
          break
        }
      }
      setActiveSection(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (e, sectionId) => {
    e.preventDefault()
    const wasOpen = mobileMenuOpen
    setMobileMenuOpen(false)
    setActiveSection(sectionId)

    const scrollToSection = () => {
      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      const target = document.getElementById(sectionId)
      if (!target) return
      const top = target.getBoundingClientRect().top + window.scrollY - 82
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
    }

    if (wasOpen) {
      window.setTimeout(scrollToSection, 180)
    } else {
      scrollToSection()
    }
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#D4AF37]/20 bg-[#12100E]/95 shadow-[0_12px_36px_rgba(0,0,0,0.55)] backdrop-blur-md'
          : 'bg-gradient-to-b from-[#12100E]/92 via-[#12100E]/60 to-transparent'
      }`}
    >
      {/* Top Utility Bar (Desktop only, smoothly hides on scroll) */}
      <div
        className={`hidden overflow-hidden border-b border-[#D4AF37]/15 transition-all duration-300 md:flex ${
          scrolled ? 'max-h-0 border-transparent opacity-0' : 'max-h-12 opacity-100'
        }`}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-6 py-2.5 text-[11px] font-medium tracking-wide text-[#F5EFE6]/85">
          <div className="flex min-w-0 items-center">
            <span className="inline-flex items-center gap-1.5 truncate">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
              <span className="truncate">
                {config.business.shortAddress || config.business.address}
              </span>
            </span>
            <UtilityDiamond />
            <span className="inline-flex shrink-0 items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>{config.business.hours}</span>
            </span>
          </div>

          <div className="flex shrink-0 items-center">
            <a
              href={buildTelHref(config.business.phoneDisplay)}
              className="inline-flex items-center gap-1.5 tabular-nums transition-colors hover:text-[#E4C590]"
            >
              <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>{config.business.phoneDisplay}</span>
            </a>
            <UtilityDiamond />
            <a
              href={config.googleReviews.reviewUrl}
              {...externalLinkProps()}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#E4C590]"
            >
              <Star className="h-3.5 w-3.5 fill-[#D4AF37] text-[#D4AF37]" />
              <span>
                {config.googleReviews.rating} ★ Google ({config.googleReviews.totalReviews}+ Reviews)
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Editorial Navigation Bar */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:h-20 sm:gap-4 sm:px-6">
        {/* Left: ZarVera Gold Serif Emblem */}
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, 'top')}
          className="inline-flex min-h-[44px] min-w-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          <ZarveraEmblem />
        </a>

        {/* Center: Tracked Uppercase Links with Gold Underline Indicator */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-8"
        >
          {NAV_LINKS.map((link) => {
            const isActive = !link.to && activeSection === link.id
            const baseClass =
              'group relative inline-flex min-h-[44px] items-center text-[11px] font-semibold tracking-[0.22em] uppercase transition-colors'

            if (link.to) {
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  className={`${baseClass} text-[#F5EFE6]/85 hover:text-[#E4C590]`}
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-1.5 h-[3px] origin-center scale-x-0 border-y border-[#D4AF37] transition-transform duration-200 group-hover:scale-x-100"
                  />
                </Link>
              )
            }

            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`${baseClass} ${
                  isActive
                    ? 'text-[#E4C590]'
                    : 'text-[#F5EFE6]/85 hover:text-[#E4C590]'
                }`}
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-1.5 h-[3px] origin-center border-y border-[#D4AF37] transition-transform duration-200 ${
                    isActive
                      ? 'scale-x-100 opacity-100'
                      : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100'
                  }`}
                />
              </a>
            )
          })}
        </nav>

        {/* Right: Solid Antique-Gold Rectangular CTA + Mobile Menu Button */}
        <div className="flex shrink-0 items-center gap-2">
          <Link
            to="/order"
            className="inline-flex min-h-[42px] items-center justify-center rounded-[2px] border border-[#E4C590] bg-[#E4C590] px-3.5 py-2 text-[10px] font-bold tracking-[0.18em] text-[#12100E] uppercase shadow-[0_0_24px_rgba(212,175,55,0.2)] transition-all duration-200 hover:bg-transparent hover:text-[#E4C590] sm:min-h-[46px] sm:px-6 sm:text-[11px] sm:tracking-[0.22em]"
          >
            <span className="sm:hidden">ORDER / QR</span>
            <span className="hidden sm:inline">ORDER / TABLE</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[#D4AF37]/35 bg-[#12100E]/75 text-[#E4C590] transition-colors hover:border-[#D4AF37] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.nav
            key="editorial-mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-[#D4AF37]/20 bg-[#12100E]/98 backdrop-blur-md lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-1 px-5 py-5">
              {NAV_LINKS.map((link) => {
                const isActive = !link.to && activeSection === link.id
                if (link.to) {
                  return (
                    <Link
                      key={link.label}
                      to={link.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex min-h-[46px] items-center justify-between border-b border-[#D4AF37]/12 text-xs font-semibold tracking-[0.22em] text-[#E4C590] uppercase"
                    >
                      <span>{link.label}</span>
                      <span className="h-1.5 w-1.5 rotate-45 bg-[#D4AF37]" />
                    </Link>
                  )
                }

                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={(e) => handleNavClick(e, link.id)}
                    className={`flex min-h-[46px] w-full items-center justify-between border-b border-[#D4AF37]/12 text-left text-xs font-semibold tracking-[0.22em] uppercase ${
                      isActive ? 'text-[#E4C590]' : 'text-[#F5EFE6]/85'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rotate-45 border border-[#D4AF37] bg-[#D4AF37]/40" />
                    )}
                  </button>
                )
              })}

              <div className="space-y-2 pt-4 text-xs text-[#B8AFA6]">
                <p className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                  <span>{config.business.shortAddress || config.business.address}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                  <span>{config.business.hours}</span>
                </p>
                <a
                  href={buildTelHref(config.business.phoneDisplay)}
                  className="inline-flex min-h-[40px] items-center gap-2 font-semibold text-[#E4C590]"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                  <span className="tabular-nums">{config.business.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
