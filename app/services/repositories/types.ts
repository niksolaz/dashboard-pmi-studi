import type { ProfileId } from '~/config/profiles/types'

/* ── Entità di dominio ─────────────────────────────────────── */

export interface Cliente {
  id: string
  nome: string
  tipo: 'privato' | 'azienda'
  email: string
  telefono: string
  citta: string
  pratiche: number
  stato: 'attivo' | 'inattivo'
  creatoIl: string // ISO date
}

export type ClienteInput = Omit<Cliente, 'id' | 'creatoIl'>

export interface Fattura {
  id: string
  numero: string
  cliente: string
  descrizione: string
  importo: number
  emessaIl: string // ISO date
  scadenzaIl: string // ISO date
  stato: 'pagata' | 'in_attesa' | 'scaduta' | 'bozza'
}

export type FatturaInput = Omit<Fattura, 'id'>

export interface Scadenza {
  id: string
  titolo: string
  cliente: string
  tipo: string
  dataOra: string // ISO datetime
  luogo: string
  stato: 'programmata' | 'urgente' | 'completata'
  note: string
}

export type ScadenzaInput = Omit<Scadenza, 'id'>

export interface DashboardData {
  kpi: {
    clientiAttivi: number
    fatturatoAnno: number
    daIncassare: number
    scadenzeAperte: number
  }
  /** andamento mensile incassato vs previsto (Gen–Giu 2026) */
  andamento: { labels: string[]; incassato: number[]; previsto: number[] }
  /** distribuzione fatture per stato */
  fatturePerStato: { labels: string[]; values: number[] }
  prossimeScadenze: Scadenza[]
}

/* ── Contratti repository ──────────────────────────────────── */

export interface CrudRepository<T, TInput> {
  list(profile: ProfileId): Promise<T[]>
  create(profile: ProfileId, input: TInput): Promise<T>
  update(profile: ProfileId, id: string, input: Partial<TInput>): Promise<T>
  remove(profile: ProfileId, id: string): Promise<void>
}

export type ClientiRepository = CrudRepository<Cliente, ClienteInput>
export type FattureRepository = CrudRepository<Fattura, FatturaInput>
export type ScadenzeRepository = CrudRepository<Scadenza, ScadenzaInput>

export interface DashboardRepository {
  get(profile: ProfileId): Promise<DashboardData>
}
