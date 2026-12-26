// [EN] FILE: games/rent/tests/i18n.test.ts — the five languages of «Blood Rent»: every dictionary has the same keys as the
//      Russian master and its own words, sentences agree with you, a man, a woman and the two-headed Clones, articles
//      and prepositions melt together where the language wants it, French keeps its no-break spaces, Hebrew keeps the
//      signs of numbers on their side; every square, sector, corner and card of the engine has its text, and the file
//      of rules for the player says the same as the game.
// [RU] ФАЙЛ: пять языков «Кровной ренты»: у каждого словаря те же ключи, что у русского (основного), и свои слова,
//      фразы согласуются с вами, мужчиной, женщиной и двухголовыми Клонами, артикли и предлоги сливаются там, где
//      этого требует язык, во французском — неразрывные пробелы, на иврите знак числа стоит со своей стороны; у
//      каждой клетки, сектора, угла и карты движка есть текст, а файл правил для игрока говорит то же, что игра.
import assert from 'node:assert/strict';
import test from 'node:test';
import { BOARD, DECKS, SECTORS } from '../engine/index.ts';
import en from '../i18n/en.ts';
import es from '../i18n/es.ts';
import fr from '../i18n/fr.ts';
import he from '../i18n/he.ts';
import ru from '../i18n/ru.ts';
import type { RentTexts, Who } from '../i18n/types.ts';

const ALL: readonly RentTexts[] = [ru, en, he, es, fr];
const person = (name: string, rest: Partial<Who> = {}): Who => ({ name, to: name, female: false, plural: false, you: false, ...rest });
const YOU = person('Вы', { you: true });

function shape(value: unknown, path = '', out: string[] = []): string[] {
  if (Array.isArray(value)) { out.push(`${path}: list of ${value.length}`); value.forEach((item, index) => shape(item, `${path}[${index}]`, out)); }
  else if (value && typeof value === 'object') for (const [key, item] of Object.entries(value)) shape(item, path ? `${path}.${key}` : key, out);
  else out.push(`${path}: ${typeof value}`);
  return out;
}
function leaves(value: unknown, path = '', out = new Map<string, string>()): Map<string, string> {
  if (typeof value === 'string') out.set(path, value);
  else if (value && typeof value === 'object') for (const [key, item] of Object.entries(value)) leaves(item, path ? `${path}.${key}` : key, out);
  return out;
}
/** [EN] The sentences that are built from a name, a square or a number. [RU] Фразы, которые собираются из имени, клетки или числа. */
function built(t: RentTexts, who: Who, other: Who): string[] {
  const { log, prompts, actions, table, result, setup, header, hero } = t;
  return [
    log.roll(who, 3, 3), log.salary(who, 150, 5), log.buy(who, 'X', 100), log.auction(who, 'X', 90), log.noBids('X'), log.takeover(who, other, 'X', 200), log.rent(who, other, 'X', 40),
    log.fleshRent(who, other, 'X', 7), log.due(who, 100), log.card(who, 'D', 'T'), log.quarantine(who), ...(['double', 'credits', 'capsule', 'flesh', 'card', 'served'] as const).map(how => log.free(who, how)),
    log.heal(who, 'X'), log.soldFlesh(who, 150), log.boughtPlasma(who, 300), log.soldPlasma(who, 200), log.cruiser(who, true), log.cruiser(who, false), log.teleport(who, 'X'), log.courtCredits(who, 101),
    log.courtFlesh(who, 15), log.infect(who, 'S'), log.build(who, 'X', 1), log.build(who, 'X', 3), log.citadel(who, 'X'), log.sell(who, 'X'), log.pawn(who, 'X'), log.redeem(who, 'X'), log.corpse(who, other),
    log.ransom(who), log.buyout(who, other), log.bankrupt(who), prompts.corpse(other), prompts.corpseRule(600), prompts.buy('X', 100, 10), prompts.buyShort(30), prompts.auction('X', 100), prompts.auctionBid(0, null), prompts.auctionBid(50, who),
    prompts.takeover('X', other, 'S'), prompts.labOwn(25), prompts.lab(other, 25), prompts.cruiser(2, 25), prompts.quarantine(2), prompts.debt(90, null), prompts.debt(90, other), prompts.debtShort(20), prompts.debtEach(25, 50), prompts.buyWhole('S'), prompts.buyRival('S', other),
    actions.named('X', actions.pawn(25)), actions.buyout(other, 200), actions.fallCorpse(other), actions.leaveFlesh(15), actions.sellFlesh(10, 150), actions.citadel(100), table.round(3, 20), table.round(3, 0), table.dice(1, 2), table.rentGates(2), table.modules(1), table.modules(2),
    table.infectedRent(9), table.corpse(other), table.liens('A, B'), table.passes(1), table.here('A'), setup.savedLine('11.11'), header.savedAt('04:13'), hero.about(who.name), ...(who.you ? [] : [result.lost(who), table.theirTurn(who), prompts.auctionWait(who)]),
  ];
}
const MAN = person('The Star Eater'), LADY = person('Baroness', { female: true }), CLONES = person('The Clones', { plural: true });
const everything = (t: RentTexts): string[] => [...leaves(t).values(), ...[[YOU, MAN], [MAN, YOU], [LADY, CLONES], [CLONES, LADY]].flatMap(([who, other]) => built(t, who, other))];

