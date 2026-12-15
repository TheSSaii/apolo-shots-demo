import { useEffect, useRef } from 'react'
import { business } from '../data/business'
import { assetUrl } from '../utils/asset'

type AgeGateProps = { onAccept: () => void }

export function AgeGate({ onAccept }: AgeGateProps) {
  const acceptRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    acceptRef.current?.focus()
    return () => {
      document.body.style.overflow = previous
    }
  }, [])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-title"
      aria-describedby="age-copy"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-ink px-6 py-10"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 size-[min(120vw,900px)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(224,36,143,0.22) 0%, rgba(79,209,232,0.1) 45%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-md text-center">
        <img
          src={assetUrl('images/logo.jpg')}
          alt="Logo de Apolo Shots"
          width={128}
          height={128}
          className="mx-auto size-28 rounded-full ring-1 ring-line"
        />

        <h1 id="age-title" className="mt-8 font-display text-[clamp(2rem,6vw,2.75rem)] leading-[1.05]">
          Contenido para mayores de 18
        </h1>

        <p id="age-copy" className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-muted">
          Este sitio muestra bebidas alcohólicas y promociones dirigidas a personas mayores de edad.
          Confirma tu edad para entrar.
        </p>

        <div className="mt-8 flex flex-col gap-3">
          <button
            ref={acceptRef}
            type="button"
            onClick={onAccept}
            className="inline-flex items-center justify-center rounded-full bg-porcelain px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-white"
          >
            Tengo 18 años o más
          </button>
          <a
            href="https://www.google.com"
            className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3.5 text-sm text-muted transition-colors hover:text-porcelain"
          >
            No, salir
          </a>
        </div>

        <p className="mt-8 text-[11px] leading-relaxed text-muted/85">{business.legal}</p>
      </div>
    </div>
  )
}
