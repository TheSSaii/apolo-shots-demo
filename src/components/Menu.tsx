import { useState } from 'react'
import type { KeyboardEvent } from 'react'
import { business, menu, whatsappMessages } from '../data/business'
import { buildWhatsAppUrl, formatPrice } from '../utils/whatsapp'
import { WhatsAppIcon } from './Icons'

export function MenuSection() {
  const [active, setActive] = useState(menu[0].id)
  const category = menu.find((item) => item.id === active) ?? menu[0]

  const selectCategory = (id: string) => {
    setActive(id)
    requestAnimationFrame(() => {
      const section = document.getElementById('carta')
      const panel = document.getElementById(`panel-${id}`)
      if (!section || !panel) return

      const sectionTop = section.getBoundingClientRect().top + window.scrollY
      if (window.scrollY < sectionTop + 160) return

      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const top = panel.getBoundingClientRect().top + window.scrollY - 136
      window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' })
    })
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const current = menu.findIndex((item) => item.id === active)
    let next = current

    if (event.key === 'ArrowRight') next = (current + 1) % menu.length
    else if (event.key === 'ArrowLeft') next = (current - 1 + menu.length) % menu.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = menu.length - 1
    else return

    event.preventDefault()
    selectCategory(menu[next].id)
    requestAnimationFrame(() => document.getElementById(`tab-${menu[next].id}`)?.focus())
  }

  return (
    <section id="carta" className="scroll-mt-24 border-t border-line py-16 md:py-24">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <header className="grid gap-5 md:grid-cols-12 md:items-end md:gap-6">
          <h2 className="font-display text-[clamp(2.8rem,6.4vw,4.8rem)] leading-[0.95] tracking-[-0.02em] md:col-span-6">
            La carta
          </h2>
          <p className="max-w-[46ch] text-sm leading-relaxed text-muted md:col-span-5 md:col-start-8 md:pb-2">
            La misma carta en las dos sedes. Sabores, dulces y licores se eligen al momento;
            pregunta por lo disponible del día.
          </p>
        </header>

        <div className="sticky top-[72px] z-30 -mx-5 mt-9 border-y border-line bg-ink px-5 md:mx-0 md:mt-12 md:px-0">
          <div
            role="tablist"
            aria-label="Categorías de la carta"
            onKeyDown={handleKeyDown}
            className="flex gap-1 overflow-x-auto py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {menu.map((item) => {
              const selected = item.id === active
              return (
                <button
                  key={item.id}
                  id={`tab-${item.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`panel-${item.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectCategory(item.id)}
                  className={`shrink-0 rounded-full px-4 py-2 text-[13px] transition-colors ${
                    selected
                      ? 'bg-porcelain text-ink'
                      : 'text-muted hover:text-porcelain'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>

        <div
          key={category.id}
          id={`panel-${category.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${category.id}`}
          tabIndex={0}
          className="animate-rise pt-8 outline-offset-4 md:pt-10"
        >
          <p className="max-w-[60ch] text-sm leading-relaxed text-muted">{category.intro}</p>

          {category.tags && (
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Licores disponibles">
              {category.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-line px-3 py-1 text-[11px] text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}

          <ul className="mt-7">
            {category.items.map((item) => {
              const price = formatPrice(item.price)
              return (
                <li key={item.name} className="border-b border-line py-6 md:py-7">
                  <div className="flex items-baseline justify-between gap-6">
                    <h3 className="font-display text-[21px] leading-tight tracking-[-0.01em] md:text-[26px]">
                      {item.name}
                    </h3>
                    <div className="shrink-0 text-right">
                      {price ? (
                        <span className="font-display text-[21px] leading-none md:text-[25px]">
                          {price}
                        </span>
                      ) : (
                        <span className="font-display text-[15px] italic text-muted md:text-base">
                          {item.priceNote}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="mt-2 max-w-[58ch] text-[13px] leading-relaxed text-muted md:text-sm">
                    {item.description}
                  </p>
                </li>
              )
            })}
          </ul>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
            <p className="text-[11px] text-muted/85">
              {category.footnote ?? business.priceNote}
            </p>
            <a
              href={buildWhatsAppUrl(
                business.phone.raw,
                whatsappMessages.menu(category.label),
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm transition-colors hover:border-neon hover:text-neon"
            >
              <WhatsAppIcon className="size-4" />
              Pedir {category.label} por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
