const currencyFmt = new Intl.NumberFormat('it-IT', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0
})

const numberFmt = new Intl.NumberFormat('it-IT')
const dateFmt = new Intl.DateTimeFormat('it-IT')
const dateTimeFmt = new Intl.DateTimeFormat('it-IT', { dateStyle: 'short', timeStyle: 'short' })

export const formatCurrency = (value: number) => currencyFmt.format(value)
export const formatNumber = (value: number) => numberFmt.format(value)
export const formatDate = (iso: string) => (iso ? dateFmt.format(new Date(iso)) : '')
export const formatDateTime = (iso: string) => (iso ? dateTimeFmt.format(new Date(iso)) : '')
