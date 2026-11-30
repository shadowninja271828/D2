import { Lock, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useRestaurant } from '../context/useRestaurant'
import { buildTelHref } from '../utils/links'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const { config } = useRestaurant()

  return (
    <footer className="border-t border-[#E8E2D6] bg-[#F4F1EA] text-[#2D3748]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Brand Block */}
          <div className="flex items-center gap-3.5">
            <img
              src={config.business.logoUrl}
              alt={`${config.business.name} logo`}
              className="h-14 w-14 rounded-full border-2 border-[#E9B44C]/60 bg-white object-cover shadow-xs"
            />
            <div>
              <p className="font-display text-xl font-bold text-[#2D3748]">
                {config.business.name}
              </p>
              <p className="text-xs font-semibold text-[#D64045]">
                {config.business.tagline}
              </p>
              <p className="mt-1 flex items-center gap-1 text-xs text-[#2D3748]/70">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D64045]" />
                <span>{config.business.address}</span>
              </p>
            </div>
          </div>

          {/* Navigation & Demo Admin Trigger */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
            <a href="#menu" className="text-[#2D3748]/80 hover:text-[#D64045]">
              Menu
            </a>
            <a href="#vibe" className="text-[#2D3748]/80 hover:text-[#D64045]">
              Vibe
            </a>
            <a href="#visit" className="text-[#2D3748]/80 hover:text-[#D64045]">
              Visit
            </a>
            <a
              href={buildTelHref(config.business.phoneDisplay)}
              className="inline-flex items-center gap-1 text-[#2D3748]/80 hover:text-[#D64045]"
            >
              <Phone className="h-3.5 w-3.5" />
              <span className="tabular-nums">{config.business.phoneDisplay}</span>
            </a>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD8C8] bg-[#FDFBF7] px-3 py-1.5 text-xs font-semibold text-[#2D3748]/75 transition-colors hover:border-[#D64045] hover:text-[#D64045]"
            >
              <Lock className="h-3 w-3" />
              <span>Demo Admin</span>
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[#E4DDD0] pt-5 text-xs text-[#2D3748]/60 sm:flex-row">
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
