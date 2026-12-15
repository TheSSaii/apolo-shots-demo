import { useEffect, useState } from 'react'
import { business, whatsappMessages } from '../data/business'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { WhatsAppIcon } from './Icons'

const links = [
  { href: '#carta', label: 'Carta' },
  { href: '#sedes', label: 'Sedes' },
  { href: '#resenas', label: 'Reseñas' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled ? 'border-b border-line bg-ink/92 backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between px-5 md:px-10">
        <a href="#inicio" className="group flex items-baseline gap-2">
          <span className="font-display text-[27px] italic leading-none tracking-[-0.01em]">Apolo</span>
          <span className="text-[10px] tracking-[0.3em] text-muted transition-colors group-hover:text-porcelain">
            SHOTS
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegación principal">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-porcelain"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#carta" className="text-sm text-muted transition-colors hover:text-porcelain md:hidden">
            Carta
          </a>
          <a
            href={buildWhatsAppUrl(business.phone.raw, whatsappMessages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-neon hover:text-neon"
          >
            <WhatsAppIcon className="size-4" />
            <span className="hidden sm:inline">WhatsApp</span>
            <span className="sr-only sm:hidden">Escribir por WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  )
}
