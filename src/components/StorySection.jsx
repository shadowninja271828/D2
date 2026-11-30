import { motion } from 'framer-motion'
import { MessageCircle, Phone, Sparkles, Star } from 'lucide-react'
import { useCafe } from '../context/useCafe'
import { buildTelHref, buildWhatsappUrl, externalLinkProps } from '../utils/links'
import { GoldDiamondDivider } from './GoldDiamondDivider'

export function StorySection() {
  const { config } = useCafe()
  const story = config.story

  const banquetWhatsappHref = buildWhatsappUrl(
    config.business.whatsappNumber,
    `Hi ${config.business.name}! 🍽️ I'd like to enquire about family reservations or special event / banquet catering.`
  )

  return (
    <section
      id="story"
      className="relative overflow-hidden bg-[#12100E] py-20 text-[#F5EFE6] sm:py-28"
    >
      {/* Subtle warm ambient gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#D4AF37]/[0.06] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-center lg:col-span-6 lg:text-left"
          >
            <p className="text-[11px] font-semibold tracking-[0.28em] text-[#E4C590] uppercase sm:text-xs">
              {story.eyebrow}
            </p>

            <GoldDiamondDivider
              align="center"
              className="mt-3 mb-5 lg:justify-start"
            />

            <h2 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-[#F5EFE6] sm:text-5xl">
              {story.headline}
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-[#F5EFE6]/85 sm:text-base">
              {story.lead}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#B8AFA6] sm:text-base">
              {story.body}
            </p>

            {/* Special Events & Banquet Highlight Callout */}
            <div className="mt-6 rounded-xl border border-[#D4AF37]/20 bg-[#1D1815] p-4 text-left shadow-[0_0_24px_rgba(212,175,55,0.06)] sm:p-5">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#12100E] text-[#D4AF37]">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-lg font-semibold leading-snug text-[#E4C590]">
                    Special Events &amp; Banquet Catering
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#B8AFA6] sm:text-sm">
                    {story.cateringNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Reservation Phone & Event Inquiry */}
            <div className="mt-8 flex flex-col items-center gap-5 sm:flex-row sm:justify-center lg:justify-start">
              <div className="text-center lg:text-left">
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B8AFA6] uppercase">
                  Book Through Call
                </p>
                <a
                  href={buildTelHref(config.business.phoneDisplay)}
                  className="mt-1 inline-flex items-center gap-2 font-display text-2xl font-semibold tabular-nums text-[#E4C590] transition-colors hover:text-[#F5EFE6] sm:text-3xl"
                >
                  <Phone className="h-4 w-4 text-[#D4AF37]" />
                  <span>{config.business.phoneDisplay}</span>
                </a>
              </div>

              <span
                aria-hidden="true"
                className="hidden h-10 w-px bg-[#D4AF37]/25 sm:block"
              />

              <a
                href={banquetWhatsappHref}
                {...externalLinkProps()}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[2px] border border-[#D4AF37]/70 bg-transparent px-6 py-3 text-[11px] font-semibold tracking-[0.2em] text-[#E4C590] uppercase transition-colors hover:bg-[#D4AF37] hover:text-[#12100E]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Event Inquiry</span>
              </a>
            </div>
          </motion.div>

          {/* Right Framed Dark-Luxe Ambience Visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
            className="relative mx-auto w-full max-w-lg pb-8 lg:col-span-6 lg:max-w-none lg:pb-6"
          >
            {/* Gold Architectural Offset Frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-2.5 -top-2.5 bottom-10 left-5 border border-[#D4AF37]/30 sm:-right-4 sm:-top-4 sm:bottom-10 sm:left-8"
            />

            <div className="relative overflow-hidden border border-[#D4AF37]/25 bg-[#1D1815] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
              <img
                src={story.image}
                alt={story.imageAlt}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover sm:aspect-[4/4.3]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12100E]/75 via-transparent to-transparent"
              />
            </div>

            {/* Subtle Floating Gold Diner Rating Badge */}
            <a
              href={config.googleReviews.reviewUrl}
              {...externalLinkProps()}
              className="absolute bottom-0 left-3 z-10 inline-flex items-center gap-3 border border-[#D4AF37]/50 bg-[#12100E]/95 px-4 py-3 text-left shadow-[0_14px_34px_rgba(0,0,0,0.7)] backdrop-blur-sm transition-colors hover:border-[#E4C590] sm:bottom-1 sm:left-6 sm:px-5 sm:py-3.5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#1D1815] text-[#D4AF37]">
                <Star className="h-4 w-4 fill-[#D4AF37]" />
              </span>
              <div>
                <p className="font-display text-lg font-semibold leading-tight text-[#E4C590] sm:text-xl">
                  {config.googleReviews.rating} ★ • {config.googleReviews.totalReviews}+ Happy Diners
                </p>
                <p className="mt-0.5 text-[11px] font-medium tracking-wide text-[#B8AFA6]">
                  Rated on Google • Saradapally, Tarkeshwar
                </p>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
