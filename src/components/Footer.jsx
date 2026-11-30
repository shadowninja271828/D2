import { Lock, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCafe } from '../context/useCafe'
import { buildTelHref } from '../utils/links'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const { config } = useCafe()

  return (
    <footer className="border-t border-[#E5DBC9] bg-[#F3ECE1] pb-[calc(6.5rem+env(safe-area-inset-bottom))] pt-10 text-[#1F1A17] transition-colors duration-200 dark:border-[#352C27] dark:bg-[#1E1916] dark:text-[#F6EFE6] md:pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center md:gap-8">
          {/* Brand Block */}
          <div className="flex items-center gap-3.5">
            <img
              src={config.business.logoUrl}
              alt={`${config.business.name} emblem`}
              loading="lazy"
              decoding="async"
              className="h-14 w-14 shrink-0 rounded-full border border-[#C48B28]/70 bg-[#8E2929] object-cover shadow-xs"
            />
            <div className="min-w-0">
              <p className="font-display text-xl font-bold text-[#1F1A17] dark:text-[#F6EFE6]">
                {config.business.name}
              </p>
              <p className="text-xs font-semibold text-[#8E2929] dark:text-[#D8A243]">
                {config.business.subtitle}
              </p>
              <p className="mt-1 flex items-center gap-1 text-xs text-[#5E544E] dark:text-[#B8ABA0]">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#8E2929] dark:text-[#D8A243]" />
                <span>{config.business.address}</span>
              </p>
            </div>
          </div>

          {/* Navigation & Admin Trigger */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold sm:gap-x-4">
            <Link
              to="/menu"
              className="inline-flex min-h-[44px] items-center rounded-xl px-2.5 text-[#5E544E] hover:text-[#8E2929] dark:text-[#B8ABA0] dark:hover:text-[#D8A243]"
            >
              Menu
            </Link>
            <a
              href="#vibe"
              className="inline-flex min-h-[44px] items-center rounded-xl px-2.5 text-[#5E544E] hover:text-[#8E2929] dark:text-[#B8ABA0] dark:hover:text-[#D8A243]"
            >
              Ambience
            </a>
            <a
              href="#reviews"
              className="inline-flex min-h-[44px] items-center rounded-xl px-2.5 text-[#5E544E] hover:text-[#8E2929] dark:text-[#B8ABA0] dark:hover:text-[#D8A243]"
            >
              Reviews
            </a>
            <a
              href="#visit"
              className="inline-flex min-h-[44px] items-center rounded-xl px-2.5 text-[#5E544E] hover:text-[#8E2929] dark:text-[#B8ABA0] dark:hover:text-[#D8A243]"
            >
              Visit
            </a>
            <a
              href={buildTelHref(config.business.phoneDisplay)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-2.5 text-[#5E544E] hover:text-[#8E2929] dark:text-[#B8ABA0] dark:hover:text-[#D8A243]"
            >
              <Phone className="h-3.5 w-3.5" />
              <span className="tabular-nums">{config.business.phoneDisplay}</span>
            </a>
            <Link
              to="/admin"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] px-3.5 text-xs font-semibold text-[#5E544E] transition-colors hover:border-[#8E2929] hover:text-[#8E2929] dark:border-[#3A302B] dark:bg-[#251E1A] dark:text-[#B8ABA0] dark:hover:border-[#D8A243] dark:hover:text-[#D8A243]"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>Admin</span>
            </Link>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-[#E2D7C5] pt-5 text-center text-xs text-[#5E544E] dark:border-[#352C27] dark:text-[#B8ABA0] sm:mt-8 sm:flex-row sm:text-left">
          <p>
            &copy; {CURRENT_YEAR} {config.business.name}, {config.business.city}. All
            rights reserved.
          </p>
          <p>{config.business.priceRangeNote}</p>
        </div>
      </div>
    </footer>
  )
}
