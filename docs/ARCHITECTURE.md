# ADR-001: Architettura boilerplate dashboard gestionale PMI

**Status:** Accepted
**Date:** 2026-07-06
**Deciders:** NikSolaz

## Contesto

Serve un boilerplate dashboard per studi professionali (avvocati, commercialisti, notai) vendibile/adattabile come MVP a PMI. Requisiti:

- SPA con dati mock, nessun backend per ora, ma pronta al collegamento con API reali.
- Adattabile per vertical senza duplicare codice.
- Stack scelto: Nuxt 4, PrimeVue (tema Aura), Pinia, Chart.js. Solo italiano. Dark mode, login mock, export CSV.
- Sviluppatore: senior JS/Vue/Nuxt ⇒ nessun vincolo di apprendimento sullo stack.

## Decisione

Un'unica app Nuxt 4 in modalità **SPA** (`ssr: false`) con:

1. **Architettura config-driven**: ogni vertical è un file di configurazione (`profiles/avvocato.ts`, …) che definisce menu, etichette, KPI, palette. Zero duplicazione di pagine.
2. **Repository pattern con service layer mock**: le pagine parlano solo con store Pinia; gli store parlano solo con repository; i repository mock leggono fixture JSON con latenza simulata. Il passaggio ad API reali sostituisce solo i repository.
3. **Componenti applicativi sottili** sopra PrimeVue (vedi `DESIGN_SYSTEM.md`).

## Opzioni considerate

### Opzione A: App unica config-driven (SCELTA)

| Dimensione | Valutazione |
|---|---|
| Complessità | Media (indirection della config) |
| Costo evolutivo | Basso: nuovo vertical = nuovo file config |
| Scalabilità del prodotto | Alta |
| Familiarità del team | Alta (Vue/Nuxt senior) |

**Pro:** demo potentissima (switch di profilo live), un solo codice da mantenere, forza la separazione dominio/UI.
**Contro:** le pagine devono restare generiche; personalizzazioni profonde per vertical richiedono slot/override.

### Opzione B: Route separate per vertical

| Dimensione | Valutazione |
|---|---|
| Complessità | Bassa all'inizio, alta a regime |
| Costo evolutivo | Alto: ogni modifica ×3 vertical |
| Scalabilità del prodotto | Bassa |
| Familiarità del team | Alta |

**Pro:** massima libertà per vertical, nessuna indirection.
**Contro:** triplicazione di codice e bug, boilerplate poco "vendibile" come base riusabile.

### Opzione C: Monorepo multi-app con package condiviso

Scartata per l'MVP: overhead (workspace, versioning pacchetti) ingiustificato per una demo con mock.

## Analisi trade-off chiave

- **SPA vs SSR**: nessun bisogno di SEO o rendering server per un gestionale dietro login ⇒ `ssr: false` semplifica tutto (nessun mismatch idratazione, deploy statico ovunque).
- **Config-driven vs libertà per vertical**: il rischio "UI generica che non convince nessuno" è mitigato da: terminologia per profilo (`labels`), KPI per profilo, palette per profilo. Se un vertical richiederà pagine davvero uniche, la config supporta route aggiuntive dedicate senza rompere il modello.
- **Mock nel repository vs mock nelle pagine**: costa un livello in più oggi, azzera il refactoring domani.

## Struttura del progetto

```
dashboard-app/
├── nuxt.config.ts               # ssr:false, moduli PrimeVue + Pinia, tema Aura
├── app/
│   ├── app.vue                  # Toast/ConfirmDialog globali + NuxtLayout
│   ├── layouts/
│   │   ├── default.vue          # AppShell: sidebar + topbar
│   │   └── auth.vue             # login centrato
│   ├── pages/
│   │   ├── index.vue            # Dashboard (KPI + grafici)
│   │   ├── login.vue
│   │   ├── clienti/index.vue
│   │   ├── fatture/index.vue
│   │   └── scadenze/index.vue
│   ├── components/
│   │   ├── app/                 # AppSidebar, AppTopbar, ProfileSwitcher
│   │   └── ui/                  # KpiCard, PageHeader, CrudTable, StatusTag,
│   │                            # ChartCard, EmptyState, ConfirmDelete
│   ├── composables/
│   │   ├── useProfile.ts        # profilo attivo + switch (applica palette)
│   │   ├── useTheme.ts          # dark mode persistente
│   │   └── useCsvExport.ts      # export CSV client-side
│   ├── config/
│   │   └── profiles/            # avvocato.ts, commercialista.ts, notaio.ts
│   │       └── types.ts         # interface Profile { menu, labels, kpi, palette }
│   ├── stores/                  # Pinia: auth, clienti, fatture, scadenze
│   ├── services/
│   │   ├── repositories/        # interfacce + implementazioni mock
│   │   │   ├── types.ts         # interface ClientiRepository, …
│   │   │   └── mock/            # mockClientiRepo, … (latenza simulata)
│   │   └── index.ts             # factory: oggi ritorna i mock, domani gli HTTP repo
│   ├── mocks/                   # fixture JSON per profilo (clienti, fatture, scadenze)
│   ├── middleware/auth.global.ts # guard login mock
│   └── utils/format.ts          # date/valuta it-IT
└── docs/                        # DESIGN_SYSTEM.md, ARCHITECTURE.md
```

### Flusso dati

```
Pagina → Store Pinia → Repository (interfaccia) → MockRepo → fixture JSON
                                   ↑
                     domani: HttpRepo → API reale (stessa interfaccia)
```

### Contratti principali

```ts
interface Profile {
  id: 'avvocato' | 'commercialista' | 'notaio'
  nome: string
  palette: string                      // nome palette PrimeVue
  menu: MenuItem[]                     // { label, icon, route }
  labels: Record<string, string>       // terminologia ("Pratiche" vs "Adempimenti")
  kpi: KpiDef[]                        // KPI mostrati in dashboard
}

interface ClientiRepository {
  list(): Promise<Cliente[]>
  create(input: ClienteInput): Promise<Cliente>
  update(id: string, input: ClienteInput): Promise<Cliente>
  remove(id: string): Promise<void>
}
```

## Conseguenze

**Diventa più facile:** aggiungere vertical (1 file config + fixture), sostituire i mock con API, mantenere coerenza UI, vendere la demo (switch profilo live).
**Diventa più difficile:** personalizzazioni radicali per singolo vertical (richiedono estensione del modello di config).
**Da rivisitare quando:** arriverà un backend reale (auth vera, paginazione server-side su DataTable), o un vertical "aziende" con modulo Merci/Magazzino e Marketing (previsti dal modello, non nell'MVP).

## Action items

1. [x] Design system (docs/DESIGN_SYSTEM.md)
2. [ ] Scaffold Nuxt 4 + PrimeVue + Pinia
3. [ ] Config profili + fixture mock per i 3 vertical
4. [ ] Store, repository mock, pagine, componenti UI
5. [ ] Login mock + middleware, dark mode, export CSV, grafici
6. [ ] Verifica build
