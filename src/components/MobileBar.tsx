import { business, whatsappMessages } from '../data/business'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { PhoneIcon, WhatsAppIcon } from './Icons'

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-ink/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={`tel:${business.phone.tel}`}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-4 py-3 text-sm text-porcelain"
        >
          <PhoneIcon className="size-4" />
          Llamar
        </a>
        <a
          href={buildWhatsAppUrl(business.phone.raw, whatsappMessages.general)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-porcelain px-4 py-3 text-sm font-medium text-ink"
        >
          <WhatsAppIcon className="size-4" />
          WhatsApp
        </a>
      </div>
    </div>
  )
}
