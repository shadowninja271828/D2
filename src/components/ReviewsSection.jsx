import { ExternalLink, MessageSquarePlus, Quote, Star } from 'lucide-react'
import { useCafe } from '../context/useCafe'
import { externalLinkProps } from '../utils/links'

function GoogleGIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0"
    >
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
      className="inline-flex items-center gap-0.5 text-[#E9B44C]"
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
      className="bg-[#FDFBF7] py-12 transition-colors duration-200 dark:bg-[#181512] md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Rating Summary Card */}
        <div className="rounded-2xl border border-[#EAE3D5] bg-[#F4F1EA] p-5 dark:border-[#36302A] dark:bg-[#231F1B] sm:p-7">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E5DFD2] bg-[#FDFBF7] px-3 py-1 text-xs font-bold text-[#2D3748] dark:border-[#3A332C] dark:bg-[#181512] dark:text-[#F4EFE6]">
                <GoogleGIcon />
                <span>Google Reviews</span>
              </div>

              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-display text-4xl font-bold leading-none text-[#2D3748] dark:text-[#F4EFE6] sm:text-5xl">
                  {reviews.rating}
                </span>
                <div className="space-y-1">
                  <StarRow count={5} size="lg" />
                  <p className="text-xs font-semibold text-[#2D3748]/75 dark:text-[#F4EFE6]/70 sm:text-sm">
                    Based on <span className="font-bold text-[#2D3748] dark:text-[#F4EFE6]">{reviews.totalReviews} Google reviews</span> • {reviews.pricePerPerson}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-0.5">
                {reviews.serviceHighlights.map((service) => (
                  <span
                    key={service}
                    className="inline-flex items-center rounded-xl bg-[#FDFBF7] px-3 py-1 text-xs font-semibold text-[#2D3748]/85 dark:bg-[#181512] dark:text-[#F4EFE6]/85"
                  >
                    ✓ {service}
                  </span>
                ))}
              </div>
            </div>

            {/* Review Action Buttons (44px+ Mobile Tap Targets) */}
            <div className="flex flex-col gap-2.5 sm:flex-row md:flex-col lg:flex-row">
              <a
                href={reviews.reviewUrl}
                {...externalLinkProps()}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#D64045] px-5 py-3 text-sm font-bold text-[#FDFBF7] shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#c1353a]"
              >
                <MessageSquarePlus className="h-4 w-4 shrink-0" />
                <span>Write a Review</span>
              </a>

              <a
                href={reviews.reviewUrl}
                {...externalLinkProps()}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#DFD8C8] bg-[#FDFBF7] px-4 py-3 text-sm font-bold text-[#2D3748] transition-colors hover:border-[#D64045] hover:text-[#D64045] dark:border-[#3A332C] dark:bg-[#181512] dark:text-[#F4EFE6] dark:hover:border-[#E9B44C] dark:hover:text-[#E9B44C]"
              >
                <span>See All {reviews.totalReviews} Reviews</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-75" />
              </a>
            </div>
          </div>
        </div>

        {/* Review Cards Grid (Swipeable on Mobile, 3-Col on Desktop) */}
        <div className="-mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 scrollbar-hide md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
          {reviews.items.map((review) => (
            <article
              key={review.id}
              className="flex w-[84vw] max-w-[330px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[#EAE3D5] bg-[#F4F1EA]/80 p-5 dark:border-[#36302A] dark:bg-[#231F1B] md:w-auto md:max-w-none"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E9B44C]/35 font-display text-sm font-bold text-[#2D3748] dark:bg-[#E9B44C]/25 dark:text-[#E9B44C]">
                      {review.initials}
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-sm font-bold text-[#2D3748] dark:text-[#F4EFE6]">
                        {review.author}
                      </h3>
                      <p className="text-[11px] font-medium text-[#2D3748]/60 dark:text-[#F4EFE6]/55">
                        {review.timeAgo}
                      </p>
                    </div>
                  </div>
                  <Quote className="h-4 w-4 shrink-0 text-[#D64045]/45 dark:text-[#E9B44C]/45" />
                </div>

                <div className="mt-3">
                  <StarRow count={review.rating} />
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-[#2D3748]/80 dark:text-[#F4EFE6]/75">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              {review.dishTag && (
                <div className="mt-4 border-t border-[#E6DFD1] pt-3 dark:border-[#36302A]">
                  <span className="inline-block rounded-lg bg-[#FDFBF7] px-2.5 py-1 text-[11px] font-semibold text-[#2D3748]/75 dark:bg-[#181512] dark:text-[#F4EFE6]/70">
                    Ordered: {review.dishTag}
                  </span>
                </div>
              )}
            </article>
          ))}
        </div>

        <p className="mt-2 text-center text-xs font-medium text-[#2D3748]/55 dark:text-[#F4EFE6]/50 md:hidden">
          Swipe left to read more reviews &rarr;
        </p>
      </div>
    </section>
  )
}
