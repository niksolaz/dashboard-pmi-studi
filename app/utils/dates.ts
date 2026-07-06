const pad = (n: number) => String(n).padStart(2, '0')

/** Date → 'YYYY-MM-DD' (locale, senza shift di fuso orario) */
export function toIsoDate(d: Date | null | undefined): string {
  if (!d) return ''
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

/** Date → 'YYYY-MM-DDTHH:mm:00' (locale) */
export function toIsoDateTime(d: Date | null | undefined): string {
  if (!d) return ''
  return `${toIsoDate(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}:00`
}

/** ISO string → Date (per i DatePicker) */
export function fromIso(iso: string): Date | null {
  return iso ? new Date(iso) : null
}
