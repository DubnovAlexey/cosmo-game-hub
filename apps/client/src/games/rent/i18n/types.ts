// [EN] FILE: games/rent/i18n/types.ts — the shape of the texts of «Blood Rent», the same for all five languages
//      (Russian is the master): the names of the squares, the sectors and the cards, a line about every square, the
//      words of the table, the buttons, the lines of the log and the rules for the player. Sentences that need a
//      name, a number or a square are functions, so every language builds them in its own word order and agrees them
//      with the player: you, a man, a woman or two heads on one body.
// [RU] ФАЙЛ: форма текстов «Кровной ренты», одна для всех пяти языков (основной — русский): названия клеток,
//      секторов и карт, строка о каждой клетке, слова стола, кнопки, строки хода партии и правила для игрока. Фразы,
//      которым нужны имя, число или клетка, — функции: каждый язык строит их в своём порядке слов и согласует с
//      игроком: вы, мужчина, женщина или две головы на одном теле.
// [EN] Relative paths on purpose: the Node tests read the dictionaries and know no aliases.
// [RU] Относительные пути нарочно: тесты Node читают словари и не знают псевдонимов.
// noinspection ES6PreferShortImport
import type { Language } from '../../../shared/i18n/languages.ts';
import type { CornerId, DeckId, SectorId } from '../engine/rules.ts';

/** [EN] A player in a sentence. [RU] Игрок во фразе. */
export interface Who {
  readonly name: string;
  /** [EN] To whom, where the language has cases; else the name. [RU] Кому — там, где в языке есть падежи; иначе само имя. */
  readonly to: string;
  readonly female: boolean;
  /** [EN] Several in one body (the Clones): the verb is plural. [RU] Несколько в одном теле (Клоны): глагол во множественном числе. */
  readonly plural: boolean;
  readonly you: boolean;
}

export interface CardText {
  readonly title: string;
  readonly text: string;
}

export interface RuleSection {
  readonly title: string;
  readonly lines: readonly string[];
}

export type LengthId = 'short' | 'long' | 'collapse';
export type FreeHow = 'double' | 'credits' | 'capsule' | 'flesh' | 'card' | 'served';
export type AboutId = CornerId | DeckId | 'cruiser' | 'spaceport' | 'oxygenTax';

