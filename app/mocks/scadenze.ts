import type { ProfileId } from '~/config/profiles/types'
import type { Scadenza } from '~/services/repositories/types'

export const scadenzeFixtures: Record<ProfileId, Scadenza[]> = {
  avvocato: [
    { id: 's1', titolo: 'Udienza civile — Edilnova c. Comune', cliente: 'Edilnova Srl', tipo: 'Udienza', dataOra: '2026-07-08T09:30:00', luogo: 'Tribunale di Milano, Aula 12', stato: 'urgente', note: 'Portare fascicolo perizia' },
    { id: 's2', titolo: 'Deposito memoria ex art. 183', cliente: 'Marco Ferrari', tipo: 'Termine processuale', dataOra: '2026-07-10T23:59:00', luogo: 'Telematico (PCT)', stato: 'urgente', note: '' },
    { id: 's3', titolo: 'Mediazione obbligatoria', cliente: 'Bar Centrale di Riva P.', tipo: 'Mediazione', dataOra: '2026-07-15T15:00:00', luogo: 'Organismo di mediazione, Como', stato: 'programmata', note: 'Presente anche la controparte' },
    { id: 's4', titolo: 'Udienza lavoro — testimoni', cliente: 'Lucia Romano', tipo: 'Udienza', dataOra: '2026-07-22T11:00:00', luogo: 'Tribunale di Monza, Sez. Lavoro', stato: 'programmata', note: '2 testimoni citati' },
    { id: 's5', titolo: 'Scadenza opposizione decreto ingiuntivo', cliente: 'TrasportiRapidi Spa', tipo: 'Termine processuale', dataOra: '2026-07-28T23:59:00', luogo: 'Telematico (PCT)', stato: 'programmata', note: '' },
    { id: 's6', titolo: 'Udienza precisazione conclusioni', cliente: 'Giovanni Esposito', tipo: 'Udienza', dataOra: '2026-06-30T10:00:00', luogo: 'Tribunale di Bergamo', stato: 'completata', note: 'Trattenuta in decisione' }
  ],
  commercialista: [
    { id: 's1', titolo: 'Versamento F24 — ritenute giugno', cliente: 'GreenFood Srl', tipo: 'F24', dataOra: '2026-07-16T23:59:00', luogo: 'Telematico (Entratel)', stato: 'urgente', note: '' },
    { id: 's2', titolo: 'LIPE Q2 2026', cliente: 'TechParts Spa', tipo: 'Comunicazione IVA', dataOra: '2026-07-31T23:59:00', luogo: 'Telematico (Entratel)', stato: 'programmata', note: '' },
    { id: 's3', titolo: 'Invio 730/2026', cliente: 'Paola Martini', tipo: 'Dichiarazione', dataOra: '2026-07-20T23:59:00', luogo: 'Telematico', stato: 'urgente', note: 'Mancano spese mediche' },
    { id: 's4', titolo: 'Deposito bilancio 2025', cliente: 'GreenFood Srl', tipo: 'Deposito CCIAA', dataOra: '2026-07-29T23:59:00', luogo: 'Registro Imprese', stato: 'programmata', note: 'Approvato in assemblea 28/06' },
    { id: 's5', titolo: 'Rinnovo regime forfettario — verifica requisiti', cliente: 'Davide Fontana', tipo: 'Consulenza', dataOra: '2026-08-05T10:00:00', luogo: 'Studio', stato: 'programmata', note: '' },
    { id: 's6', titolo: 'Versamento IMU acconto', cliente: 'Immobiliare Duomo Srl', tipo: 'F24', dataOra: '2026-06-16T23:59:00', luogo: 'Telematico', stato: 'completata', note: '' }
  ],
  notaio: [
    { id: 's1', titolo: 'Rogito compravendita — Via Roma 15', cliente: 'Costruzioni Alfa Srl', tipo: 'Rogito', dataOra: '2026-07-09T10:30:00', luogo: 'Studio, Sala atti', stato: 'urgente', note: 'Banca presente per mutuo acquirente' },
    { id: 's2', titolo: 'Stipula mutuo + compravendita prima casa', cliente: 'Roberto e Silvia Conti', tipo: 'Rogito', dataOra: '2026-07-14T15:00:00', luogo: 'Studio, Sala atti', stato: 'programmata', note: '' },
    { id: 's3', titolo: 'Costituzione Srl — firma atto', cliente: 'Startup Hive Srl', tipo: 'Atto societario', dataOra: '2026-07-17T11:00:00', luogo: 'Studio', stato: 'programmata', note: '4 soci fondatori' },
    { id: 's4', titolo: 'Registrazione atto — termine 30 gg', cliente: 'Famiglia Moretti', tipo: 'Adempimento', dataOra: '2026-07-25T23:59:00', luogo: 'Agenzia Entrate', stato: 'programmata', note: '' },
    { id: 's5', titolo: 'Testamento pubblico — appuntamento', cliente: 'Luca Pellegrini', tipo: 'Atto', dataOra: '2026-07-30T16:00:00', luogo: 'Studio', stato: 'programmata', note: '2 testimoni richiesti' },
    { id: 's6', titolo: 'Autentica firme — procura', cliente: 'Elena Barbieri', tipo: 'Autentica', dataOra: '2026-06-28T12:00:00', luogo: 'Studio', stato: 'completata', note: '' }
  ]
}
