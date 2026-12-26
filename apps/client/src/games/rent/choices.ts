// [EN] FILE: games/rent/choices.ts — what you can press now: the sentence that explains the moment and the buttons with
//      the decisions behind them. A decision that is not allowed is not offered, or stands grey with the reason beside
//      it. Pure functions without React: the tests take every enabled button of thousands of positions to the engine
//      and check that it is accepted and does what is written on it.
// [RU] ФАЙЛ: что сейчас можно нажать: фраза, которая объясняет момент, и кнопки с решениями за ними. Неразрешённое
//      решение не предлагается или стоит серым, а причина написана рядом. Чистые функции без React: тесты относят
//      каждую включённую кнопку из тысяч позиций в движок и проверяют, что он её принимает и что она делает то, что
//      на ней написано.
import {
  ALIMONY_BUYOUT, BID_STEP, BOARD, CITADEL, COLLAPSE, COURT_FLESH, CRUISER_FIND, CRUISER_WOUND, FLESH_PRICE, FLESH_STEP, HEAL, OWN_LAB_FEE,
  QUARANTINE_BAIL, QUARANTINE_FLESH, RANSOM, SPACEPORT, START_BIO, TELEPORT_PRICE, buyPlasmaPrice, canBuild, canInfect, canPawn, canRedeem, canSell,
  canTakeOver, courtToll, liquidValue, modulePrice, ownsSector, priceOf, redeemPrice, rentOf, sectorOf, sellPlasmaPrice, takeoverPrice, totalOf,
  type RentAction, type RentState,
} from './engine/index.ts';
import { squareName, squareTitle } from './describe.ts';
import type { RentTexts, Who } from './i18n/types.ts';

export interface Choice {
  readonly id: string;
  readonly label: string;
  readonly action: RentAction | null;
  readonly enabled: boolean;
  readonly tone: 'main' | 'plain' | 'danger';
}
export interface Moment {
  readonly prompt: string;
  readonly hint: string | null;
  readonly choices: readonly Choice[];
}

const choice = (label: string, action: RentAction | null, enabled = true, tone: Choice['tone'] = 'plain'): Choice => ({
  id: action ? JSON.stringify(action) : label, label, action, enabled, tone,
});

/** [EN] The bids offered to a person: the smallest, then jumps — only those the purse can pay. [RU] Ставки, которые предлагаются человеку: наименьшая и прыжки — только те, что по карману. */
export const bidsOf = (bid: number, cash: number): number[] => [BID_STEP, 5 * BID_STEP, 10 * BID_STEP].map(step => bid + step).filter(amount => amount <= cash);

/** [EN] Your freedom and your alimony: they are bought at any moment of your turn, except in debt. [RU] Ваша свобода и ваши алименты: выкупаются в любой момент хода, кроме долга. */
function freedom(game: RentState, me: number, t: RentTexts, who: (player: number) => Who): Choice[] {
  const player = game.players[me];
  if (player.corpse !== null) return [choice(t.actions.ransom(RANSOM), { type: 'ransom' }, player.cash >= RANSOM)];
  return player.liens
    .filter(owner => !game.players[owner].bankrupt && player.cash >= ALIMONY_BUYOUT)
    .map(owner => choice(t.actions.buyout(who(owner), ALIMONY_BUYOUT), { type: 'buyout', owner }));
}

/** [EN] What the square changes on the board: it completes my sector or a rival's one; null — neither. [RU] Что клетка меняет на поле: закрывает мой сектор или сектор соперника; null — ни того, ни другого. */
function stake(game: RentState, square: number, me: number, t: RentTexts, who: (player: number) => Who): string | null {
  const cell = BOARD[square];
  if (cell.kind !== 'estate') return null;
  const owners = new Set(sectorOf(square).filter(other => other !== square).map(other => game.owner[other]));
  const [owner] = owners;
  if (owners.size !== 1 || owner === null || owner === undefined) return null;
  return owner === me ? t.prompts.buyWhole(t.sectors[cell.sector]) : t.prompts.buyRival(t.sectors[cell.sector], who(owner));
}
const together = (...lines: readonly (string | null)[]): string | null => lines.filter(Boolean).join(' ') || null;