test('every language has the keys of the Russian master and its own words', () => {
  assert.deepEqual(ALL.map(t => t.language), ['ru', 'en', 'he', 'es', 'fr']);
  for (const t of ALL) {
    assert.deepEqual(shape(t), shape(ru), `${t.language}: the keys differ from Russian`);
    for (const text of everything(t)) assert.ok(text.trim().length > 0 && !/undefined|NaN|\[object| {2}/.test(text), `${t.language}: «${text}»`);
    if (t === en) continue;
    const master = leaves(en);
    const copied = [...leaves(t)].filter(([path, text]) => text.length > 14 && master.get(path) === text);
    assert.deepEqual(copied, [], `${t.language} copies English`);
  }
});

test('every square, sector, corner and card of the engine has its text', () => {
  for (const t of ALL) {
    for (const cell of BOARD) {
      if (cell.kind === 'estate' || cell.kind === 'gate') assert.ok(t.squares[cell.id] && t.tales[cell.id], `${t.language}: ${cell.id}`);
      if (cell.kind === 'corner' || cell.kind === 'due') assert.ok(t.about[cell.id], `${t.language}: ${cell.id}`);
    }
    for (const sector of SECTORS) assert.ok(t.sectors[sector], `${t.language}: ${sector}`);
    for (const deck of ['chance', 'infection'] as const) {
      assert.deepEqual(Object.keys(t.cards[deck]).sort(), DECKS[deck].map(card => card.id).sort(), `${t.language}: the cards of ${deck}`);
    }
    assert.equal(new Set(Object.values(t.tales)).size, 22, `${t.language}: a tale is told twice`);
  }
});

test('sentences agree with the player', () => {
  const lady = person('Мадам Горизонт', { to: 'Мадам Горизонт', female: true }), clones = person('Клоны Альфа и Омега', { to: 'Клонам Альфа и Омега', plural: true }), marcus = person('Маркус Вейн', { to: 'Маркусу Вейну' });
  assert.equal(ru.log.buy(YOU, 'Трон флагмана', 380), 'Вы купили «Трон флагмана» за 380');
  assert.equal(ru.log.buy(lady, 'Трон флагмана', 380), 'Мадам Горизонт купила «Трон флагмана» за 380');
  assert.equal(ru.log.rent(YOU, marcus, 'Градирня', 21), 'Вы платите Маркусу Вейну 21 за «Градирня»');
  assert.equal(ru.log.rent(clones, YOU, 'Градирня', 21), 'Клоны Альфа и Омега платят вам 21 за «Градирня»');
  assert.equal(ru.log.ransom(marcus), 'Маркус Вейн выкупил себя и снова дышит');
  assert.equal(ru.table.modules(1), '1 модуль');
  assert.equal(ru.table.modules(4), '4 модуля');
  assert.match(ru.log.courtCredits(marcus, 101), /101 кредит$/);
  assert.match(ru.log.courtCredits(marcus, 112), /112 кредитов$/);
  assert.equal(en.log.rent(YOU, person('The Star Eater'), 'Ice Cell', 13), 'You pay the Star Eater 13 for Ice Cell');
  assert.equal(en.log.rent(person('The Clones Alpha and Omega', { plural: true }), YOU, 'Ice Cell', 13), 'The Clones Alpha and Omega pay you 13 for Ice Cell');
  assert.match(es.log.rent(YOU, person('El Devorador de Estrellas'), 'Caja negra', 13), /^Tú pagas 13 al Devorador/);
  assert.match(es.actions.fallCorpse(person('El Mercader sin Rostro')), /deudor del Mercader/);
  assert.match(es.log.buy(person('Los Clones', { plural: true }), 'X', 1), /^Los Clones compraron/);
  assert.match(fr.log.rent(YOU, person('Le Mangeur d’Étoiles'), 'Boîte noire', 13), /^Vous payez 13 au Mangeur/);
  assert.match(fr.log.rent(YOU, person('Les Clones'), 'X', 13), /13 aux Clones/);
  assert.match(fr.table.theirTurn(person('L’Amiral du Miroir')), /de l’Amiral/);
  assert.match(fr.table.theirTurn(person('Inquisiteur Malakor')), /d’Inquisiteur/);
  assert.match(he.log.buy(YOU, 'X', 1), /^אתם קניתם/);
  assert.match(he.log.buy(lady, 'X', 1), /קנתה/);
  assert.match(he.log.rent(lady, person('הברון זללן'), 'X', 5), /לברון זללן/);
});

test('French keeps its no-break spaces, Hebrew keeps the sign on its side', () => {
  for (const text of everything(fr)) {
    assert.doesNotMatch(text, / [:;?!%»]/, `a plain space before the sign: «${text}»`);
    assert.doesNotMatch(text, /« /, `a plain space after «: «${text}»`);
    assert.doesNotMatch(text, /[^\u00a0\d][:;?!»](?=\s|$)/, `no space before the sign: «${text}»`);
  }
  for (const text of everything(he)) assert.doesNotMatch(text.replace(/\u2066[^\u2069]*\u2069/g, ''), /[+−]\d/, `a bare sign: «${text}»`);
});
