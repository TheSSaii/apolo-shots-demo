import { assetUrl } from '../utils/asset'
export function Band() {
  return (
    <section id="tamanos" className="relative isolate overflow-hidden border-y border-line">
      <div className="duotone duotone-soft absolute inset-0 -z-10" aria-hidden="true">
        <img src={assetUrl('images/place-1.jpg')} alt="" loading="lazy" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-ink/65 md:bg-ink/60" />

      <div className="relative mx-auto grid max-w-[1320px] items-end gap-8 px-5 py-20 md:grid-cols-12 md:gap-6 md:px-10 md:py-28">
        <div className="md:col-span-4">
          <p className="max-w-[34ch] text-sm leading-relaxed text-porcelain/90">
            Ocho, doce, dieciséis y veinticuatro onzas. El de 24 incluye dos jeringas con el licor
            que elijas.
          </p>
        </div>
        <p className="font-display text-[clamp(3rem,7.4vw,6rem)] leading-[0.92] tracking-[-0.02em] md:col-span-8 md:text-right">
          Del 8 al 24.
        </p>
      </div>
    </section>
  )
}
