import type { ProfileId } from '~/config/profiles/types'
import type { Cliente } from '~/services/repositories/types'

export const clientiFixtures: Record<ProfileId, Cliente[]> = {
  avvocato: [
    { id: 'c1', nome: 'Marco Ferrari', tipo: 'privato', email: 'marco.ferrari@email.it', telefono: '333 1204 558', citta: 'Milano', pratiche: 3, stato: 'attivo', creatoIl: '2024-03-12' },
    { id: 'c2', nome: 'Lucia Romano', tipo: 'privato', email: 'lucia.romano@email.it', telefono: '347 8811 202', citta: 'Monza', pratiche: 1, stato: 'attivo', creatoIl: '2024-09-01' },
    { id: 'c3', nome: 'Edilnova Srl', tipo: 'azienda', email: 'legale@edilnova.it', telefono: '02 5566 778', citta: 'Milano', pratiche: 5, stato: 'attivo', creatoIl: '2023-11-20' },
    { id: 'c4', nome: 'Giovanni Esposito', tipo: 'privato', email: 'g.esposito@email.it', telefono: '339 4455 667', citta: 'Bergamo', pratiche: 2, stato: 'attivo', creatoIl: '2025-01-15' },
    { id: 'c5', nome: 'TrasportiRapidi Spa', tipo: 'azienda', email: 'direzione@trasportirapidi.it', telefono: '02 9988 776', citta: 'Sesto S.G.', pratiche: 4, stato: 'attivo', creatoIl: '2024-06-30' },
    { id: 'c6', nome: 'Anna Colombo', tipo: 'privato', email: 'anna.colombo@email.it', telefono: '340 2233 445', citta: 'Como', pratiche: 1, stato: 'inattivo', creatoIl: '2023-05-08' },
    { id: 'c7', nome: 'Bar Centrale di Riva P.', tipo: 'azienda', email: 'info@barcentrale.it', telefono: '031 445 566', citta: 'Como', pratiche: 2, stato: 'attivo', creatoIl: '2025-04-02' },
    { id: 'c8', nome: 'Stefano Greco', tipo: 'privato', email: 's.greco@email.it', telefono: '328 7788 990', citta: 'Lecco', pratiche: 1, stato: 'attivo', creatoIl: '2026-02-18' }
  ],
  commercialista: [
    { id: 'c1', nome: 'Panificio Moderno Snc', tipo: 'azienda', email: 'amministrazione@panificiomoderno.it', telefono: '02 3344 556', citta: 'Milano', pratiche: 6, stato: 'attivo', creatoIl: '2022-01-10' },
    { id: 'c2', nome: 'Officina Meccanica Belli', tipo: 'azienda', email: 'info@officinabelli.it', telefono: '035 221 133', citta: 'Bergamo', pratiche: 4, stato: 'attivo', creatoIl: '2023-02-14' },
    { id: 'c3', nome: 'Paola Martini', tipo: 'privato', email: 'paola.martini@email.it', telefono: '349 5566 778', citta: 'Milano', pratiche: 2, stato: 'attivo', creatoIl: '2024-07-22' },
    { id: 'c4', nome: 'GreenFood Srl', tipo: 'azienda', email: 'contabilita@greenfood.it', telefono: '02 8877 665', citta: 'Rho', pratiche: 8, stato: 'attivo', creatoIl: '2021-10-05' },
    { id: 'c5', nome: 'Davide Fontana', tipo: 'privato', email: 'd.fontana@email.it', telefono: '331 9900 112', citta: 'Pavia', pratiche: 1, stato: 'attivo', creatoIl: '2025-03-11' },
    { id: 'c6', nome: 'Immobiliare Duomo Srl', tipo: 'azienda', email: 'info@immobiliareduomo.it', telefono: '02 1122 334', citta: 'Milano', pratiche: 3, stato: 'inattivo', creatoIl: '2022-12-01' },
    { id: 'c7', nome: 'Chiara Rinaldi', tipo: 'privato', email: 'chiara.rinaldi@email.it', telefono: '345 6677 889', citta: 'Lodi', pratiche: 2, stato: 'attivo', creatoIl: '2026-01-09' },
    { id: 'c8', nome: 'TechParts Spa', tipo: 'azienda', email: 'finance@techparts.it', telefono: '02 5544 332', citta: 'Cinisello B.', pratiche: 7, stato: 'attivo', creatoIl: '2023-08-28' }
  ],
  notaio: [
    { id: 'c1', nome: 'Famiglia Moretti', tipo: 'privato', email: 'aldo.moretti@email.it', telefono: '338 1122 334', citta: 'Milano', pratiche: 2, stato: 'attivo', creatoIl: '2025-11-03' },
    { id: 'c2', nome: 'Costruzioni Alfa Srl', tipo: 'azienda', email: 'atti@costruzionialfa.it', telefono: '02 6677 889', citta: 'Milano', pratiche: 4, stato: 'attivo', creatoIl: '2024-04-17' },
    { id: 'c3', nome: 'Elena Barbieri', tipo: 'privato', email: 'elena.barbieri@email.it', telefono: '347 3344 556', citta: 'Monza', pratiche: 1, stato: 'attivo', creatoIl: '2026-03-25' },
    { id: 'c4', nome: 'Startup Hive Srl', tipo: 'azienda', email: 'founders@hive.it', telefono: '02 4433 221', citta: 'Milano', pratiche: 3, stato: 'attivo', creatoIl: '2026-01-30' },
    { id: 'c5', nome: 'Roberto e Silvia Conti', tipo: 'privato', email: 'r.conti@email.it', telefono: '333 8899 001', citta: 'Varese', pratiche: 1, stato: 'attivo', creatoIl: '2026-05-12' },
    { id: 'c6', nome: 'Fondazione Arte Viva', tipo: 'azienda', email: 'segreteria@arteviva.org', telefono: '02 2211 009', citta: 'Milano', pratiche: 2, stato: 'inattivo', creatoIl: '2023-09-19' },
    { id: 'c7', nome: 'Luca Pellegrini', tipo: 'privato', email: 'luca.pellegrini@email.it', telefono: '329 5566 001', citta: 'Saronno', pratiche: 1, stato: 'attivo', creatoIl: '2026-06-02' }
  ]
}