/** [EN] The buttons of a debt that sell the estates: at most this many, the rest are in the list of the estates. [RU] Кнопки долга, которые продают владения: не больше стольких, остальные — в списке владений. */
const DEBT_SALES = 3;
/**
 * [EN] The ways to raise the missing credits from the estates, right beside the debt: on a phone the list of the estates
 *      is a screen lower. The cheapest one that covers the debt by itself comes first, a lone square before a whole
 *      sector. [RU] Чем добрать недостающее из владений, прямо рядом с долгом: на телефоне список владений — экраном
 *      ниже. Первым идёт самое дешёвое, что закроет долг само, и одиночная клетка раньше целого сектора.
 */
function debtSales(game: RentState, me: number, missing: number, t: RentTexts): Choice[] {
  const ways = game.owner.flatMap((owner, square): { square: number; credits: number; type: 'sell' | 'pawn' }[] => {
    if (owner !== me) return [];
    if (canSell(game, square, me)) return [{ square, credits: Math.floor(modulePrice(square) / 2), type: 'sell' }];
    return canPawn(game, square, me) ? [{ square, credits: Math.floor(priceOf(square) / 2), type: 'pawn' }] : [];
  });
  const enough = (credits: number): boolean => credits >= missing;
  ways.sort((a, b) => Number(enough(b.credits)) - Number(enough(a.credits)) || Number(ownsSector(game, a.square)) - Number(ownsSector(game, b.square))
    || (enough(a.credits) ? a.credits - b.credits : b.credits - a.credits));
  return ways.slice(0, DEBT_SALES).map(({ square, credits, type }) => choice(t.actions.named(squareTitle(t, square), t.actions[type](credits)), { type, square }));
}

