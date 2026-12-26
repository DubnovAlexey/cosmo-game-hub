// [EN] FILE: games/rent/tests/table.test.ts — the table of «Blood Rent» without a browser. Whole games are played through
//      the same buttons a person presses (choices.ts): every enabled button is taken to the engine, which must accept
//      it; there is always at least one; what the buttons say about money is what the purse then loses. The playback
//      (hooks/playback.ts) of every decision ends exactly where the engine put the tokens. Every line of the log has
//      words in all five languages. Tokens stand inside their squares and never cover each other.
// [RU] ФАЙЛ: стол «Кровной ренты» без браузера. Целые партии играются теми же кнопками, что нажимает человек
//      (choices.ts): каждую включённую кнопку относим в движок, и он обязан её принять; хотя бы одна есть всегда; то,
//      что кнопки говорят о деньгах, кошелёк потом и теряет. Проигрывание (hooks/playback.ts) каждого решения
//      кончается ровно там, куда фишки поставил движок. У каждой строки хода партии есть слова на всех пяти языках.
//      Фишки стоят внутри своих клеток и не закрывают друг друга.
import assert from 'node:assert/strict';
import test from 'node:test';
import { bidsOf, flightTo, manageOf, momentOf, type Choice } from '../choices.ts';
import { CORNER, NAME_STRIP, cellOf, tokenBox } from '../components/geometry.ts';
import { describe as tell, squareName } from '../describe.ts';
import {
  BOARD, BOARD_SIZE, COLLAPSE, DEFAULT_OPTIONS, RANSOM, SECTOR_SQUARES, act, actor, chooseRentAction, createRandom, liquidValue, newRentGame, rentOf, totalOf, type LogEntry, type RentAction, type RentState,
} from '../engine/index.ts';
import { framesOf, pathOf } from '../hooks/playback.ts';
import en from '../i18n/en.ts';
import es from '../i18n/es.ts';
import fr from '../i18n/fr.ts';
import he from '../i18n/he.ts';
import ru from '../i18n/ru.ts';
import type { RentTexts, Who } from '../i18n/types.ts';

const ALL: readonly RentTexts[] = [ru, en, he, es, fr];
const who = (player: number): Who => ({ name: `Игрок ${player}`, to: `Игроку ${player}`, female: player % 2 === 1, plural: player === 4, you: player === 0 });

/** [EN] Every button of the moment: the tray, the estates, the flights. [RU] Все кнопки момента: лоток, владения, полёты. */
function buttonsOf(game: RentState, me: number, t: RentTexts): Choice[] {
  const tray = momentOf(game, me, t, who).choices;
  const estates = BOARD.flatMap((_, square) => manageOf(game, square, me, t));
  const flights = BOARD.flatMap((_, square) => { const flight = flightTo(game, square, me, t); return flight ? [flight] : []; });
  return [...tray, ...estates, ...flights];
}

test('every enabled button is a legal decision, and there is always one to press', () => {
  const seen = new Map<string, number>();
  const kinds = new Set<string>();
  let checked = 0;
  for (let seed = 1; seed <= 60; seed += 1) {
    const random = createRandom(seed);
    const count = 2 + (seed % 5);
    let game = newRentGame(count, random, { ...DEFAULT_OPTIONS, auction: seed % 3 !== 0, takeover: seed % 4 !== 0, roundLimit: seed % 2 === 0 ? 0 : 40 });
    for (let step = 0; step < 6000 && game.phase.kind !== 'over'; step += 1) {
      const me = actor(game);
      const enabled = buttonsOf(game, me, ru).filter(choice => choice.enabled && choice.action);
      assert.ok(enabled.length > 0, `seed ${seed}, step ${step}: nothing to press in ${game.phase.kind}`);
      kinds.add(game.phase.kind);
      const { prompt } = momentOf(game, me, ru, who);
      const promised = Number(/(\d+)\D*$/.exec(prompt)?.[1]);
      for (const { action, label } of enabled) {
        const after = act(game, action as RentAction, createRandom(step));
        checked += 1;
        const type = (action as RentAction).type;
        seen.set(type, (seen.get(type) ?? 0) + 1);
        const paid = game.players[me].cash - after.players[me].cash;
        // [EN] The rent and the flesh in the question are what the square and the lab then give. [RU] Рента и плоть в вопросе — ровно то, что потом дают клетка и лаборатория.
        if (type === 'buy' && game.phase.kind === 'buy') assert.equal(rentOf(after, game.phase.square), promised, prompt);
        if (type === 'heal') assert.equal(after.players[me].bio - game.players[me].bio, Number(/(\d+)\s%/.exec(prompt)?.[1]), prompt);
        // [EN] The price on the button is the price that is paid. [RU] Цена на кнопке — та, что уплачена.
        const price = Number(/\d+/.exec(label)?.[0]);
        if (['buy', 'build', 'redeem', 'takeover', 'buyPlasma'].includes(type)) assert.equal(paid, price, `${label}: paid ${paid}`);
        if (type === 'pawn' || type === 'sell' || type === 'sellPlasma') {
          // [EN] A corpse earns for its master, a patient pays the alimony. [RU] Труп зарабатывает для хозяина, пациент платит алименты.
          if (game.players[me].corpse === null && game.players[me].liens.length === 0) assert.equal(-paid, price, `${label}: got ${-paid}`);
        }
      }
      // [EN] A half of the decisions is pressed at random, a half is the bot's. [RU] Половину решений нажимаем наугад, половину — как бот.
      const next = random() < 0.5 ? enabled[Math.floor(random() * enabled.length)].action as RentAction : chooseRentAction(game, { greed: 0.7, building: 0.7, caution: 0.3 });
      game = act(game, next, random);
    }
  }
  assert.ok(checked > 50000, `only ${checked} buttons were checked`);
  for (const type of ['roll', 'buy', 'decline', 'bid', 'pass', 'takeover', 'skip', 'heal', 'flesh', 'buyPlasma', 'sellPlasma', 'risk', 'teleport', 'court', 'leave', 'build', 'sell', 'pawn', 'redeem', 'infect', 'ransom', 'buyout', 'pay', 'bankrupt', 'end']) {
    assert.ok(seen.has(type), `the decision «${type}» never had a button`);
  }
  assert.ok(kinds.size >= 11, `only ${[...kinds].join(', ')} were met`);
});

