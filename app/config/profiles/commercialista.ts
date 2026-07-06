import type { Profile } from './types'

export const commercialista: Profile = {
  id: 'commercialista',
  nome: 'Commercialista',
  studio: 'Studio Bianchi Commercialisti',
  palette: 'teal',
  menu: [
    { label: 'Dashboard', icon: 'pi pi-home', route: '/' },
    { label: 'Clienti', icon: 'pi pi-users', route: '/clienti' },
    { label: 'Fatture', icon: 'pi pi-file', route: '/fatture' },
    { label: 'Adempimenti', icon: 'pi pi-calendar', route: '/scadenze' }
  ],
  labels: {
    clienti: 'Clienti',
    cliente: 'Cliente',
    fatture: 'Fatture',
    scadenze: 'Adempimenti fiscali',
    scadenza: 'Adempimento',
    status: {
      pagata: 'Pagata',
      in_attesa: 'In attesa',
      scaduta: 'Scaduta',
      bozza: 'Bozza',
      attivo: 'Attivo',
      inattivo: 'Inattivo',
      programmata: 'Programmato',
      urgente: 'Urgente',
      completata: 'Completato',
      privato: 'Privato',
      azienda: 'Azienda'
    }
  },
  kpi: [
    { key: 'clientiAttivi', label: 'Clienti attivi', icon: 'pi pi-users', format: 'number', severity: 'info' },
    { key: 'fatturatoAnno', label: 'Fatturato 2026', icon: 'pi pi-wallet', format: 'currency', severity: 'success' },
    { key: 'daIncassare', label: 'Da incassare', icon: 'pi pi-hourglass', format: 'currency', severity: 'warn' },
    { key: 'scadenzeAperte', label: 'Adempimenti aperti', icon: 'pi pi-calendar-clock', format: 'number', severity: 'danger' }
  ]
}
