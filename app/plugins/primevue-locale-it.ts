import { usePrimeVue } from 'primevue/config'

/**
 * Localizzazione italiana di PrimeVue (merge parziale sui default).
 */
export default defineNuxtPlugin(() => {
  const primevue = usePrimeVue()
  primevue.config.locale = {
    ...primevue.config.locale!,
    accept: 'Sì',
    reject: 'No',
    cancel: 'Annulla',
    clear: 'Pulisci',
    today: 'Oggi',
    dateFormat: 'dd/mm/yy',
    firstDayOfWeek: 1,
    dayNames: ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato'],
    dayNamesShort: ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'],
    dayNamesMin: ['Do', 'Lu', 'Ma', 'Me', 'Gi', 'Ve', 'Sa'],
    monthNames: ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'],
    monthNamesShort: ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'],
    emptyMessage: 'Nessun risultato',
    emptySearchMessage: 'Nessun risultato trovato'
  }
})
