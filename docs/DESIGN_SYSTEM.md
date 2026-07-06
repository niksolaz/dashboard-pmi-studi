# Design System — Gestionale PMI Studi Professionali

Boilerplate dashboard config-driven per avvocati, commercialisti e notai.
Stack: **Nuxt 4 + Vue 3 + PrimeVue (tema Aura) + Chart.js**. Lingua: italiano. Dark mode inclusa.

---

## 1. Principi

1. **Consistenza prima della creatività** — si usano i componenti PrimeVue standard, senza restyling custom. Ogni pagina è composta dagli stessi blocchi riusabili.
2. **Config-driven, non code-driven** — il vertical (avvocato/commercialista/notaio) non cambia i componenti, cambia solo la *configurazione*: menu, etichette, KPI, colore accento.
3. **Flessibilità nei vincoli** — i componenti applicativi (KpiCard, CrudTable…) accettano props e slot, mai fork del codice.
4. **Tutto documentato** — ogni componente nuovo va aggiunto a questo file.

---

## 2. Design Token

I token derivano dal tema **Aura** di PrimeVue (CSS variables `--p-*`). Non si usano mai valori hardcoded nei componenti: sempre variabili.

### 2.1 Colori

| Token | Valore (light) | Uso |
|---|---|---|
| `--p-primary-color` | dinamico per profilo | Azioni primarie, link, stato attivo menu |
| `--p-surface-0` | `#ffffff` | Sfondo card |
| `--p-surface-50` | `#f8fafc` | Sfondo pagina |
| `--p-surface-200` | `#e2e8f0` | Bordi, divisori |
| `--p-text-color` | `#334155` | Testo primario |
| `--p-text-muted-color` | `#64748b` | Testo secondario |

**Colore accento per profilo** (definito in `app/config/profiles/*.ts`, applicato via `updatePrimaryPalette`):

| Profilo | Palette | Motivazione |
|---|---|---|
| Avvocato | `indigo` | Istituzionale, forense |
| Commercialista | `teal` | Numerico, finanziario |
| Notaio | `amber` (scuro) | Sigillo, tradizione |

**Colori semantici** (fissi, uguali per tutti i profili):

| Semantica | Token PrimeVue | Uso |
|---|---|---|
| Successo | `green` | Fattura pagata, pratica chiusa |
| Attenzione | `orange` | Scadenza vicina, fattura in attesa |
| Errore | `red` | Fattura scaduta, adempimento mancato |
| Info | `sky` | Note, stati neutri |

### 2.2 Tipografia

| Ruolo | Dimensione | Peso |
|---|---|---|
| Titolo pagina (h1) | 1.5rem | 600 |
| Titolo sezione/card (h2) | 1.125rem | 600 |
| Corpo | 1rem | 400 |
| Secondario/meta | 0.875rem | 400 |
| KPI numero | 1.875rem | 700 |

Font: system stack di default PrimeVue (`Inter var` fallback ai system font). Nessun font custom nel boilerplate.

### 2.3 Spaziatura e raggi

- Scala spacing: multipli di `0.25rem` (usare utility CSS o `gap`), padding card standard `1.25rem`.
- Border radius: `--p-border-radius-md` (6px) per controlli, `--p-border-radius-lg` (8px) per card.
- Ombre: solo `--p-surface-card` shadow di default PrimeVue. Nessuna ombra custom.

### 2.4 Dark mode

- Attivata con classe `.p-dark` su `<html>` (selector configurato in `nuxt.config`).
- Toggle in topbar, preferenza salvata (composable `useTheme`, cookie/localStorage).
- Regola: nessun colore hardcoded ⇒ dark mode gratis su tutti i componenti.

---

## 3. Layout

### 3.1 AppShell (layout `default`)

```
┌────────────────────────────────────────────┐
│ Topbar: logo · nome studio │ 🔍 · 🌙 · 👤 │
├──────────┬─────────────────────────────────┤
│ Sidebar  │  <NuxtPage>                     │
│ (menu da │  PageHeader                     │
│ profilo) │  contenuto…                     │
└──────────┴─────────────────────────────────┘
```

- **Sidebar**: 260px, collassabile a icone (breakpoint `lg`), drawer su mobile. Voci menu generate da `profile.menu`.
- **Topbar**: switch profilo (Select), toggle dark mode, menu utente (Avatar + Menu).
- **Layout `auth`**: pagina login centrata, senza shell.

### 3.2 Griglia pagina

- Dashboard: griglia KPI 4 colonne (`xl`) → 2 (`md`) → 1 (`sm`); sotto, grafici 2 colonne → 1.
- Pagine elenco: PageHeader + Toolbar + DataTable a piena larghezza.

