import type { Profile } from './types'

export const avvocato: Profile = {
  id: 'avvocato',
  nome: 'Avvocato',
  studio: 'Studio Legale Rossi & Associati',
  palette: 'indigo',
  menu: [
    { label: 'Dashboard', icon: 'pi pi-home', route: '/' },
    { label: 'Assistiti', icon: 'pi pi-users', route: '/clienti' },
    { label: 'Fatture', icon: 'pi pi-file', route: '/fatture' },
    { label: 'Udienze e termini', icon: 'pi pi-calendar', route: '/scadenze' }
  ],
  labels: {
    clienti: 'Assistiti',
    cliente: 'Assistito',
    fatture: 'Fatture',
    scadenze: 'Udienze e termini',
    scadenza: 'Udienza / termine',
    status: {
      pagata: 'Pagata',
      in_attesa: 'In attesa',
      scaduta: 'Scaduta',
      bozza: 'Bozza',
      attivo: 'Attivo',
      inattivo: 'Inattivo',
      programmata: 'Programmata',
      urgente: 'Urgente',
      completata: 'Completata',
      privato: 'Privato',
      azienda: 'Azienda'
    }
  },
  kpi: [
    { key: 'clientiAttivi', label: 'Assistiti attivi', icon: 'pi pi-users', format: 'number', severity: 'info' },
    { key: 'fatturatoAnno', label: 'Fatturato 2026', icon: 'pi pi-wallet', format: 'currency', severity: 'success' },
    { key: 'daIncassare', label: 'Da incassare', icon: 'pi pi-hourglass', format: 'currency', severity: 'warn' },
    { key: 'scadenzeAperte', label: 'Udienze e termini aperti', icon: 'pi pi-calendar-clock', format: 'number', severity: 'danger' }
  ]
}