test('a debt names everybody it is owed to and offers the estates that cover it', () => {
  const game = newRentGame(3, createRandom(5), DEFAULT_OPTIONS);
  const [buoy, probe] = SECTOR_SQUARES.scrapyard;
  const [throne] = SECTOR_SQUARES.flagship;
  const poor: RentState = {
    ...game, owner: game.owner.map((_, square) => (square === buoy || square === probe || square === throne ? 0 : null)),
    players: game.players.map((player, index) => (index === 0 ? { ...player, cash: 20 } : player)), phase: { kind: 'debt', debts: [{ to: 1, amount: 25 }, { to: 2, amount: 25 }] },
  };
  const moment = momentOf(poor, 0, ru, who);
  assert.equal(moment.prompt, 'Вы должны каждому сопернику по 25, всего 50.');
  const sales = moment.choices.flatMap(({ action, label }) => (action?.type === 'pawn' ? [{ square: action.square, label }] : []));
  // [EN] The lone square of the flagship covers the debt; the whole scrapyard, which takes double rent, comes after it.
  // [RU] Одиночная клетка флагмана закрывает долг; целая свалка с двойной рентой идёт после неё.
  assert.deepEqual(sales.map(({ square }) => square), [throne, probe, buoy]);
  assert.match(sales[1].label, /^Зонд-сторож: заложить за 35$/);
  assert.match(momentOf({ ...poor, infection: COLLAPSE }, 0, ru, who).prompt, /Станция уже рушится/);
  assert.match(momentOf({ ...poor, phase: { kind: 'debt', debts: [{ to: 'bank', amount: 50 }] } }, 0, ru, who).prompt, /станции 50/);
  // [EN] Before a purchase the table says whose sector the square completes. [RU] Перед покупкой стол говорит, чей сектор закроет клетка.
  const buying = (owner: number): RentState => ({ ...poor, owner: poor.owner.map((_, square) => (square === buoy ? owner : null)), phase: { kind: 'buy', square: probe }, players: game.players });
  assert.match(momentOf(buying(0), 0, ru, who).hint ?? '', /Закроет ваш сектор/);
  assert.match(momentOf(buying(2), 0, ru, who).hint ?? '', /Хозяин остальных: Игрок 2/);
  assert.equal(momentOf({ ...buying(0), phase: { kind: 'buy', square: throne } }, 0, ru, who).hint, null);
});

