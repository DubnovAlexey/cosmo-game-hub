// [EN] FILE: games/rent/characters.ts — how each of the thirty space guests trades in «Blood Rent»: greed (how eagerly
//      the hero buys, bids and infects), building and caution (how much money the hero keeps in reserve), from 0 to 1.
//      Who they are, their names and pictures are shared by all the games (shared/characters, SPACE_FOLK). The
//      skills of the heroes belong to the second version of the game.
// [RU] ФАЙЛ: как торгуется каждый из тридцати космических гостей в «Кровной ренте»: жадность (как охотно герой
//      покупает, торгуется и заражает), стройка и осторожность (сколько денег держит про запас), от 0 до 1. Кто они,
//      их имена и картинки — общие для всех игр (shared/characters, SPACE_FOLK). Умения героев — вторая версия игры.
// [EN] A relative path on purpose: Node runs the tests directly and knows no @shared alias.
// [RU] Относительный путь нарочно: Node запускает тесты напрямую и не знает псевдонима @shared.
// noinspection ES6PreferShortImport
import { SPACE_FOLK, type CharacterId } from '../../shared/characters/roster.ts';
import type { RentManner } from './engine/index.ts';

export type RentHeroId = Exclude<CharacterId, 'dummy'>;

const manner = (greed: number, building: number, caution: number): RentManner => Object.freeze({ greed, building, caution });

export const MANNERS: Readonly<Record<string, RentManner>> = Object.freeze({
  markus: manner(0.3, 0.4, 0.8), // the eternal trainee: afraid of every invoice
  vera: manner(0.7, 0.5, 0.4), // deals in bodies, buys what others will need
  grob: manner(0.5, 0.3, 0.9), // the taxman keeps a reserve for every fine
  nekro: manner(0.9, 0.6, 0.4), // infects as soon as a capsule is spare
  brut: manner(0.6, 0.9, 0.1), // builds first, counts later
  eva: manner(0.5, 0.7, 0.7), // everything according to the schedule
  vakuum: manner(0.9, 0.3, 0.2), // a pirate: grabs, does not build
  xavier: manner(0.4, 0.5, 0.9), // every coin on the abacus
  ksi: manner(0.95, 0.7, 0.3), // the hive grows
  sporus: manner(0.7, 0.8, 0.5), // a gardener: plants everywhere
  torgovets: manner(0.8, 0.2, 0.6), // buys and waits for the price
  vivisector: manner(0.5, 0.4, 0.5), // cuts neither more nor less than needed
  globb: manner(1, 0.6, 0.3), // an oligarch: wants it all
  gorizont: manner(0.8, 0.4, 0.7), // draws everything in, slowly
  klony: manner(0.6, 0.6, 0.5), // one head for, one against
  kraken: manner(0.6, 0.3, 0.4), // hunts the single estate others need
  malakor: manner(0.7, 0.8, 0.6), // cathedrals must be built
  kurtizanka: manner(0.75, 0.5, 0.35), // takes what belongs to others
  skeleton: manner(0.4, 0.95, 0.3), // a lord needs a citadel
  vudu: manner(0.65, 0.4, 0.55), // patience and pins
  obzhorin: manner(0.95, 0.5, 0.15), // eats without chewing
  zero: manner(0.6, 0.6, 0.1), // nothing to lose, not even a name
  drednout: manner(0.5, 0.85, 0.65), // fortifies the position
  kollektor: manner(0.75, 0.3, 0.8), // lends, waits, comes for it
  zazerkal: manner(0.5, 0.5, 0.5), // does exactly what you would do
  zhrets: manner(0.85, 0.7, 0.25), // the worm must be fed
  sshivatel: manner(0.55, 0.75, 0.45), // builds from what is left
  krik: manner(0.8, 0.45, 0.2), // loud and at once
  pozhiratel: manner(1, 0.8, 0.05), // eats stars, not to mention stations
  smert: manner(0.35, 0.5, 0.95), // is in no hurry at all
});

export const mannerOf = (id: string): RentManner => MANNERS[id] ?? manner(0.5, 0.5, 0.5);
/** [EN] The Clones speak and act as two. [RU] Клоны говорят и действуют вдвоём. */
export const isPlural = (id: string): boolean => id === 'klony';
export const isRentHero = (value: unknown): value is RentHeroId => SPACE_FOLK.some(id => id === value);

/** [EN] `count` different heroes at random, without the ones in `except`. [RU] `count` разных героев наугад, без тех, кто в `except`. */
export function pickHeroes(count: number, random: () => number, except: readonly string[] = []): RentHeroId[] {
  const pool = SPACE_FOLK.filter(id => !except.includes(id));
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}
