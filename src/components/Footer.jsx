import { Lock, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCafe } from '../context/useCafe'
import { buildTelHref, externalLinkProps } from '../utils/links'
import { FacebookIcon, InstagramIcon } from './SocialIcons'
import { ZarveraEmblem } from './ZarveraEmblem'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const { config } = useCafe()

  return (
    <footer className="border-t border-[#E5DBC9] bg-[#F3ECE1] pb-[calc(6.5rem+env(safe-area-inset-bottom))] pt-10 text-[#1F1A17] transition-colors duration-200 dark:border-[#D4AF37]/20 dark:bg-[#1D1815] dark:text-[#F5EFE6] md:pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center md:gap-8">
          {/* Brand Block */}
          <div className="space-y-2">
            <ZarveraEmblem />
            <p className="text-xs font-semibold text-[#8E1E1E] dark:text-[#D4AF37]">
              {config.business.tagline}
            </p>
            <p className="flex items-center gap-1.5 text-xs text-[#5E544E] dark:text-[#B8AFA6]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
              <span>{config.business.address}</span>
            </p>
          </div>

          {/* Navigation, Social Links & Admin Trigger */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold sm:gap-x-3">
            <Link
              to="/menu"
              className="inline-flex min-h-[44px] items-center rounded-xl px-2.5 text-[#5E544E] hover:text-[#8E1E1E] dark:text-[#B8AFA6] dark:hover:text-[#D4AF37]"
            >
              Menu
            </Link>
            <a
              href="#vibe"
              className="inline-flex min-h-[44px] items-center rounded-xl px-2.5 text-[#5E544E] hover:text-[#8E1E1E] dark:text-[#B8AFA6] dark:hover:text-[#D4AF37]"
            >
              Ambience
            </a>
            <a
              href="#reviews"
              className="inline-flex min-h-[44px] items-center rounded-xl px-2.5 text-[#5E544E] hover:text-[#8E1E1E] dark:text-[#B8AFA6] dark:hover:text-[#D4AF37]"
            >
              Reviews
            </a>
            <a
              href={buildTelHref(config.business.phoneDisplay)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-2.5 text-[#5E544E] hover:text-[#8E1E1E] dark:text-[#B8AFA6] dark:hover:text-[#D4AF37]"
            >
              <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span className="tabular-nums">{config.business.phoneDisplay}</span>
            </a>
            <a
              href={config.business.instagramUrl}
              {...externalLinkProps()}
              aria-label="Zarvera Restaurant on Instagram"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] text-[#1F1A17] transition-colors hover:border-[#D4AF37] dark:border-[#D4AF37]/25 dark:bg-[#12100E] dark:text-[#D4AF37]"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={config.business.facebookUrl}
              {...externalLinkProps()}
              aria-label="Zarvera Restaurant on Facebook"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] text-[#1F1A17] transition-colors hover:border-[#D4AF37] dark:border-[#D4AF37]/25 dark:bg-[#12100E] dark:text-[#D4AF37]"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <Link
              to="/admin"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] px-3.5 text-xs font-semibold text-[#5E544E] transition-colors hover:border-[#D4AF37] dark:border-[#D4AF37]/25 dark:bg-[#12100E] dark:text-[#B8AFA6] dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>Admin</span>
            </Link>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-[#E2D7C5] pt-5 text-center text-xs text-[#5E544E] dark:border-[#D4AF37]/15 dark:text-[#B8AFA6] sm:mt-8 sm:flex-row sm:text-left">
          <p>
            &copy; {CURRENT_YEAR} {config.business.name} ({config.business.instagramHandle}),{' '}
            {config.business.city}. All rights reserved.
          </p>
          <p>{config.business.priceRangeNote}</p>
        </div>
      </div>
    </footer>
  )
}
