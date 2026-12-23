// [EN] FILE: games/rent/components/geometry.ts — where each of the 32 squares lies: a ring round a 9 × 9 grid, the
//      Survival Airlock in the top left corner, then clockwise. The corners are a little larger than the rest
//      (CORNER), so the centre of a square and of a token on it is counted here, in shares of the board. Several
//      tokens on one square stand beside each other and grow smaller.
// [RU] ФАЙЛ: где лежит каждая из 32 клеток: кольцо по краю сетки 9 × 9, Шлюз выживания в левом верхнем углу, дальше
//      по часовой стрелке. Углы чуть больше остальных (CORNER), поэтому центр клетки и фишки на ней считается здесь,
//      в долях поля. Несколько фишек на одной клетке стоят рядом и становятся меньше.
export type Edge = 'top' | 'right' | 'bottom' | 'left';

export const GRID = 9;
/** [EN] A corner is this many times wider than a square; Rent.module.css builds the grid from the same number. [RU] Угол во столько раз шире клетки; Rent.module.css строит сетку из того же числа. */
export const CORNER = 1.3;
const LAST = GRID - 1;
const TOTAL = 2 * CORNER + (GRID - 2);

export function cellOf(square: number): { readonly row: number; readonly column: number; readonly edge: Edge; readonly corner: boolean } {
  const side = Math.floor(square / LAST);
  const step = square % LAST;
  const corner = step === 0;
  if (side === 0) return { row: 0, column: step, edge: 'top', corner };
  if (side === 1) return { row: step, column: LAST, edge: 'right', corner };
  if (side === 2) return { row: LAST, column: LAST - step, edge: 'bottom', corner };
  return { row: LAST - step, column: 0, edge: 'left', corner };
}

/** [EN] The start and the size of a track in shares of the board. [RU] Начало и размер дорожки сетки в долях поля. */
function track(index: number): { readonly start: number; readonly size: number } {
  const size = (index === 0 || index === LAST ? CORNER : 1) / TOTAL;
  const start = index === 0 ? 0 : (CORNER + (index - 1)) / TOTAL;
  return { start, size };
}

/** [EN] The places of 1–6 tokens on a square, in shares of its side from the centre, and the size of each. [RU] Места 1–6 фишек на клетке в долях её стороны от центра и размер каждой. */
const CROWD: readonly { readonly size: number; readonly places: readonly (readonly [number, number])[] }[] = [
  { size: 0.62, places: [[0, 0]] },
  { size: 0.48, places: [[-0.23, 0], [0.23, 0]] },
  { size: 0.44, places: [[-0.23, -0.2], [0.23, -0.2], [0, 0.23]] },
  { size: 0.44, places: [[-0.23, -0.22], [0.23, -0.22], [-0.23, 0.22], [0.23, 0.22]] },
  { size: 0.34, places: [[-0.3, -0.22], [0, -0.22], [0.3, -0.22], [-0.17, 0.2], [0.17, 0.2]] },
  { size: 0.34, places: [[-0.3, -0.2], [0, -0.2], [0.3, -0.2], [-0.3, 0.2], [0, 0.2], [0.3, 0.2]] },
];

/** [EN] The same on a large board, where the names are written: two low rows above two lines of a name. [RU] То же на большом поле, где написаны названия: два низких ряда над двумя строками названия. */
const NAMED: typeof CROWD = [
  { size: 0.53, places: [[0, 0]] },
  { size: 0.42, places: [[-0.23, 0], [0.23, 0]] },
  { size: 0.31, places: [[-0.2, -0.16], [0.2, -0.16], [0, 0.16]] },
  { size: 0.31, places: [[-0.2, -0.16], [0.2, -0.16], [-0.2, 0.16], [0.2, 0.16]] },
  { size: 0.29, places: [[-0.31, -0.15], [0, -0.15], [0.31, -0.15], [-0.17, 0.15], [0.17, 0.15]] },
  { size: 0.29, places: [[-0.31, -0.15], [0, -0.15], [0.31, -0.15], [-0.31, 0.15], [0, 0.15], [0.31, 0.15]] },
];
/** [EN] What two lines of a name and the coloured band take, in sides of a square. [RU] Сколько занимают две строки названия и цветная полоса, в сторонах клетки. */
export const NAME_STRIP = 0.36;
const BAND = 0.14;

/** [EN] The centre and the width of a token, in percent of the board; `named` — on a board with names. [RU] Центр и ширина фишки в процентах поля; `named` — на поле с названиями. */
export function tokenBox(square: number, index: number, count: number, named = false): { readonly x: number; readonly y: number; readonly width: number } {
  const { row, column, edge, corner } = cellOf(square);
  const across = track(column);
  const down = track(row);
  const list = named ? NAMED : CROWD;
  const crowd = list[Math.min(Math.max(count, 1), list.length) - 1];
  const [dx, dy] = crowd.places[Math.min(index, crowd.places.length - 1)];
  const x = (across.start + across.size * 0.5 + (named ? dx / TOTAL : across.size * dx)) * 100;
  const width = (crowd.size / TOTAL) * 100;
  if (!named) return { x, y: (down.start + down.size * (0.5 + dy)) * 100, width };
  // [EN] The free room of the square: under the band of the lower row, above the name (and the band of the upper row).
  // [RU] Свободное место клетки: под полосой нижнего ряда, над названием (и полосой верхнего ряда).
  const from = edge === 'bottom' && !corner ? BAND / TOTAL : 0;
  const to = down.size - (NAME_STRIP + (edge === 'top' && !corner ? BAND : 0) + (corner ? 0.06 : 0)) / TOTAL;
  return { x, y: (down.start + (from + to) / 2 + dy / TOTAL) * 100, width };
}
