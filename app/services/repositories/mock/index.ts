import { clientiFixtures } from '~/mocks/clienti'
import { fattureFixtures } from '~/mocks/fatture'
import { scadenzeFixtures } from '~/mocks/scadenze'
import { createMockCrudRepo, delay } from './crud'
import type {
  Cliente, ClienteInput,
  Fattura, FatturaInput,
  Scadenza, ScadenzaInput,
  ClientiRepository, FattureRepository, ScadenzeRepository,
  DashboardRepository, DashboardData
} from '../types'

export const mockClientiRepo: ClientiRepository = createMockCrudRepo<Cliente, ClienteInput>(
  clientiFixtures,
  'c',
  (input) => ({ ...input, creatoIl: new Date().toISOString().slice(0, 10) })
)

export const mockFattureRepo: FattureRepository = createMockCrudRepo<Fattura, FatturaInput>(
  fattureFixtures,
  'f',
  (input) => ({ ...input })
)

export const mockScadenzeRepo: ScadenzeRepository = createMockCrudRepo<Scadenza, ScadenzaInput>(
  scadenzeFixtures,
  's',
  (input) => ({ ...input })
)

/** Andamento mensile mock per profilo (Gen–Giu 2026) */
const andamentoPerProfilo = {
  avvocato: { incassato: [6200, 5400, 7800, 6900, 8300, 7100], previsto: [7000, 6500, 7500, 7500, 8000, 8500] },
  commercialista: { incassato: [9800, 8700, 11200, 12400, 9600, 10800], previsto: [10000, 9500, 11000, 12000, 11000, 11500] },
  notaio: { incassato: [14200, 11800, 16500, 13900, 17800, 15200], previsto: [15000, 13000, 16000, 15000, 17000, 16000] }
} as const

export const mockDashboardRepo: DashboardRepository = {
  async get(profile): Promise<DashboardData> {
    await delay()
    // KPI derivati dalle stesse fixture usate dalle pagine elenco: sempre coerenti
    const clienti = clientiFixtures[profile]
    const fatture = fattureFixtures[profile]
    const scadenze = scadenzeFixtures[profile]

    const sum = (arr: Fattura[]) => arr.reduce((tot, f) => tot + f.importo, 0)

    return {
      kpi: {
        clientiAttivi: clienti.filter((c) => c.stato === 'attivo').length,
        fatturatoAnno: sum(fatture.filter((f) => f.stato === 'pagata')),
        daIncassare: sum(fatture.filter((f) => f.stato === 'in_attesa' || f.stato === 'scaduta')),
        scadenzeAperte: scadenze.filter((s) => s.stato !== 'completata').length
      },
      andamento: {
        labels: ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu'],
        incassato: [...andamentoPerProfilo[profile].incassato],
        previsto: [...andamentoPerProfilo[profile].previsto]
      },
      fatturePerStato: {
        labels: ['Pagate', 'In attesa', 'Scadute', 'Bozze'],
        values: [
          fatture.filter((f) => f.stato === 'pagata').length,
          fatture.filter((f) => f.stato === 'in_attesa').length,
          fatture.filter((f) => f.stato === 'scaduta').length,
          fatture.filter((f) => f.stato === 'bozza').length
        ]
      },
      prossimeScadenze: structuredClone(
        scadenze
          .filter((s) => s.stato !== 'completata')
          .sort((a, b) => a.dataOra.localeCompare(b.dataOra))
          .slice(0, 5)
      )
    }
  }
}
