import { Lock, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useRestaurant } from '../context/useRestaurant'
import { buildTelHref } from '../utils/links'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const { config } = useRestaurant()

  return (
    <footer className="border-t border-[#E8E2D6] bg-[#F4F1EA] pb-[calc(6.5rem+env(safe-area-inset-bottom))] pt-10 text-[#2D3748] transition-colors duration-200 dark:border-[#36302A] dark:bg-[#201C18] dark:text-[#F4EFE6] md:pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center md:gap-8">
          {/* Brand Block */}
          <div className="flex items-center gap-3.5">
            <img
              src={config.business.logoUrl}
              alt={`${config.business.name} logo`}
              loading="lazy"
              decoding="async"
              className="h-14 w-14 shrink-0 rounded-full border-2 border-[#E9B44C]/60 bg-white object-cover shadow-xs"
            />
            <div className="min-w-0">
              <p className="font-display text-xl font-bold text-[#2D3748] dark:text-[#F4EFE6]">
                {config.business.name}
              </p>
              <p className="text-xs font-semibold text-[#D64045] dark:text-[#E9B44C]">
                {config.business.tagline}
              </p>
              <p className="mt-1 flex items-center gap-1 text-xs text-[#2D3748]/70 dark:text-[#F4EFE6]/65">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D64045] dark:text-[#EA5E63]" />
                <span>{config.business.address}</span>
              </p>
            </div>
          </div>

          {/* Navigation & Demo Admin Trigger (44px+ Mobile Touch Targets) */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold sm:gap-x-4">
            <Link
              to="/menu"
              className="inline-flex min-h-[44px] items-center rounded-xl px-2.5 text-[#2D3748]/80 hover:text-[#D64045] dark:text-[#F4EFE6]/80 dark:hover:text-[#E9B44C]"
            >
              Menu
            </Link>
            <a
              href="#vibe"
              className="inline-flex min-h-[44px] items-center rounded-xl px-2.5 text-[#2D3748]/80 hover:text-[#D64045] dark:text-[#F4EFE6]/80 dark:hover:text-[#E9B44C]"
            >
              Vibe
            </a>
            <a
              href="#visit"
              className="inline-flex min-h-[44px] items-center rounded-xl px-2.5 text-[#2D3748]/80 hover:text-[#D64045] dark:text-[#F4EFE6]/80 dark:hover:text-[#E9B44C]"
            >
              Visit
            </a>
            <a
              href={buildTelHref(config.business.phoneDisplay)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-2.5 text-[#2D3748]/80 hover:text-[#D64045] dark:text-[#F4EFE6]/80 dark:hover:text-[#E9B44C]"
            >
              <Phone className="h-3.5 w-3.5" />
              <span className="tabular-nums">{config.business.phoneDisplay}</span>
            </a>
            <Link
              to="/admin"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#DFD8C8] bg-[#FDFBF7] px-3.5 text-xs font-semibold text-[#2D3748]/75 transition-colors hover:border-[#D64045] hover:text-[#D64045] dark:border-[#3A332C] dark:bg-[#29241F] dark:text-[#F4EFE6]/80 dark:hover:border-[#E9B44C] dark:hover:text-[#E9B44C]"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>Demo Admin</span>
            </Link>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-[#E4DDD0] pt-5 text-center text-xs text-[#2D3748]/60 dark:border-[#36302A] dark:text-[#F4EFE6]/55 sm:mt-8 sm:flex-row sm:text-left">
          <p>
            &copy; {CURRENT_YEAR} {config.business.name}, {config.business.city}. All
            rights reserved.
          </p>
          <p>Centralized demo brochure • Built for quick client customization</p>
        </div>
      </div>
    </footer>
  )
}
