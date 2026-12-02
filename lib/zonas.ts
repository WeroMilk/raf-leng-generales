import { getCctNumeroRegex } from "./raf-config";

/**
 * Mapeo de escuelas (por número) a zona.
 * Poblar cuando se conozca la asignación escuela → zona.
 */
export const ESCUELA_A_ZONA: Record<number, number> = {
  4: 7003,
  5: 7003,
  10: 7003,
  35: 7003,
  7: 7004,
  17: 7004,
  25: 7004,
  32: 7004,
  2: 7005,
  22: 7005,
  31: 7005,
  45: 7005,
  33: 7005,
  28: 7009,
  37: 7009,
  43: 7009,
  3: 7010,
  12: 7010,
  21: 7010,
  40: 7010,
  29: 7011,
  34: 7011,
  14: 7011,
};

/** Zonas que tienen al menos una escuela en el sistema */
export const ZONAS_CON_ESCUELAS = [...new Set(Object.values(ESCUELA_A_ZONA))].sort((a, b) => a - b);

/** Extrae el número de escuela del CCT */
export function getNumeroEscuela(cct: string): number | null {
  const m = cct.match(getCctNumeroRegex());
  if (!m) return null;
  const num = parseInt(m[1], 10);
  return num;
}

/** Obtiene la zona de una escuela por su CCT */
export function getZonaPorCct(cct: string): number | null {
  const num = getNumeroEscuela(cct);
  if (num == null) return null;
  return ESCUELA_A_ZONA[num] ?? null;
}

/** Filtra escuelas por zona(s): si zonas está vacío, devuelve todas */
export function filtrarEscuelasPorZona<T extends { cct: string }>(
  escuelas: T[],
  zonas: number[]
): T[] {
  if (zonas.length === 0) return escuelas;
  return escuelas.filter((e) => {
    const z = getZonaPorCct(e.cct);
    return z != null && zonas.includes(z);
  });
}

/** Parsea ?zona=1&zona=3 desde searchParams o page params */
export function parseZonasParam(z?: string | string[] | null): number[] {
  if (!z) return [];
  const arr = Array.isArray(z) ? z : [z];
  return arr
    .map((x) => parseInt(String(x), 10))
    .filter((n) => !isNaN(n) && n > 0)
    .sort((a, b) => a - b);
}

/** Etiqueta compacta para el selector de zonas */
export function etiquetaFiltroZonas(zonas: number[]): string {
  if (zonas.length === 1) return `Zona ${zonas[0]}`;
  return "Zonas";
}