export interface RentTexts {
  readonly language: Language;
  readonly gameTitle: string;
  readonly tagline: string;
  /** [EN] The estates and the gates by their id in engine/rules.ts. [RU] Владения и врата по их id из engine/rules.ts. */
  readonly squares: Readonly<Record<string, string>>;
  /** [EN] A line about each estate and gate: who died there and what the money is for. [RU] Строка о каждом владении и вратах: кто там умер и за что деньги. */
  readonly tales: Readonly<Record<string, string>>;
  readonly sectors: Readonly<Record<SectorId, string>>;
  readonly corners: Readonly<Record<CornerId, string>>;
  readonly special: { readonly cruiser: string; readonly spaceport: string; readonly oxygenTax: string };
  /** [EN] What happens on a square nobody can own. [RU] Что происходит на клетке, которую нельзя купить. */
  readonly about: Readonly<Record<AboutId, string>>;
  readonly decks: Readonly<Record<DeckId, string>>;
  readonly cards: Readonly<Record<DeckId, Readonly<Record<string, CardText>>>>;
  readonly resources: {
    readonly credits: string;
    readonly plasma: string;
    readonly bio: string;
    readonly infection: string;
    readonly infectionHint: string;
  };
  readonly header: {
    readonly language: string;
    readonly savedAt: (time: string) => string;
    readonly menu: string;
    readonly rules: string;
  };
  readonly setup: {
    readonly title: string;
    readonly intro: string;
    readonly hero: string;
    readonly anotherHero: string;
    readonly players: string;
    readonly another: string;
    readonly auction: string;
    readonly auctionHint: string;
    readonly takeover: string;
    readonly takeoverHint: string;
    readonly on: string;
    readonly off: string;
    readonly length: string;
    readonly lengths: Readonly<Record<LengthId, string>>;
    readonly lengthHints: Readonly<Record<LengthId, string>>;
    readonly start: string;
    readonly continue: string;
    readonly savedLine: (when: string) => string;
    readonly close: string;
  };
  readonly table: {
    readonly board: string;
    readonly you: string;
    readonly players: string;
    readonly yourTurn: string;
    readonly theirTurn: (who: Who) => string;
    /** [EN] `limit` 0 — the game has no limit of rounds. [RU] `limit` 0 — у партии нет предела кругов. */
    readonly round: (round: number, limit: number) => string;
    readonly dice: (a: number, b: number) => string;
    readonly free: string;
    readonly yours: string;
    readonly owner: string;
    readonly price: string;
    readonly rentTable: string;
    readonly rentBare: string;
    readonly rentWhole: string;
    readonly rentGates: (count: number) => string;
    readonly modules: (count: number) => string;
    readonly modulePrice: string;
    readonly citadel: string;
    readonly pawned: string;
    readonly infected: string;
    readonly infectedRent: (percent: number) => string;
    readonly corpse: (master: Who) => string;
    readonly quarantined: string;
    readonly bankrupt: string;
    readonly liens: (names: string) => string;
    readonly passes: (count: number) => string;
    readonly here: (names: string) => string;
    readonly holdings: string;
    readonly noHoldings: string;
    readonly holdingsHint: string;
    readonly notYourTurn: string;
    readonly faster: string;
    readonly calmer: string;
    readonly resign: string;
    readonly resignSure: string;
    readonly cancel: string;
    /** [EN] Out of choosing a square, back to the buttons. [RU] Из выбора клетки обратно к кнопкам. */
    readonly back: string;
    readonly close: string;
  };
  readonly actions: {
    readonly roll: string;
    readonly rollDouble: string;
    readonly buy: (price: number) => string;
    readonly decline: string;
    readonly declineAuction: string;
    readonly bid: (amount: number) => string;
    readonly pass: string;
    readonly takeover: (price: number) => string;
    readonly skip: string;
    readonly healOwn: (fee: number) => string;
    readonly healAlimony: string;
    readonly leaveCredits: (amount: number) => string;
    readonly leaveCapsule: string;
    readonly leaveFlesh: (percent: number) => string;
    readonly leaveCard: string;
    readonly sellFlesh: (percent: number, credits: number) => string;
    readonly buyPlasma: (credits: number) => string;
    readonly sellPlasma: (credits: number) => string;
    readonly leaveMarket: string;
    readonly risk: string;
    readonly walkBy: string;
    readonly teleport: (price: number) => string;
    readonly stay: string;
    readonly flyHere: (price: number) => string;
    readonly courtCredits: (amount: number) => string;
    readonly courtFlesh: (percent: number) => string;
    readonly build: (price: number) => string;
    readonly citadel: (price: number) => string;
    readonly sell: (price: number) => string;
    readonly pawn: (price: number) => string;
    readonly redeem: (price: number) => string;
    readonly infect: string;
    readonly buyout: (owner: Who, price: number) => string;
    readonly ransom: (price: number) => string;
    readonly pay: (amount: number) => string;
    readonly fallCorpse: (master: Who) => string;
    readonly bankrupt: string;
    readonly end: string;
    /** [EN] The same button away from the square itself: its name goes first. [RU] Та же кнопка вдали от самой клетки: впереди её название. */
    readonly named: (square: string, action: string) => string;
  };
  readonly prompts: {
    readonly roll: string;
    readonly again: string;
    readonly corpse: (master: Who) => string;
    /** [EN] Said before the fall, in the minute of it and on every turn after it. [RU] Звучит до падения, в саму его минуту и в каждый ход после. */
    readonly corpseRule: (ransom: number) => string;
    readonly buy: (square: string, price: number, rent: number) => string;
    readonly buyShort: (missing: number) => string;
    /** [EN] What is at stake: the square completes your sector, or the sector of a rival. [RU] Что на кону: клетка закроет ваш сектор или сектор соперника. */
    readonly buyWhole: (sector: string) => string;
    readonly buyRival: (sector: string, owner: Who) => string;
    readonly buyCorpse: string;
    readonly auction: (square: string, price: number) => string;
    readonly auctionBid: (bid: number, leader: Who | null) => string;
    readonly auctionWait: (who: Who) => string;
    readonly takeover: (square: string, owner: Who, sector: string) => string;
    readonly labOwn: (percent: number) => string;
    readonly lab: (owner: Who, percent: number) => string;
    readonly market: string;
    readonly cruiser: (capsules: number, percent: number) => string;
    readonly spaceport: string;
    readonly teleportPick: string;
    readonly court: string;
    readonly quarantine: (attempt: number) => string;
    readonly debt: (amount: number, to: Who | null) => string;
    /** [EN] The same debt to every opponent. [RU] Одинаковый долг каждому сопернику. */
    readonly debtEach: (amount: number, total: number) => string;
    /** [EN] The station is at 100 %, but the debt comes first. [RU] Станция заражена на 100 %, но сначала долг. */
    readonly debtLast: string;
    readonly debtShort: (missing: number) => string;
    readonly debtLost: string;
    readonly end: string;
  };
  readonly log: {
    readonly title: string;
    readonly empty: string;
    readonly roll: (who: Who, a: number, b: number) => string;
    readonly salary: (who: Who, credits: number, percent: number) => string;
    readonly buy: (who: Who, square: string, price: number) => string;
    readonly auction: (who: Who, square: string, price: number) => string;
    readonly noBids: (square: string) => string;
    readonly takeover: (who: Who, owner: Who, square: string, price: number) => string;
    readonly rent: (who: Who, owner: Who, square: string, amount: number) => string;
    readonly fleshRent: (who: Who, owner: Who, square: string, percent: number) => string;
    readonly due: (who: Who, amount: number) => string;
    readonly card: (who: Who, deck: string, title: string) => string;
    readonly quarantine: (who: Who) => string;
    readonly free: (who: Who, how: FreeHow) => string;
    readonly heal: (who: Who, square: string) => string;
    readonly soldFlesh: (who: Who, credits: number) => string;
    readonly boughtPlasma: (who: Who, credits: number) => string;
    readonly soldPlasma: (who: Who, credits: number) => string;
    readonly cruiser: (who: Who, lucky: boolean) => string;
    readonly teleport: (who: Who, square: string) => string;
    readonly courtCredits: (who: Who, credits: number) => string;
    readonly courtFlesh: (who: Who, percent: number) => string;
    readonly infect: (who: Who, sector: string) => string;
    readonly build: (who: Who, square: string, modules: number) => string;
    readonly citadel: (who: Who, square: string) => string;
    readonly sell: (who: Who, square: string) => string;
    readonly pawn: (who: Who, square: string) => string;
    readonly redeem: (who: Who, square: string) => string;
    readonly corpse: (who: Who, master: Who) => string;
    readonly ransom: (who: Who) => string;
    readonly buyout: (who: Who, owner: Who) => string;
    readonly bankrupt: (who: Who) => string;
    readonly collapse: string;
  };
  readonly result: {
    readonly won: string;
    readonly lost: (who: Who) => string;
    readonly fallen: string;
    readonly resigned: string;
    readonly collapse: string;
    readonly byRounds: string;
    /** [EN] A corpse may be worth more than the winner: only the free can win. [RU] Труп бывает богаче победителя: победить может только свободный. */
    readonly notFree: string;
    readonly lastFree: string;
    readonly ranking: string;
    readonly again: string;
  };
  readonly manners: {
    readonly greed: string;
    readonly building: string;
    readonly caution: string;
    readonly low: string;
    readonly middle: string;
    readonly high: string;
  };
  readonly hero: {
    readonly about: (name: string) => string;
    readonly close: string;
    readonly dweller: string;
    readonly guest: string;
  };
  readonly rules: { readonly title: string; readonly sections: readonly RuleSection[] };
}
