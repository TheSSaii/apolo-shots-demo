import { useEffect, useState } from 'react'
import type { Location } from '../data/business'

const WEEKDAYS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']

function bogotaParts(date: Date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Bogota',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date)

  const weekday = parts.find((part) => part.type === 'weekday')?.value ?? 'Mon'
  const hour = Number(parts.find((part) => part.type === 'hour')?.value ?? '0')
  const minute = Number(parts.find((part) => part.type === 'minute')?.value ?? '0')
  const index = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[weekday] ?? 0

  return { day: index, minutes: hour * 60 + minute }
}

function formatTime(minutes: number) {
  const total = minutes % 1440
  let hour = Math.floor(total / 60)
  const minute = total % 60
  const suffix = hour < 12 ? 'a. m.' : 'p. m.'
  hour = hour % 12 || 12
  return `${hour}:${String(minute).padStart(2, '0')} ${suffix}`
}

export type OpenStatus = { open: boolean; label: string }

export function getOpenStatus(location: Location, now: Date): OpenStatus {
  const { day, minutes } = bogotaParts(now)
  const today = location.schedule[day]
  const yesterday = location.schedule[(day + 6) % 7]

  const openToday =
    today && today.close <= 1440 && minutes >= today.open && minutes < today.close
  const openFromYesterday =
    yesterday && yesterday.close > 1440 && minutes < yesterday.close - 1440

  if (openToday || openFromYesterday) {
    return { open: true, label: 'Abierto ahora' }
  }

  for (let offset = 0; offset < 8; offset += 1) {
    const weekday = (day + offset) % 7
    const schedule = location.schedule[weekday]
    if (!schedule) continue
    if (offset === 0 && minutes < schedule.open) {
      return { open: false, label: `Cerrado · abre hoy a las ${formatTime(schedule.open)}` }
    }
    if (offset > 0) {
      return {
        open: false,
        label: `Cerrado · abre ${WEEKDAYS[weekday]} a las ${formatTime(schedule.open)}`,
      }
    }
  }

  return { open: false, label: 'Cerrado' }
}

export function useClock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000)
    return () => window.clearInterval(timer)
  }, [])

  return now
}
