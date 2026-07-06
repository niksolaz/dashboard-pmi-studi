export type ProfileId = 'avvocato' | 'commercialista' | 'notaio'

export interface MenuItem {
  label: string
  icon: string
  route: string
}

export interface KpiDef {
  /** chiave del valore in DashboardData.kpi */
  key: 'clientiAttivi' | 'fatturatoAnno' | 'daIncassare' | 'scadenzeAperte'
  label: string
  icon: string
  format: 'number' | 'currency'
  severity: 'success' | 'warn' | 'danger' | 'info'
}

export interface Profile {
  id: ProfileId
  nome: string
  /** Nome dello studio mostrato in topbar / login */
  studio: string
  /** Nome della palette PrimeVue applicata come primary */
  palette: string
  menu: MenuItem[]
  labels: {
    clienti: string
    cliente: string
    fatture: string
    scadenze: string
    scadenza: string
    /** mappa stato dominio → etichetta italiana */
    status: Record<string, string>
  }
  kpi: KpiDef[]
}
