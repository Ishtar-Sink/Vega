/** Limite de fatias da rosca; da 7ª em diante, as categorias viram "Outros" (decisão 23). */
export const MAX_SLICES = 6;
/** Ângulo mínimo de uma fatia, em radianos, para ela continuar visível (CB-06). */
export const MIN_SLICE_ANGLE = 0.02;
/** Raio do furo sobre o raio externo. */
export const INNER_RATIO = 0.6;
/** Largura do traço que separa as fatias, em px do SVG. */
export const SLICE_GAP = 2;
// Uma fatia sozinha não fecha o arco: com início igual ao fim, ele sumiria.
export const FULL_TURN = 2 * Math.PI - 0.0001;