test('whatever a bot may decide, a person has a button for', () => {
  for (let seed = 100; seed < 125; seed += 1) {
    const random = createRandom(seed);
    let game = newRentGame(4, random, DEFAULT_OPTIONS);
    for (let step = 0; step < 4000 && game.phase.kind !== 'over'; step += 1) {
      const me = actor(game);
      const wanted = chooseRentAction(game, { greed: 0.9, building: 0.8, caution: 0.2 });
      const lost = game.phase.kind === 'debt' && liquidValue(game, me) < totalOf(game.phase.debts);
      if (wanted.type !== 'bid') {
        const offered = buttonsOf(game, me, ru).filter(choice => choice.enabled).map(choice => JSON.stringify(choice.action));
        // [EN] A bot sells out before it falls; a person who cannot pay anyway is shown the fall at once.
        // [RU] Бот перед падением распродаётся; человеку, которому всё равно не расплатиться, сразу показано падение.
        if (lost) assert.ok(offered.includes(JSON.stringify({ type: 'bankrupt' })), 'a lost debt has no way out');
        else assert.ok(offered.some(text => { const action = JSON.parse(text); return action && Object.entries(wanted).every(([key, value]) => action[key] === value); }), `no button for ${JSON.stringify(wanted)} in ${game.phase.kind}`);
      }
      game = act(game, wanted, random);
    }
  }
  assert.deepEqual(bidsOf(0, 1000), [10, 50, 100]);
  assert.deepEqual(bidsOf(90, 150), [100, 140]);
  assert.deepEqual(bidsOf(90, 95), []);
});

test('the playback of a decision ends where the engine put the tokens', () => {
  const kinds = new Set<LogEntry['kind']>();
  for (let seed = 1; seed <= 25; seed += 1) {
    const random = createRandom(seed);
    let game = newRentGame(3, random, DEFAULT_OPTIONS);
    let positions = game.players.map(player => player.position);
    for (let step = 0; step < 3000 && game.phase.kind !== 'over'; step += 1) {
      const next = act(game, chooseRentAction(game, { greed: 0.8, building: 0.6, caution: 0.3 }), random);
      const entries = next.log.slice(game.log.length);
      const frames = framesOf(entries, { positions, dice: game.dice, card: null }, { pace: 1, still: seed % 5 === 0, you: 0 });
      entries.forEach(entry => kinds.add(entry.kind));
      if (frames.length > 0) positions = [...frames[frames.length - 1].positions];
      assert.deepEqual(positions, next.players.map(player => player.position), `seed ${seed}, step ${step}: ${entries.map(entry => entry.kind).join(', ')}`);
      for (const frame of frames) assert.ok(frame.ms >= 16 && frame.positions.every(square => square >= 0 && square < BOARD_SIZE));
      game = next;
    }
  }
  assert.ok(kinds.has('teleport') && kinds.has('quarantine') && kinds.has('card'), 'the games were too quiet to prove anything');
});

test('a token walks the short way of the dice and backwards only by a card', () => {
  assert.deepEqual(pathOf(30, 2, false), [31, 0, 1, 2]);
  assert.deepEqual(pathOf(1, 30, true), [0, 31, 30]);
  const back = framesOf([{ kind: 'card', player: 0, deck: 'chance', id: 'back3' }, { kind: 'move', player: 0, to: 4, salary: false }], { positions: [7], dice: null, card: null }, { pace: 1, still: false, you: 0 });
  assert.deepEqual(back.map(frame => frame.positions[0]), [7, 6, 5, 4]);
  const jump = framesOf([{ kind: 'move', player: 0, to: 9, salary: false }, { kind: 'teleport', player: 0, to: 9 }], { positions: [22], dice: null, card: null }, { pace: 1, still: false, you: 0 });
  assert.deepEqual(jump.map(frame => frame.positions[0]), [9, 9]);
});

