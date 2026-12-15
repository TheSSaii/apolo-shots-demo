import { business, steps, whatsappMessages } from '../data/business'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { BrandMark } from './BrandMark'
import { WhatsAppIcon } from './Icons'

export function OrderCta() {
  return (
    <section id="pedir" className="scroll-mt-24 border-t border-line bg-ink-2 py-16 md:py-24">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 md:grid-cols-12 md:gap-8 md:px-10">
        <div className="md:col-span-7">
          <h2 className="max-w-[16ch] font-display text-[clamp(2.4rem,5vw,4rem)] leading-[1.02] tracking-[-0.02em]">
            Pide sin bajarte del plan.
          </h2>

          <ol className="mt-10 grid gap-7 sm:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="border-t border-line pt-4">
                <span className="font-display text-lg text-neon" aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className="mt-2 text-[15px] font-medium text-porcelain">{step.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative overflow-hidden border border-line bg-ink-3 p-7 md:col-span-5 md:p-9">
          <BrandMark
            className="pointer-events-none absolute -bottom-24 -right-24 size-64 opacity-25"
            withStar={false}
            glow={false}
          />

          <p className="relative text-[11px] text-muted">Atención por WhatsApp</p>
          <p className="relative mt-3 whitespace-nowrap font-display text-[clamp(1.6rem,3.4vw,2.1rem)] leading-none tracking-[-0.01em]">
            {business.phone.display}
          </p>
          <p className="relative mt-3 text-[13px] leading-relaxed text-muted">
            Pedidos, disponibilidad y sabores del día. Bello y Popular.
          </p>

          <a
            href={buildWhatsAppUrl(business.phone.raw, whatsappMessages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="relative mt-7 inline-flex items-center gap-2.5 rounded-full bg-porcelain px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-white"
          >
            <WhatsAppIcon className="size-4" />
            Escribir ahora
          </a>

          <p className="relative mt-6 text-[11px] text-muted/85">
            Venta exclusiva a mayores de 18 años.
          </p>
        </div>
      </div>
    </section>
  )
}
