// Metas de la cuenca de visitas: al llenarse una se abre la siguiente.
export const METAS = [500, 1000, 2500, 5000, 10000, 25000, 50000, 100000, 250000, 500000, 1000000];

export function metaPara(value) {
  return METAS.find((meta) => meta > value) ?? Math.ceil((value + 1) / 1000000) * 1000000;
}

// Meta anterior, ya llena (0 al principio)
export function metaAnterior(value) {
  return [...METAS].reverse().find((meta) => meta <= value) ?? 0;
}
