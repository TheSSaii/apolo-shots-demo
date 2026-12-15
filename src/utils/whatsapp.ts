export function buildWhatsAppUrl(phone: string, message: string): string {
  return `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
}

export function formatPrice(value: number | null): string | null {
  if (value === null) return null
  return `$${value.toLocaleString('es-CO')}`
}