/** [EN] The moment of the player `me`, whose decision the game waits for. [RU] Момент игрока `me`, чьего решения ждёт игра. */
export function momentOf(game: RentState, me: number, t: RentTexts, who: (player: number) => Who): Moment {
  const { phase } = game;
  const player = game.players[me];
  const corpse = player.corpse !== null;
  const { actions, prompts } = t;
  switch (phase.kind) {
    case 'roll':
      return {
        prompt: player.corpse !== null ? prompts.corpse(who(player.corpse)) : game.doubles > 0 ? prompts.again : prompts.roll,
        hint: corpse ? prompts.corpseRule(RANSOM) : null,
        choices: [choice(actions.roll, { type: 'roll' }, true, 'main'), ...freedom(game, me, t, who)],
      };
    case 'quarantine':
      return {
        prompt: prompts.quarantine((player.quarantine ?? 0) + 1),
        hint: null,
        choices: [
          choice(actions.rollDouble, { type: 'roll' }, true, 'main'),
          ...(player.passes > 0 ? [choice(actions.leaveCard, { type: 'leave', how: 'card' } as const)] : []),
          choice(actions.leaveCredits(QUARANTINE_BAIL), { type: 'leave', how: 'credits' }, player.cash >= QUARANTINE_BAIL),
          choice(actions.leaveCapsule, { type: 'leave', how: 'capsule' }, player.plasma > 0),
          ...(corpse ? [] : [choice(actions.leaveFlesh(QUARANTINE_FLESH), { type: 'leave', how: 'flesh' }, player.bio > QUARANTINE_FLESH, 'danger')]),
          ...freedom(game, me, t, who),
        ],
      };
    case 'buy': {
      const price = priceOf(phase.square);
      // [EN] The rent as it will be with this owner: a whole sector doubles it, the gates count together. [RU] Рента, какой она станет у этого хозяина: целый сектор её удваивает, врата считаются вместе.
      const rent = rentOf({ ...game, owner: game.owner.map((owner, square) => (square === phase.square ? me : owner)) }, phase.square);
      const missing = price - player.cash;
      return {
        prompt: prompts.buy(squareName(t, phase.square), price, rent),
        hint: corpse ? (game.options.auction ? prompts.buyCorpse : null) : together(stake(game, phase.square, me, t, who), missing > 0 ? prompts.buyShort(missing) : null),
        choices: [
          ...(corpse ? [] : [choice(actions.buy(price), { type: 'buy' }, missing <= 0, 'main')]),
          choice(game.options.auction ? actions.declineAuction : actions.decline, { type: 'decline' }, true, corpse ? 'main' : 'plain'),
        ],
      };
    }
    case 'auction':
      return {
        prompt: prompts.auction(squareName(t, phase.square), priceOf(phase.square)),
        hint: together(prompts.auctionBid(phase.bid, phase.leader === null ? null : who(phase.leader)), stake(game, phase.square, me, t, who)),
        choices: [
          ...bidsOf(phase.bid, player.cash).map((amount, index) => choice(actions.bid(amount), { type: 'bid', amount }, true, index === 0 ? 'main' : 'plain')),
          choice(actions.pass, { type: 'pass' }),
        ],
      };
    case 'takeover': {
      const cell = BOARD[phase.square];
      const price = takeoverPrice(phase.square);
      return {
        prompt: prompts.takeover(squareName(t, phase.square), who(game.owner[phase.square] ?? me), cell.kind === 'estate' ? t.sectors[cell.sector] : ''),
        hint: player.cash < price ? prompts.buyShort(price - player.cash) : null,
        choices: [choice(actions.takeover(price), { type: 'takeover' }, canTakeOver(game, phase.square, me), 'main'), choice(actions.skip, { type: 'skip' })],
      };
    }
    case 'lab': {
      const owner = game.owner[phase.square] ?? me;
      const own = owner === me;
      const healed = Math.min(HEAL, START_BIO - player.bio);
      return {
        prompt: own ? prompts.labOwn(healed) : prompts.lab(who(owner), healed),
        hint: null,
        choices: [
          own ? choice(actions.healOwn(OWN_LAB_FEE), { type: 'heal' }, player.cash >= OWN_LAB_FEE, 'main') : choice(actions.healAlimony, { type: 'heal' }),
          choice(actions.skip, { type: 'skip' }, true, own ? 'plain' : 'main'),
        ],
      };
    }
    case 'market': {
      const price = buyPlasmaPrice(game.infection);
      return {
        prompt: prompts.market,
        hint: null,
        choices: [
          ...(corpse ? [] : [choice(actions.buyPlasma(price), { type: 'buyPlasma' }, player.cash >= price)]),
          choice(actions.sellPlasma(sellPlasmaPrice(game.infection)), { type: 'sellPlasma' }, player.plasma > 0),
          ...(corpse ? [] : [choice(actions.sellFlesh(FLESH_STEP, FLESH_PRICE), { type: 'flesh' }, player.bio > FLESH_STEP, 'danger')]),
          choice(actions.leaveMarket, { type: 'skip' }, true, 'main'),
        ],
      };
    }
    case 'cruiser':
      return {
        prompt: prompts.cruiser(CRUISER_FIND, CRUISER_WOUND),
        hint: null,
        choices: [choice(actions.risk, { type: 'risk' }, true, 'danger'), choice(actions.walkBy, { type: 'skip' }, true, 'main')],
      };
    case 'spaceport': {
      const able = !corpse && player.cash >= TELEPORT_PRICE;
      return { prompt: prompts.spaceport, hint: able ? prompts.teleportPick : null, choices: [choice(actions.teleport(TELEPORT_PRICE), null, able), choice(actions.stay, { type: 'skip' }, true, 'main')] };
    }
    case 'court': {
      const toll = courtToll(game, me);
      return {
        prompt: prompts.court,
        hint: null,
        choices: [
          choice(actions.courtCredits(toll), { type: 'court', choice: 'credits' }, true, 'main'),
          ...(corpse ? [] : [choice(actions.courtFlesh(COURT_FLESH), { type: 'court', choice: 'flesh' }, player.bio > COURT_FLESH, 'danger')]),
        ],
      };
    }
    case 'debt': {
      const total = totalOf(phase.debts);
      const missing = total - player.cash;
      const creditors = phase.debts.flatMap(debt => (typeof debt.to === 'number' ? [debt.to] : []));
      const lost = liquidValue(game, me) < total;
      const falls = creditors.length > 0 && !corpse;
      const owed = creditors.length > 1 ? prompts.debtEach(phase.debts[0].amount, total) : prompts.debt(total, creditors.length === 1 ? who(creditors[0]) : null);
      return {
        prompt: game.infection >= COLLAPSE ? `${owed} ${prompts.debtLast}` : owed,
        hint: lost ? together(prompts.debtLost, falls ? prompts.corpseRule(RANSOM) : null) : missing > 0 ? prompts.debtShort(missing) : null,
        choices: [
          choice(actions.pay(total), { type: 'pay' }, missing <= 0, 'main'),
          ...(lost || missing <= 0 ? [] : [
            ...debtSales(game, me, missing, t),
            ...(player.plasma > 0 ? [choice(actions.sellPlasma(sellPlasmaPrice(game.infection)), { type: 'sellPlasma' } as const)] : []),
            ...(!corpse && player.bio > FLESH_STEP ? [choice(actions.sellFlesh(FLESH_STEP, FLESH_PRICE), { type: 'flesh' } as const, true, 'danger')] : []),
          ]),
          ...(lost ? [choice(falls ? actions.fallCorpse(who(creditors[0])) : actions.bankrupt, { type: 'bankrupt' }, true, 'danger')] : []),
        ],
      };
    }
    case 'end':
      return {
        prompt: player.quarantine !== null ? t.table.quarantined : prompts.end,
        hint: null,
        choices: [choice(actions.end, { type: 'end' }, true, 'main'), ...freedom(game, me, t, who)],
      };
    case 'over':
      return { prompt: '', hint: null, choices: [] };
  }
}

