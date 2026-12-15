import { business, locations, whatsappMessages } from '../data/business'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { getOpenStatus, useClock } from '../hooks/useOpenStatus'
import { PinIcon, WhatsAppIcon } from './Icons'

export function Locations() {
  const now = useClock()

  return (
    <section id="sedes" className="scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <header className="grid gap-5 md:grid-cols-12 md:items-end md:gap-6">
          <h2 className="font-display text-[clamp(2.6rem,6vw,4.6rem)] leading-[0.95] tracking-[-0.02em] md:col-span-6">
            Dos sedes
          </h2>
          <p className="max-w-[44ch] text-sm leading-relaxed text-muted md:col-span-5 md:col-start-8 md:pb-2">
            La misma carta, la misma fiesta. Elige la que te quede más cerca y escribe al mismo
            WhatsApp.
          </p>
        </header>

        <div className="mt-11 grid border-t border-line md:grid-cols-2 md:mt-14">
          {locations.map((location, index) => {
            const status = getOpenStatus(location, now)
            return (
              <article
                key={location.id}
                className={`py-9 md:py-11 ${
                  index === 1
                    ? 'border-t border-line md:border-l md:border-t-0 md:pl-12'
                    : 'md:pr-12'
                }`}
              >
                <h3 className="font-display text-[2.25rem] leading-none tracking-[-0.01em] md:text-[3rem]">
                  {location.name}
                </h3>

                <p className="mt-3 text-sm text-porcelain/85">{location.address}</p>
                <p className="text-sm text-muted">{location.city}</p>

                <p className="mt-4 inline-flex items-start gap-2 text-[11px] text-muted">
                  <span
                    className={`mt-1.5 size-1.5 shrink-0 rounded-full ${
                      status.open ? 'bg-neon' : 'bg-muted/50'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{status.label}</span>
                </p>

                <p className="mt-5 flex max-w-[40ch] items-start gap-2 text-sm leading-relaxed text-muted">
                  <PinIcon className="mt-0.5 size-4 shrink-0 text-porcelain/50" />
                  {location.reference}
                </p>

                <dl className="mt-7 space-y-2.5 border-t border-line pt-6 text-[13px]">
                  {location.hours.map((row) => (
                    <div key={row.days} className="flex items-baseline justify-between gap-4">
                      <dt className="text-muted">{row.days}</dt>
                      <dd className={row.closed ? 'text-muted/80' : 'text-porcelain'}>
                        {row.hours}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={location.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm transition-colors hover:border-neon hover:text-neon"
                  >
                    Cómo llegar
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      business.phone.raw,
                      whatsappMessages.location(location.name),
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-porcelain px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-white"
                  >
                    <WhatsAppIcon className="size-4" />
                    Pedir aquí
                  </a>
                </div>
              </article>
            )
          })}
        </div>

        <p className="mt-8 text-[11px] leading-relaxed text-muted/85">{business.hoursNote}</p>
      </div>
    </section>
  )
}
