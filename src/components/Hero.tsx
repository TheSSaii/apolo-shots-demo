import { business, whatsappMessages } from '../data/business'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { BrandMark } from './BrandMark'
import { StarIcon, WhatsAppIcon } from './Icons'
import { assetUrl } from '../utils/asset'

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-[72px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-24 size-[560px] rounded-full opacity-50 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(224,36,143,0.3), transparent 65%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 size-[520px] rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(79,209,232,0.24), transparent 65%)' }}
      />

      <div className="relative mx-auto grid max-w-[1320px] items-center gap-9 px-5 pb-14 pt-7 md:grid-cols-12 md:gap-6 md:px-10 md:pb-24 md:pt-16 lg:min-h-[84svh]">
        <div className="md:col-span-7">
          <h1 className="animate-rise font-display text-[clamp(3rem,8.4vw,6.6rem)] font-normal leading-[0.94] tracking-[-0.02em]">
            La noche
            <br />
            se sirve fría.
          </h1>

          <p className="mt-7 max-w-[34rem] animate-rise text-base leading-relaxed text-muted [animation-delay:120ms] md:text-[17px]">
            Granizados, micheladas y shots en Bello y Popular. Dos sedes con la misma carta, desde
            las cuatro de la tarde.
          </p>

          <div className="mt-9 flex animate-rise flex-wrap items-center gap-x-6 gap-y-4 [animation-delay:220ms]">
            <a
              href={buildWhatsAppUrl(business.phone.raw, whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-porcelain px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-white"
            >
              <WhatsAppIcon className="size-4" />
              Pedir por WhatsApp
            </a>
            <a
              href="#carta"
              className="text-sm text-porcelain/75 underline decoration-line decoration-1 underline-offset-[7px] transition-colors hover:text-porcelain hover:decoration-neon"
            >
              Ver la carta
            </a>
          </div>

          <div className="mt-9 flex animate-rise flex-wrap items-center gap-x-4 gap-y-2.5 text-xs text-muted [animation-delay:320ms]">
            <span className="inline-flex items-center gap-2">
              <span className="flex items-center gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, index) => (
                  <StarIcon key={index} className="size-3 text-gold" />
                ))}
              </span>
              <span>
                <span className="text-porcelain">4,6</span> en Google, 7 reseñas
              </span>
            </span>
            <span className="hidden h-3 w-px bg-line sm:block" aria-hidden="true" />
            <span className="inline-flex items-center gap-3">
              Bello y Popular
              <span className="rounded-full border border-gold/30 px-2 py-0.5 text-[10px] tracking-[0.08em] text-gold">
                +18
              </span>
            </span>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="relative mx-auto aspect-square w-full max-w-[290px] animate-halo [animation-delay:180ms] sm:max-w-[360px] md:max-w-none">
            <div
              aria-hidden="true"
              className="absolute inset-[8%] rounded-full opacity-60 blur-2xl"
              style={{ background: 'radial-gradient(circle, rgba(79,209,232,0.35), rgba(224,36,143,0.25) 60%, transparent 75%)' }}
            />
            <BrandMark className="absolute inset-0 size-full" />

            <div className="absolute inset-[15%] overflow-hidden rounded-full ring-1 ring-white/10">
              <img
                src={assetUrl('images/place-3.jpg')}
                alt="Dos micheladas servidas con escarchado azul y cerezas"
                className="size-full object-cover"
                fetchPriority="high"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent"
              />
            </div>

            <div className="absolute -bottom-1 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-line bg-ink/85 px-4 py-2 text-[11px] text-muted">
              <span className="size-1.5 rounded-full bg-hot" aria-hidden="true" />
              Michelada envenenada
              <span className="font-display text-[13px] text-porcelain">$8.000</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
