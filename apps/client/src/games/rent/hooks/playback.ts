// [EN] FILE: games/rent/hooks/playback.ts — how one decision is shown. The engine answers a roll with everything that
//      follows from it at once (the walk, a card, another walk, a rent); a person must see it step by step. This file
//      turns the new lines of the log into frames: the dice fall, the token goes square by square, the card turns
//      over, the rent is named. Pure functions without React and without timers, so the tests read every frame.
// [RU] ФАЙЛ: как показывается одно решение. Движок отвечает на бросок сразу всем, что из него следует (путь, карта,
//      ещё один путь, рента), а человеку нужно видеть это по шагам. Файл превращает новые строки хода партии в кадры:
//      падают кубики, фишка идёт клетка за клеткой, переворачивается карта, называется рента. Чистые функции без React
//      и без таймеров, поэтому тесты читают каждый кадр.
import { BOARD_SIZE, DECKS, QUARANTINE, type DeckId, type LogEntry } from '../engine/index.ts';

export interface ShownCard { readonly deck: DeckId; readonly id: string }

/** [EN] What the board shows while a decision is being played out. [RU] Что показывает поле, пока решение проигрывается. */
export interface Frame {
  /** [EN] How long the frame stays, ms. [RU] Сколько держится кадр, мс. */
  readonly ms: number;
  readonly positions: readonly number[];
  readonly dice: readonly [number, number] | null;
  readonly card: ShownCard | null;
  /** [EN] The line of the log this frame shows. [RU] Строка хода партии, которую показывает кадр. */
  readonly entry: LogEntry | null;
  /** [EN] The dice are rolling in this frame. [RU] В этом кадре катятся кубики. */
  readonly rolling: boolean;
}

export interface PlaybackStart {
  readonly positions: readonly number[];
  readonly dice: readonly [number, number] | null;
  readonly card: ShownCard | null;
}

export interface PlaybackOptions {
  /** [EN] 1 — calm, less — faster. [RU] 1 — спокойно, меньше — быстрее. */
  readonly pace: number;
  /** [EN] The reader asked for less motion: the token does not walk, it stands on its square at once. [RU] Читатель просил меньше движения: фишка не идёт, а сразу стоит на клетке. */
  readonly still: boolean;
  /** [EN] Your own cards stay longer. [RU] Ваши карты держатся дольше. */
  readonly you: number;
}

const ROLL_MS = 750;
const STEP_MS = 150;
/** [EN] The longest walk of a token, however far it goes. [RU] Самый долгий путь фишки, как бы далеко она ни шла. */
const WALK_MS = 1700;
const CARD_MS = { you: 2800, other: 1900 };
const LINE_MS = 1000;
/** [EN] Your own building and pawning is seen at once: nothing to wait for. [RU] Ваши стройка и заклад видны сразу: ждать нечего. */
const OWN_MS = 260;
const OWN: readonly LogEntry['kind'][] = ['build', 'sell', 'pawn', 'market'];

/** [EN] The squares a token passes, the last one included; a card may lead backwards. [RU] Клетки, которые проходит фишка, вместе с последней; карта может вести назад. */
export function pathOf(from: number, to: number, back: boolean): number[] {
  const step = back ? -1 : 1;
  const path: number[] = [];
  for (let square = from; square !== to && path.length < BOARD_SIZE;) {
    square = (square + step + BOARD_SIZE) % BOARD_SIZE;
    path.push(square);
  }
  return path;
}

/** [EN] The card sends its player backwards. [RU] Карта отправляет игрока назад. */
function leadsBack(entry: LogEntry | undefined): boolean {
  if (entry?.kind !== 'card') return false;
  const effect = DECKS[entry.deck].find(card => card.id === entry.id)?.effect;
  return effect?.kind === 'moveBy' && effect.steps < 0;
}

export function framesOf(entries: readonly LogEntry[], start: PlaybackStart, options: PlaybackOptions): Frame[] {
  const frames: Frame[] = [];
  let { dice, card } = start;
  const positions = [...start.positions];
  const push = (ms: number, entry: LogEntry | null, rolling = false) => {
    frames.push({ ms: Math.max(16, Math.round(ms * options.pace)), positions: [...positions], dice, card, entry, rolling });
  };
  entries.forEach((entry, index) => {
    switch (entry.kind) {
      case 'roll':
        dice = entry.dice;
        card = null;
        push(ROLL_MS, entry, true);
        break;
      case 'move': {
        // [EN] A teleport writes its line after the move: that token does not walk, it jumps. [RU] Телепорт пишет свою строку после хода: такая фишка не идёт, а прыгает.
        const jumps = entries[index + 1]?.kind === 'teleport';
        const path = jumps || options.still ? [entry.to] : pathOf(positions[entry.player], entry.to, leadsBack(entries[index - 1]));
        const step = Math.min(STEP_MS, WALK_MS / Math.max(1, path.length));
        for (const square of path) {
          positions[entry.player] = square;
          push(step, null);
        }
        if (entry.salary) push(LINE_MS, entry);
        break;
      }
      case 'card':
        card = { deck: entry.deck, id: entry.id };
        push(entry.player === options.you ? CARD_MS.you : CARD_MS.other, entry);
        break;
      case 'quarantine':
        positions[entry.player] = QUARANTINE;
        push(LINE_MS, entry);
        break;
      case 'corpse':
        // [EN] Your own fall comes with the rule about it: two sentences are not read in a second. [RU] О вашем падении сказано вместе с правилом: две фразы за секунду не прочесть.
        push(entry.player === options.you ? CARD_MS.you : LINE_MS, entry);
        break;
      default:
        push('player' in entry && entry.player === options.you && OWN.includes(entry.kind) ? OWN_MS : LINE_MS, entry);
    }
  });
  return frames;
}
