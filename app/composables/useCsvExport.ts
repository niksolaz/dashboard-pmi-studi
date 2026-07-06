export interface CsvColumn {
  field: string
  header: string
}

/**
 * Export CSV client-side, formato italiano:
 * separatore `;` e BOM UTF-8 per l'apertura diretta in Excel.
 */
export function useCsvExport() {
  function exportCsv(filename: string, rows: Record<string, unknown>[], columns: CsvColumn[]) {
    const esc = (value: unknown) => {
      const s = value == null ? '' : String(value)
      return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
    }

    const lines = [
      columns.map((c) => esc(c.header)).join(';'),
      ...rows.map((row) => columns.map((c) => esc(row[c.field])).join(';'))
    ]

    const blob = new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename.endsWith('.csv') ? filename : `${filename}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  return { exportCsv }
}
