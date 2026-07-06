import type { ProfileId } from '~/config/profiles/types'
import type { Fattura } from '~/services/repositories/types'

export const fattureFixtures: Record<ProfileId, Fattura[]> = {
  avvocato: [
    { id: 'f1', numero: '2026/014', cliente: 'Edilnova Srl', descrizione: 'Assistenza contenzioso appalto', importo: 4800, emessaIl: '2026-06-10', scadenzaIl: '2026-07-10', stato: 'in_attesa' },
    { id: 'f2', numero: '2026/013', cliente: 'Marco Ferrari', descrizione: 'Ricorso separazione — acconto', importo: 1500, emessaIl: '2026-06-01', scadenzaIl: '2026-07-01', stato: 'scaduta' },
    { id: 'f3', numero: '2026/012', cliente: 'TrasportiRapidi Spa', descrizione: 'Recupero crediti Q2', importo: 3200, emessaIl: '2026-05-20', scadenzaIl: '2026-06-20', stato: 'pagata' },
    { id: 'f4', numero: '2026/011', cliente: 'Giovanni Esposito', descrizione: 'Consulenza contrattuale', importo: 650, emessaIl: '2026-05-05', scadenzaIl: '2026-06-05', stato: 'pagata' },
    { id: 'f5', numero: '2026/010', cliente: 'Bar Centrale di Riva P.', descrizione: 'Vertenza locazione commerciale', importo: 1800, emessaIl: '2026-04-28', scadenzaIl: '2026-05-28', stato: 'pagata' },
    { id: 'f6', numero: '2026/009', cliente: 'Lucia Romano', descrizione: 'Impugnazione licenziamento — saldo', importo: 2400, emessaIl: '2026-04-15', scadenzaIl: '2026-05-15', stato: 'pagata' },
    { id: 'f7', numero: '2026/015', cliente: 'Stefano Greco', descrizione: 'Parere pro veritate', importo: 900, emessaIl: '2026-07-01', scadenzaIl: '2026-07-31', stato: 'bozza' },
    { id: 'f8', numero: '2026/008', cliente: 'Edilnova Srl', descrizione: 'Assistenza stragiudiziale', importo: 2100, emessaIl: '2026-03-30', scadenzaIl: '2026-04-30', stato: 'pagata' }
  ],
  commercialista: [
    { id: 'f1', numero: '2026/041', cliente: 'GreenFood Srl', descrizione: 'Bilancio 2025 e nota integrativa', importo: 3500, emessaIl: '2026-06-15', scadenzaIl: '2026-07-15', stato: 'in_attesa' },
    { id: 'f2', numero: '2026/040', cliente: 'Panificio Moderno Snc', descrizione: 'Contabilità Q2 2026', importo: 1200, emessaIl: '2026-06-05', scadenzaIl: '2026-07-05', stato: 'scaduta' },
    { id: 'f3', numero: '2026/039', cliente: 'TechParts Spa', descrizione: 'Consulenza fiscale straordinaria', importo: 4200, emessaIl: '2026-05-25', scadenzaIl: '2026-06-25', stato: 'pagata' },
    { id: 'f4', numero: '2026/038', cliente: 'Paola Martini', descrizione: 'Dichiarazione redditi 2025', importo: 380, emessaIl: '2026-05-18', scadenzaIl: '2026-06-18', stato: 'pagata' },
    { id: 'f5', numero: '2026/037', cliente: 'Officina Meccanica Belli', descrizione: 'Contabilità Q1 + F24', importo: 1100, emessaIl: '2026-04-20', scadenzaIl: '2026-05-20', stato: 'pagata' },
    { id: 'f6', numero: '2026/036', cliente: 'Davide Fontana', descrizione: 'Apertura P.IVA regime forfettario', importo: 450, emessaIl: '2026-04-08', scadenzaIl: '2026-05-08', stato: 'pagata' },
    { id: 'f7', numero: '2026/042', cliente: 'Chiara Rinaldi', descrizione: 'Modello 730/2026', importo: 220, emessaIl: '2026-07-02', scadenzaIl: '2026-08-01', stato: 'bozza' },
    { id: 'f8', numero: '2026/035', cliente: 'GreenFood Srl', descrizione: 'Consulenza IVA intracomunitaria', importo: 950, emessaIl: '2026-03-12', scadenzaIl: '2026-04-12', stato: 'pagata' }
  ],
  notaio: [
    { id: 'f1', numero: '2026/078', cliente: 'Costruzioni Alfa Srl', descrizione: 'Atto compravendita immobile — Rep. 4521', importo: 6800, emessaIl: '2026-06-18', scadenzaIl: '2026-07-18', stato: 'in_attesa' },
    { id: 'f2', numero: '2026/077', cliente: 'Famiglia Moretti', descrizione: 'Successione — dichiarazione e volture', importo: 3900, emessaIl: '2026-06-02', scadenzaIl: '2026-07-02', stato: 'scaduta' },
    { id: 'f3', numero: '2026/076', cliente: 'Startup Hive Srl', descrizione: 'Costituzione Srl innovativa', importo: 2600, emessaIl: '2026-05-22', scadenzaIl: '2026-06-22', stato: 'pagata' },
    { id: 'f4', numero: '2026/075', cliente: 'Elena Barbieri', descrizione: 'Procura speciale', importo: 350, emessaIl: '2026-05-10', scadenzaIl: '2026-06-10', stato: 'pagata' },
    { id: 'f5', numero: '2026/074', cliente: 'Roberto e Silvia Conti', descrizione: 'Mutuo e compravendita prima casa', importo: 4400, emessaIl: '2026-05-02', scadenzaIl: '2026-06-02', stato: 'pagata' },
    { id: 'f6', numero: '2026/073', cliente: 'Fondazione Arte Viva', descrizione: 'Modifica statuto', importo: 1700, emessaIl: '2026-04-14', scadenzaIl: '2026-05-14', stato: 'pagata' },
    { id: 'f7', numero: '2026/079', cliente: 'Luca Pellegrini', descrizione: 'Testamento pubblico', importo: 800, emessaIl: '2026-07-03', scadenzaIl: '2026-08-02', stato: 'bozza' }
  ]
}