/** [EN] What you may do with a square of yours on your turn; only what is allowed now. [RU] Что можно сделать со своей клеткой в свой ход; только разрешённое сейчас. */
export function manageOf(game: RentState, square: number, me: number, t: RentTexts): Choice[] {
  const { phase } = game;
  if (game.owner[square] !== me || game.turn !== me || phase.kind === 'auction' || phase.kind === 'over') return [];
  const debt = phase.kind === 'debt';
  const { actions } = t;
  return [
    ...(!debt && canBuild(game, square, me)
      ? [choice(game.level[square] === CITADEL - 1 ? actions.citadel(modulePrice(square)) : actions.build(modulePrice(square)), { type: 'build', square } as const, true, 'main')] : []),
    ...(!debt && canInfect(game, square, me) ? [choice(actions.infect, { type: 'infect', square } as const, true, 'danger')] : []),
    ...(!debt && canRedeem(game, square, me) ? [choice(actions.redeem(redeemPrice(square)), { type: 'redeem', square } as const)] : []),
    ...(canSell(game, square, me) ? [choice(actions.sell(Math.floor(modulePrice(square) / 2)), { type: 'sell', square } as const)] : []),
    ...(canPawn(game, square, me) ? [choice(actions.pawn(Math.floor(priceOf(square) / 2)), { type: 'pawn', square } as const)] : []),
  ];
}

/** [EN] Flying to this square from the spaceport. [RU] Полёт на эту клетку из космопорта. */
export function flightTo(game: RentState, square: number, me: number, t: RentTexts): Choice | null {
  const player = game.players[me];
  if (game.phase.kind !== 'spaceport' || game.turn !== me || square === SPACEPORT || player.corpse !== null || player.cash < TELEPORT_PRICE) return null;
  return choice(t.actions.flyHere(TELEPORT_PRICE), { type: 'teleport', square }, true, 'main');
}