---

## 4. Componenti applicativi

Wrapper sottili sopra PrimeVue, in `app/components/`. Prefisso `App*` per lo shell, nessun prefisso per i blocchi di dominio.

### 4.1 KpiCard

Card sintetica per la dashboard.

| Prop | Tipo | Default | Descrizione |
|---|---|---|---|
| `label` | `string` | — | Etichetta KPI (da config profilo) |
| `value` | `string \| number` | — | Valore formattato |
| `icon` | `string` | — | Icona PrimeIcons (`pi pi-*`) |
| `trend` | `number?` | — | Variazione % (verde se >0, rosso se <0) |
| `severity` | `'success'\|'warn'\|'danger'\|'info'?` | — | Colore icona |

Stati: default, loading (Skeleton). Basata su `Card`.

### 4.2 PageHeader

Titolo pagina + breadcrumb + slot `actions` (bottoni a destra). Basata su `Breadcrumb` + heading.

### 4.3 CrudTable

Tabella elenco standard usata da Clienti, Fatture, Scadenze.

| Prop | Tipo | Descrizione |
|---|---|---|
| `items` | `T[]` | Righe |
| `columns` | `ColumnDef[]` | `{ field, header, sortable?, type? }` — da config profilo dove serve |
| `loading` | `boolean` | Skeleton righe |
| `searchPlaceholder` | `string` | Filtro globale |

Comportamenti inclusi: ricerca globale, sort, paginazione (10/25/50), slot `actions` per riga (visualizza/modifica/elimina), bottone **Export CSV** in toolbar, empty state.
Basata su `DataTable`, `Column`, `Toolbar`, `IconField`.

### 4.4 StatusTag

Mappa uno stato di dominio su `Tag` PrimeVue con severità semantica.

| Stato dominio | Severity |
|---|---|
| `pagata` / `attiva` / `completata` | `success` |
| `in_attesa` / `in_scadenza` / `bozza` | `warn` |
| `scaduta` / `annullata` | `danger` |
| default | `info` |

La mappa etichette è in config (`profile.labels.status`) così ogni vertical usa la propria terminologia.

### 4.5 ChartCard

Card con titolo + grafico Chart.js (`Chart` di PrimeVue). Props: `title`, `type` (`line|bar|doughnut`), `data`, `options?`. I colori del dataset leggono le CSS variables del tema ⇒ coerenti in dark mode.

### 4.6 EmptyState

Icona + messaggio + CTA opzionale. Usato da CrudTable e pagine vuote.

### 4.7 ConfirmDelete

Wrapper su `ConfirmDialog` per eliminazioni, testo in italiano, bottone danger.

---

## 5. Pattern

### 5.1 Form (crea/modifica entità)

- `Dialog` modale per il boilerplate MVP (no pagine dedicate).
- Campi: `InputText`, `InputNumber`, `DatePicker`, `Select`, `Textarea` con `FloatLabel`.
- Validazione inline: messaggio sotto il campo (`Message severity="error" size="small"`), bordo `invalid`.
- Submit: bottone primario con `loading`; esito con `Toast` (successo verde, errore rosso).

### 5.2 Feedback

| Caso | Componente |
|---|---|
| Esito azione (salva/elimina) | `Toast` (top-right) |
| Conferma distruttiva | `ConfirmDialog` |
| Errore di caricamento | `Message` inline nella pagina |
| Caricamento | `Skeleton` (mai spinner a pagina intera) |

### 5.3 Navigazione

- Sidebar = fonte unica di navigazione, generata da `profile.menu` (`{ label, icon, route }`).
- Stato attivo: `router-link-active` + colore primario.
- Breadcrumb in PageHeader su pagine di secondo livello.

---

## 6. Accessibilità

- Componenti PrimeVue: ARIA e tastiera già gestiti; non rimuovere `aria-*` nei wrapper.
- Contrasto: palette per profilo scelte con contrasto AA su testo bianco (600+).
- Focus visibile sempre (`focus ring` del tema, non disabilitarlo).
- Icone decorative con `aria-hidden`; bottoni icon-only con `aria-label` italiano.

---

## 7. Do / Don't

| ✅ Do | ❌ Don't |
|---|---|
| Usa `--p-*` CSS variables | Hardcodare hex nei componenti |
| Nuova voce di menu ⇒ modifica config profilo | Duplicare layout per vertical |
| Terminologia da `profile.labels` | Stringhe di dominio hardcoded nelle pagine |
| Wrapper `App*`/blocchi documentati qui | Usare DataTable "nudo" in ogni pagina |
| Severità semantiche fisse | Colori semantici diversi per profilo |
