import { Clock, Lock, MapPin, Navigation, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCafe } from '../context/useCafe'
import { buildTelHref, buildWhatsappUrl, externalLinkProps } from '../utils/links'
import { GoldDiamondDivider } from './GoldDiamondDivider'
import { FacebookIcon, InstagramIcon } from './SocialIcons'
import { ZarveraEmblem } from './ZarveraEmblem'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const { config } = useCafe()
  const whatsappHref = buildWhatsappUrl(
    config.business.whatsappNumber,
    config.business.whatsappDefaultMessage
  )

  return (
    <footer
      id="visit"
      className="relative overflow-hidden bg-[#12100E] pb-10 pt-20 text-[#F5EFE6] sm:pt-24"
    >
      {/* Subtle Ambient Gold Bottom Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-64 w-[32rem] -translate-x-1/2 rounded-full bg-[#D4AF37]/[0.05] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        {/* 3-Column Editorial Luxury Footer */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Quick Links */}
          <div className="order-2 flex flex-col items-center gap-3 text-center lg:order-1 lg:col-span-3">
            <a
              href="#top"
              className="inline-flex min-h-[40px] items-center text-[11px] font-semibold tracking-[0.22em] text-[#B8AFA6] uppercase transition-colors hover:text-[#E4C590]"
            >
              Home
            </a>
            <a
              href="#specialties"
              className="inline-flex min-h-[40px] items-center text-[11px] font-semibold tracking-[0.22em] text-[#B8AFA6] uppercase transition-colors hover:text-[#E4C590]"
            >
              Specialties
            </a>
            <a
              href="#story"
              className="inline-flex min-h-[40px] items-center text-[11px] font-semibold tracking-[0.22em] text-[#B8AFA6] uppercase transition-colors hover:text-[#E4C590]"
            >
              Our Story
            </a>
            <Link
              to="/order"
              className="inline-flex min-h-[40px] items-center text-[11px] font-semibold tracking-[0.22em] text-[#E4C590] uppercase transition-colors hover:text-[#F5EFE6]"
            >
              Order &amp; QR Menu
            </Link>
            <Link
              to="/admin"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#B8AFA6]/80 uppercase transition-colors hover:text-[#E4C590]"
            >
              <Lock className="h-3 w-3" />
              <span>Admin</span>
            </Link>
          </div>

          {/* Center Framed Brand & Visit Card */}
          <div className="order-1 border border-[#D4AF37]/25 bg-[#1D1815] px-6 py-10 text-center shadow-[0_0_32px_rgba(212,175,55,0.08)] sm:px-10 sm:py-12 lg:order-2 lg:col-span-6">
            <div className="flex justify-center">
              <ZarveraEmblem />
            </div>

            <GoldDiamondDivider className="my-6" />

            <div className="space-y-2.5 text-sm text-[#B8AFA6]">
              <p className="mx-auto flex max-w-sm items-start justify-center gap-2 leading-relaxed text-[#F5EFE6]/90">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>{config.business.address}</span>
              </p>

              <p className="flex items-center justify-center gap-2 text-xs font-medium tracking-wide text-[#B8AFA6] sm:text-sm">
                <Clock className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                <span>Opening Hours: 11:00 AM – 11:00 PM Daily</span>
              </p>

              <p className="pt-1">
                <a
                  href={buildTelHref(config.business.phoneDisplay)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 font-display text-2xl font-semibold tabular-nums text-[#E4C590] transition-colors hover:text-[#F5EFE6]"
                >
                  <Phone className="h-4 w-4 text-[#D4AF37]" />
                  <span>{config.business.phoneDisplay}</span>
                </a>
              </p>
            </div>

            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/order"
                className="inline-flex min-h-[46px] w-full items-center justify-center rounded-[2px] border border-[#E4C590] bg-[#E4C590] px-6 py-2.5 text-[11px] font-bold tracking-[0.2em] text-[#12100E] uppercase transition-colors hover:bg-transparent hover:text-[#E4C590] sm:w-auto"
              >
                Order / Table QR
              </Link>
              <a
                href={config.business.mapsExternalUrl}
                {...externalLinkProps()}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[2px] border border-[#D4AF37]/45 bg-[#12100E] px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#E4C590] uppercase transition-colors hover:border-[#E4C590] sm:w-auto"
              >
                <Navigation className="h-3.5 w-3.5" />
                <span>Google Maps</span>
              </a>
            </div>
          </div>

          {/* Right Socials & Connect */}
          <div className="order-3 flex flex-col items-center gap-3 text-center lg:col-span-3">
            <a
              href={config.business.instagramUrl}
              {...externalLinkProps()}
              className="inline-flex min-h-[40px] items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#B8AFA6] uppercase transition-colors hover:text-[#E4C590]"
            >
              <InstagramIcon className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>Instagram</span>
            </a>
            <a
              href={config.business.facebookUrl}
              {...externalLinkProps()}
              className="inline-flex min-h-[40px] items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#B8AFA6] uppercase transition-colors hover:text-[#E4C590]"
            >
              <FacebookIcon className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>Facebook</span>
            </a>
            <a
              href={whatsappHref}
              {...externalLinkProps()}
              className="inline-flex min-h-[40px] items-center text-[11px] font-semibold tracking-[0.22em] text-[#B8AFA6] uppercase transition-colors hover:text-[#E4C590]"
            >
              WhatsApp Desk
            </a>
            <a
              href={config.googleReviews.reviewUrl}
              {...externalLinkProps()}
              className="inline-flex min-h-[40px] items-center text-[11px] font-semibold tracking-[0.22em] text-[#B8AFA6] uppercase transition-colors hover:text-[#E4C590]"
            >
              Google Reviews ({config.googleReviews.rating} ★)
            </a>
            <p className="pt-1 text-[11px] font-medium text-[#D4AF37]/80">
              {config.business.instagramHandle}
            </p>
          </div>
        </div>

        {/* Bottom Copyright & Subtle Crowncraft Credit */}
        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-[#D4AF37]/15 pt-6 text-center text-xs text-[#B8AFA6]/80 sm:flex-row sm:text-left">
          <p>
            &copy; {CURRENT_YEAR} {config.business.name}, {config.business.city}. All rights reserved.
          </p>
          <p className="text-[11px] tracking-wide text-[#B8AFA6]/75">
            Crafted by <span className="font-semibold text-[#E4C590]">Crowncraft</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
