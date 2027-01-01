/**
 * Lector de tickets de supermercado.
 *
 * v1: SIMULADO. Devuelve las líneas de un ticket de ejemplo ya normalizadas,
 * para enseñar el flujo completo (escanear → revisar → confirmar).
 * No lee fotos reales.
 *
 * v2: OCR real (foto del ticket → texto → normalización de nombres de súper
 * a ingredientes). Este módulo es el único sitio que habrá que cambiar:
 * la vista de revisión ya trabaja con `TicketLine[]`.
 */
export interface TicketLine {
  /** Texto tal cual saldría en el ticket. */
  raw: string
  /** Ingrediente normalizado, o null si no es comida. */
  ingredient: string | null
}

const EXAMPLE_TICKET: TicketLine[] = [
  { raw: 'PECHUGA POLLO 900G', ingredient: 'pollo' },
  { raw: 'CEBOLLA MORADA 1KG', ingredient: 'cebolla' },
  { raw: 'YOGUR GRIEGO NAT 125G', ingredient: 'yogur griego' },
  { raw: 'MIEL MILFLORES 350G', ingredient: 'miel' },
  { raw: 'LIMA UNIDAD', ingredient: 'lima' },
  { raw: 'CURRY MOLIDO 40G', ingredient: 'curry' },
  { raw: 'ZANAHORIA 500G', ingredient: 'zanahoria' },
  { raw: 'QUESO CREMA LIGHT', ingredient: 'queso crema' },
  { raw: 'AJO MALLA 3UD', ingredient: 'ajo' },
  { raw: 'PAPEL HIGIENICO 12R', ingredient: null },
  { raw: 'DETERGENTE LIQUIDO', ingredient: null },
]

export function scanTicket(): Promise<TicketLine[]> {
  return new Promise((resolve) => setTimeout(() => resolve(EXAMPLE_TICKET), 1600))
}