test('every line of the log and every moment has words in the five languages', () => {
  const lines = new Map<string, LogEntry>();
  for (let seed = 1; seed <= 80; seed += 1) {
    const random = createRandom(seed);
    let game = newRentGame(2 + (seed % 5), random, { ...DEFAULT_OPTIONS, roundLimit: 0 });
    for (let step = 0; step < 5000 && game.phase.kind !== 'over'; step += 1) {
      if (step % 7 === 0) for (const t of ALL) {
        const moment = momentOf(game, actor(game), t, who);
        for (const text of [moment.prompt, moment.hint ?? 'ok', ...moment.choices.map(choice => choice.label)]) {
          assert.ok(text.trim().length > 0 && !/undefined|NaN|\[object/.test(text), `${t.language}: «${text}» in ${game.phase.kind}`);
        }
      }
      game = act(game, chooseRentAction(game, { greed: 0.9, building: 0.8, caution: 0.1 }), random);
    }
    for (const entry of game.log) lines.set(`${entry.kind}-${'player' in entry ? entry.player : ''}-${entry.kind === 'card' ? entry.id : ''}`, entry);
  }
  assert.equal(new Set([...lines.values()].map(entry => entry.kind)).size, 24, 'not every kind of line was met');
  for (const t of ALL) for (const entry of lines.values()) {
    const text = tell(entry, t, who, DEFAULT_OPTIONS);
    if (entry.kind === 'move' && !entry.salary) { assert.equal(text, null); continue; }
    assert.ok(text && !/undefined|NaN|\[object| {2}/.test(text), `${t.language}: «${text}» for ${JSON.stringify(entry)}`);
  }
  // [EN] Only the squares of one deck share a name. [RU] Одно название делят только клетки одной колоды.
  const names = BOARD_SIZE - BOARD.filter(cell => cell.kind === 'card').length + new Set(BOARD.flatMap(cell => (cell.kind === 'card' ? [cell.deck] : []))).size;
  for (const t of ALL) assert.equal(new Set(BOARD.map((_, square) => squareName(t, square))).size, names, `${t.language}: two squares share a name`);
});

test('whoever falls is told at once that a corpse cannot win', () => {
  // [EN] Before the fall, in the minute of it and on every turn after it; the fall of an opponent says nothing of the kind. [RU] До падения, в саму его минуту и в каждый ход после; о падении соперника так не говорят.
  const fresh = newRentGame(3, createRandom(1), DEFAULT_OPTIONS);
  const doomed: RentState = { ...fresh, phase: { kind: 'debt', debts: [{ to: 1, amount: 50000 }] } };
  const fallen: RentState = { ...fresh, players: fresh.players.map((player, index) => (index === 0 ? { ...player, cash: 0, plasma: 0, corpse: 1 } : player)) };
  const fall = (player: number): LogEntry => ({ kind: 'corpse', player, master: player === 1 ? 2 : 1 });
  for (const t of ALL) {
    const rule = t.prompts.corpseRule(RANSOM);
    assert.ok(rule.includes(String(RANSOM)), t.language);
    assert.ok(momentOf(doomed, 0, t, who).hint?.endsWith(rule), `${t.language}: before the fall`);
    assert.ok(tell(fall(0), t, who, DEFAULT_OPTIONS)?.endsWith(rule), `${t.language}: the fall`);
    assert.ok(!tell(fall(1), t, who, DEFAULT_OPTIONS)?.includes(rule), `${t.language}: an opponent`);
    assert.equal(momentOf(fallen, 0, t, who).hint, rule, `${t.language}: every turn`);
    assert.equal(momentOf(fresh, 0, t, who).hint, null);
  }
  const shownFor = (player: number) => framesOf([fall(player)], { positions: [0, 0, 0], dice: null, card: null }, { pace: 1, still: false, you: 0 })[0].ms;
  assert.ok(shownFor(0) > 2 * shownFor(1), 'two sentences need more time than one');
});

test('the ring has 32 places, and the tokens of a square stand inside it beside each other', () => {
  const places = BOARD.map((_, square) => cellOf(square));
  assert.equal(new Set(places.map(({ row, column }) => `${row}:${column}`)).size, BOARD_SIZE);
  assert.ok(places.every(({ row, column }) => row === 0 || row === 8 || column === 0 || column === 8));
  assert.equal(places.filter(place => place.corner).length, 4);
  // [EN] The sides of a square in percent of the board: the corners are wider. [RU] Стороны клетки в процентах поля: углы шире.
  const unit = 100 / (2 * CORNER + 7);
  const start = (track: number): number => (track === 0 ? 0 : (CORNER + track - 1) * unit);
  const size = (track: number): number => (track === 0 || track === 8 ? CORNER * unit : unit);
  for (const named of [false, true]) for (let square = 0; square < BOARD_SIZE; square += 1) for (let count = 1; count <= 6; count += 1) {
    const { row, column } = cellOf(square);
    const boxes = Array.from({ length: count }, (_, index) => tokenBox(square, index, count, named));
    const where = `square ${square}, ${count} tokens${named ? ', with names' : ''}`;
    // [EN] On a board with names two lines of the name stay free under the tokens. [RU] На поле с названиями под фишками остаются свободными две строки названия.
    const bottom = start(row) + size(row) - (named ? NAME_STRIP * unit : 0);
    boxes.forEach((box, index) => {
      const half = box.width / 2;
      assert.ok(box.x - half >= start(column) - 0.4 && box.x + half <= start(column) + size(column) + 0.4, `${where}: a token hangs over the side`);
      assert.ok(box.y - half >= start(row) - 0.4 && box.y + half <= bottom + 0.4, `${where}: a token hangs over the edge or the name`);
      for (const other of boxes.slice(index + 1)) assert.ok(Math.hypot(box.x - other.x, box.y - other.y) > box.width * 0.85, `${where}: tokens cover each other`);
    });
  }
});
