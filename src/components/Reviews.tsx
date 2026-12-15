import { business, reviews } from '../data/business'
import { StarIcon } from './Icons'

export function Reviews() {
  return (
    <section id="resenas" className="scroll-mt-24 border-t border-line py-16 md:py-24">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 md:grid-cols-12 md:gap-8 md:px-10">
        <div className="md:col-span-4">
          <h2 className="sr-only">Reseñas de clientes</h2>
          <div className="flex items-end gap-4">
            <p className="font-display text-[5.5rem] leading-[0.8] tracking-[-0.03em]">4,6</p>
            <div className="pb-2">
              <span className="flex items-center gap-1" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, index) => (
                  <StarIcon key={index} className="size-3.5 text-gold" />
                ))}
              </span>
              <p className="mt-2 whitespace-nowrap text-xs text-muted">7 reseñas en Google</p>
            </div>
          </div>
          <a
            href={business.google.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block text-sm text-porcelain/80 underline decoration-line underline-offset-[6px] transition-colors hover:text-porcelain hover:decoration-neon"
          >
            Ver las reseñas en Google
          </a>
        </div>

        <div className="md:col-span-8">
          <ul className="grid gap-8 sm:grid-cols-3 sm:gap-6">
            {reviews.map((review) => {
              const isEmoji = !/[a-záéíóúñ]/i.test(review.text)
              return (
                <li key={review.name} className="border-t border-line pt-5">
                  <blockquote
                    className={
                      isEmoji
                        ? 'text-[2rem] leading-none'
                        : 'font-display text-[1.4rem] leading-[1.3] text-porcelain/95'
                    }
                  >
                    {isEmoji ? review.text : `“${review.text}”`}
                  </blockquote>
                  <footer className="mt-4 text-[11px] leading-relaxed text-muted">
                    <span className="block text-porcelain/80">{review.name}</span>
                    {review.meta}
                  </footer>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
