// [EN] FILE: games/rent/describe.ts — a line of the log in words: which sentence of the dictionary tells it and with
//      which names, squares and numbers. The walk of a token has no line of its own unless a salary was paid.
// [RU] ФАЙЛ: строка хода партии словами: какая фраза словаря её рассказывает и с какими именами, клетками и числами.
//      У пути фишки нет своей строки, если по дороге не выдали жалованье.
import { BOARD, CITADEL, RADIATION, RANSOM, type LogEntry, type RentOptions } from './engine/index.ts';
import type { RentTexts, Who } from './i18n/types.ts';

/** [EN] The name of any square of the board. [RU] Название любой клетки поля. */
export function squareName(t: RentTexts, square: number): string {
  const cell = BOARD[square];
  switch (cell.kind) {
    case 'corner': return t.corners[cell.id];
    case 'card': return t.decks[cell.deck];
    case 'due': return t.special.oxygenTax;
    case 'cruiser': return t.special.cruiser;
    case 'spaceport': return t.special.spaceport;
    default: return t.squares[cell.id];
  }
}

/** [EN] The same name on its own, outside a sentence: Russian inner quotes become the outer ones. [RU] То же название само по себе, вне фразы: внутренние кавычки становятся внешними. */
export const squareTitle = (t: RentTexts, square: number): string => squareName(t, square).replace(/„(.+)“/, '«$1»');

/** [EN] "Rent: 15": French puts a no-break space before the colon. [RU] «Рента: 15»: во французском перед двоеточием неразрывный пробел. */
export const labelled = (t: RentTexts, label: string, value: string | number): string => `${label}${t.language === 'fr' ? '\u00a0' : ''}: ${value}`;

/** [EN] The square a line of the log is about; null — about no square. [RU] Клетка, о которой строка хода партии; null — ни о какой. */
export const squareOf = (entry: LogEntry): number | null => ('square' in entry ? entry.square : entry.kind === 'teleport' ? entry.to : null);

export function describe(entry: LogEntry, t: RentTexts, who: (player: number) => Who, options: RentOptions): string | null {
  const log = t.log;
  switch (entry.kind) {
    case 'roll': return log.roll(who(entry.player), entry.dice[0], entry.dice[1]);
    case 'move': return entry.salary ? log.salary(who(entry.player), options.salary, RADIATION) : null;
    case 'buy': return log.buy(who(entry.player), squareName(t, entry.square), entry.price);
    case 'auction': return entry.player === null ? log.noBids(squareName(t, entry.square)) : log.auction(who(entry.player), squareName(t, entry.square), entry.price);
    case 'takeover': return log.takeover(who(entry.player), who(entry.owner), squareName(t, entry.square), entry.price);
    case 'rent': return (entry.flesh ? log.fleshRent : log.rent)(who(entry.player), who(entry.owner), squareName(t, entry.square), entry.amount);
    case 'due': return log.due(who(entry.player), entry.amount);
    case 'card': return log.card(who(entry.player), t.decks[entry.deck], t.cards[entry.deck][entry.id].title);
    case 'quarantine': return log.quarantine(who(entry.player));
    case 'free': return log.free(who(entry.player), entry.how);
    case 'heal': return log.heal(who(entry.player), squareName(t, entry.square));
    case 'market': return { flesh: log.soldFlesh, buyPlasma: log.boughtPlasma, sellPlasma: log.soldPlasma }[entry.deal](who(entry.player), entry.credits);
    case 'cruiser': return log.cruiser(who(entry.player), entry.lucky);
    case 'teleport': return log.teleport(who(entry.player), squareName(t, entry.to));
    case 'court': return entry.flesh > 0 ? log.courtFlesh(who(entry.player), entry.flesh) : log.courtCredits(who(entry.player), entry.credits);
    case 'infect': {
      const cell = BOARD[entry.square];
      return cell.kind === 'estate' ? log.infect(who(entry.player), t.sectors[cell.sector]) : null;
    }
    case 'build': return entry.level === CITADEL ? log.citadel(who(entry.player), squareName(t, entry.square)) : log.build(who(entry.player), squareName(t, entry.square), entry.level);
    case 'sell': return log.sell(who(entry.player), squareName(t, entry.square));
    case 'pawn': return (entry.redeem ? log.redeem : log.pawn)(who(entry.player), squareName(t, entry.square));
    case 'corpse': {
      const line = log.corpse(who(entry.player), who(entry.master));
      return who(entry.player).you ? `${line}. ${t.prompts.corpseRule(RANSOM)}` : line;
    }
    case 'ransom': return log.ransom(who(entry.player));
    case 'buyout': return log.buyout(who(entry.player), who(entry.owner));
    case 'bankrupt': return log.bankrupt(who(entry.player));
    case 'collapse': return log.collapse;
  }
}
