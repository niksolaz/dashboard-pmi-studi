# Gestionale Studio — Dashboard boilerplate

Boilerplate SPA per studi professionali (avvocati, commercialisti, notai) e PMI.
Un'unica app **config-driven**: il cambio di profilo trasforma menu, terminologia, KPI e palette in tempo reale.

**Stack:** Nuxt 4 · Vue 3 · PrimeVue 4 (tema Aura) · Pinia · Chart.js
**Dati:** mock in memoria dietro repository pattern — pronti a essere sostituiti da API reali.

## Screenshot

Lo stesso codice, tre studi diversi: cambiando profilo dallo switch in topbar si adattano menu, terminologia, KPI, dati e colore primario.

- **Notaio** — palette amber, terminologia "Atti"
  - ![Dashboard — profilo Notaio](docs/screenshots/dashboard-notaio.png)
  - ![Atti e scadenze — profilo Notaio](docs/screenshots/atti-scadenze-notaio.png)
- **Commercialista** — palette teal, terminologia "Adempimenti"
  - ![Clienti — profilo Commercialista](docs/screenshots/clienti-commercialista.png)
  - ![Adempimenti fiscali — profilo Commercialista](docs/screenshots/adempimenti-commercialista.png)
- **Avvocato** — palette indigo, terminologia "Assistiti / Udienze"
  - ![Fatture — profilo Avvocato](docs/screenshots/fatture-avvocato.png)
  - ![Udienze e termini — profilo Avvocato](docs/screenshots/udienze-termini-avvocato.png)

## Avvio

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build di produzione
npm run generate   # sito statico (SPA)
```

Login demo: qualsiasi email e password.

## Come funziona l'adattabilità

Ogni vertical è un file in `app/config/profiles/`:

```ts
export const avvocato: Profile = {
  palette: 'indigo',                     // colore primario PrimeVue
  menu: [...],                           // voci sidebar
  labels: { clienti: 'Assistiti', ... }, // terminologia
  kpi: [...]                             // KPI in dashboard
}
```

**Aggiungere un vertical** (es. "aziende"): crea `app/config/profiles/azienda.ts`, registralo in `index.ts`, aggiungi le fixture in `app/mocks/`. Nessuna pagina da toccare.

## Passare dalle mock alle API reali

Le pagine parlano solo con gli store Pinia; gli store solo con i repository.
`app/services/index.ts` è l'unico punto da modificare:

```ts
export function useClientiRepo(): ClientiRepository {
  return httpClientiRepo // ← al posto di mockClientiRepo, stessa interfaccia
}
```

Le interfacce sono in `app/services/repositories/types.ts`.

## Licenza

Rilasciato sotto licenza [Apache 2.0](LICENSE) — © 2026 Nicola Solazzo.
Il copyright resta dell'autore: chi riusa il codice deve mantenere l'attribuzione
(file `NOTICE`) e dichiarare le modifiche apportate.

## Documentazione

- `docs/DESIGN_SYSTEM.md` — token, componenti, pattern UI
- `docs/ARCHITECTURE.md` — ADR con decisioni e trade-off

## Struttura

```
app/
├── config/profiles/   # ← il cuore: un file per vertical
├── services/          # repository (mock oggi, HTTP domani)
├── mocks/             # fixture per profilo
├── stores/            # Pinia (auth, clienti, fatture, scadenze)
├── components/
│   ├── app/           # shell: sidebar, topbar, switch profilo
│   └── ui/            # KpiCard, CrudTable, StatusTag, ChartCard…
├── pages/             # dashboard, clienti, fatture, scadenze, login
├── composables/       # useProfile, useTheme, useCsvExport
└── middleware/        # guard auth mock
```
