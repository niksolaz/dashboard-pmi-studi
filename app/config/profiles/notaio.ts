import type { Profile } from './types'

export const notaio: Profile = {
  id: 'notaio',
  nome: 'Notaio',
  studio: 'Studio Notarile Verdi',
  palette: 'amber',
  menu: [
    { label: 'Dashboard', icon: 'pi pi-home', route: '/' },
    { label: 'Clienti', icon: 'pi pi-users', route: '/clienti' },
    { label: 'Fatture', icon: 'pi pi-file', route: '/fatture' },
    { label: 'Atti e scadenze', icon: 'pi pi-calendar', route: '/scadenze' }
  ],
  labels: {
    clienti: 'Clienti',
    cliente: 'Cliente',
    fatture: 'Fatture',
    scadenze: 'Atti e scadenze',
    scadenza: 'Atto / scadenza',
    status: {
      pagata: 'Pagata',
      in_attesa: 'In attesa',
      scaduta: 'Scaduta',
      bozza: 'Bozza',
      attivo: 'Attivo',
      inattivo: 'Inattivo',
      programmata: 'Programmato',
      urgente: 'Urgente',
      completata: 'Stipulato',
      privato: 'Privato',
      azienda: 'Azienda'
    }
  },
  kpi: [
    { key: 'clientiAttivi', label: 'Clienti attivi', icon: 'pi pi-users', format: 'number', severity: 'info' },
    { key: 'fatturatoAnno', label: 'Repertorio 2026', icon: 'pi pi-wallet', format: 'currency', severity: 'success' },
    { key: 'daIncassare', label: 'Da incassare', icon: 'pi pi-hourglass', format: 'currency', severity: 'warn' },
    { key: 'scadenzeAperte', label: 'Atti in agenda', icon: 'pi pi-calendar-clock', format: 'number', severity: 'danger' }
  ]
}
