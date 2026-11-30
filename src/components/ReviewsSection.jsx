import { ExternalLink, MessageSquarePlus, Quote, Star } from 'lucide-react'
import { useCafe } from '../context/useCafe'
import { externalLinkProps } from '../utils/links'

function GoogleGIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.87-3a7.17 7.17 0 0 1-10.67-3.77H1.4v3.09A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.39 14.33a7.2 7.2 0 0 1 0-4.66V6.58H1.4a12 12 0 0 0 0 10.84l3.99-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.4 6.58l3.99 3.09A7.15 7.15 0 0 1 12 4.75Z"
      />
    </svg>
  )
}

function StarRow({ count = 5, size = 'sm' }) {
  const cls = size === 'lg' ? 'h-5 w-5' : 'h-3.5 w-3.5'
  return (
    <div
      className="inline-flex items-center gap-0.5 text-[#D4AF37]"
      aria-label={`${count} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, idx) => (
        <Star
          key={idx}
          className={`${cls} ${idx < count ? 'fill-current' : 'opacity-30'}`}
        />
      ))}
    </div>
  )
}

export function ReviewsSection() {
  const { config } = useCafe()
  const reviews = config.googleReviews
  if (!reviews) return null

  return (
    <section
      id="reviews"
      className="bg-[#FBF8F3] py-12 transition-colors duration-200 dark:bg-[#12100E] md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Rating Summary Card */}
        <div className="rounded-2xl border border-[#E5DBC9] bg-[#F3ECE1] p-5 dark:border-[#D4AF37]/25 dark:bg-[#1D1815] dark:shadow-[0_0_24px_rgba(212,175,55,0.1)] sm:p-7">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DFD4C0] bg-[#FBF8F3] px-3 py-1 text-xs font-bold text-[#1F1A17] dark:border-[#D4AF37]/25 dark:bg-[#12100E] dark:text-[#F5EFE6]">
                <GoogleGIcon />
                <span>Google Reviews</span>
              </div>

              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-display text-5xl font-bold leading-none text-[#1F1A17] dark:text-[#D4AF37]">
                  {reviews.rating}
                </span>
                <div className="space-y-1">
                  <StarRow count={5} size="lg" />
                  <p className="text-xs font-semibold text-[#5E544E] dark:text-[#B8AFA6] sm:text-sm">
                    Based on{' '}
                    <span className="font-bold text-[#1F1A17] dark:text-[#F5EFE6]">
                      {reviews.totalReviews}+ Google reviews
                    </span>{' '}
                    • {reviews.pricePerPerson}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-0.5">
                {reviews.serviceHighlights.map((service) => (
                  <span
                    key={service}
                    className="inline-flex items-center rounded-xl border border-[#E5DBC9] bg-[#FBF8F3] px-3 py-1 text-xs font-semibold text-[#1F1A17] dark:border-[#D4AF37]/20 dark:bg-[#12100E] dark:text-[#F5EFE6]/90"
                  >
                    ✓ {service}
                  </span>
                ))}
              </div>
            </div>

            {/* Review Action Buttons */}
            <div className="flex flex-col gap-2.5 sm:flex-row md:flex-col lg:flex-row">
              <a
                href={reviews.reviewUrl}
                {...externalLinkProps()}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#8E1E1E] px-5 py-3 text-sm font-bold text-[#F5EFE6] shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#A62626]"
              >
                <MessageSquarePlus className="h-4 w-4 shrink-0" />
                <span>Write a Review</span>
              </a>

              <a
                href={reviews.reviewUrl}
                {...externalLinkProps()}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#DFD4C0] bg-[#FBF8F3] px-4 py-3 text-sm font-bold text-[#1F1A17] transition-colors hover:border-[#8E1E1E] dark:border-[#D4AF37]/30 dark:bg-[#12100E] dark:text-[#F5EFE6] dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]"
              >
                <span>See All {reviews.totalReviews}+ Reviews</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-75" />
              </a>
            </div>
          </div>
        </div>

        {/* Review Cards Grid */}
        <div className="-mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 scrollbar-hide md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
          {reviews.items.map((review) => (
            <article
              key={review.id}
              className="flex w-[84vw] max-w-[330px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[#E5DBC9] bg-[#F3ECE1] p-5 dark:border-[#D4AF37]/20 dark:bg-[#1D1815] md:w-auto md:max-w-none"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 font-display text-base font-bold text-[#1F1A17] dark:text-[#D4AF37]">
                      {review.initials}
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-base font-bold text-[#1F1A17] dark:text-[#F5EFE6]">
                        {review.author}
                      </h3>
                      <p className="text-[11px] font-medium text-[#5E544E] dark:text-[#B8AFA6]">
                        {review.timeAgo}
                      </p>
                    </div>
                  </div>
                  <Quote className="h-4 w-4 shrink-0 text-[#D4AF37]/50" />
                </div>

                <div className="mt-3">
                  <StarRow count={review.rating} />
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-[#5E544E] dark:text-[#B8AFA6]">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              {review.dishTag && (
                <div className="mt-4 border-t border-[#E2D7C5] pt-3 dark:border-[#D4AF37]/15">
                  <span className="inline-block rounded-lg border border-[#E5DBC9] bg-[#FBF8F3] px-2.5 py-1 text-[11px] font-semibold text-[#5E544E] dark:border-[#D4AF37]/15 dark:bg-[#12100E] dark:text-[#B8AFA6]">
                    Ordered: {review.dishTag}
                  </span>
                </div>
              )}
            </article>
          ))}
        </div>

        <p className="mt-2 text-center text-xs font-medium text-[#5E544E]/75 dark:text-[#B8AFA6]/60 md:hidden">
          Swipe left to read more reviews &rarr;
        </p>
      </div>
    </section>
  )
}
