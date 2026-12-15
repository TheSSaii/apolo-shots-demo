import { business, locations, whatsappMessages } from '../data/business'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { InstagramIcon, WhatsAppIcon } from './Icons'

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[1320px] px-5 py-14 md:px-10 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-[2rem] italic leading-none">Apolo</span>
              <span className="text-[10px] tracking-[0.3em] text-muted">SHOTS</span>
            </div>
            <p className="mt-4 max-w-[32ch] text-sm leading-relaxed text-muted">
              Granizados, micheladas y shots. Dos sedes en el área metropolitana, una misma carta.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={buildWhatsAppUrl(business.phone.raw, whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex size-10 items-center justify-center rounded-full border border-line transition-colors hover:border-neon hover:text-neon"
                aria-label="Escribir por WhatsApp"
              >
                <WhatsAppIcon className="size-4" />
              </a>
              <a
                href={business.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex size-10 items-center justify-center rounded-full border border-line transition-colors hover:border-neon hover:text-neon"
                aria-label={`Instagram ${business.instagram.handle}`}
              >
                <InstagramIcon className="size-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h2 className="text-[11px] text-muted">Sedes</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {locations.map((location) => (
                <li key={location.id}>
                  <a
                    href={location.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-porcelain/85 transition-colors hover:text-neon"
                  >
                    {location.name}
                    <span className="mt-0.5 block text-[12px] text-muted">{location.address}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-[11px] text-muted">Contacto</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={`tel:${business.phone.tel}`} className="text-porcelain/85 transition-colors hover:text-neon">
                  {business.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={business.google.reviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-porcelain/85 transition-colors hover:text-neon"
                >
                  Reseñas en Google
                </a>
              </li>
              <li>
                <a
                  href={business.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-porcelain/85 transition-colors hover:text-neon"
                >
                  {business.instagram.handle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-line pt-7 md:flex-row md:items-start md:justify-between">
          <p className="max-w-[62ch] text-[11px] leading-relaxed text-muted/85">
            {business.legal}{' '}
            <span className="text-muted/80">Los precios pueden variar sin previo aviso.</span>
          </p>
          <p className="shrink-0 text-[11px] text-muted/85">© 2026 Apolo Shots</p>
        </div>
      </div>
    </footer>
  )
}
