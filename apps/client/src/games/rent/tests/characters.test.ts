// [EN] FILE: games/rent/tests/characters.test.ts — the company of «Blood Rent»: each of the thirty space guests has his
//      own manner of trading, nobody sits at one table twice, and in games of bots with those manners everybody plays
//      to the end by the rules.
// [RU] ФАЙЛ: компания «Кровной ренты»: у каждого из тридцати космических гостей своя манера торговаться, никто не
//      садится за один стол дважды, а боты с этими манерами доигрывают партии по правилам.
import assert from 'node:assert/strict';
import test from 'node:test';
import { MANNERS, isPlural, isRentHero, mannerOf, pickHeroes } from '../characters.ts';
import { DEFAULT_OPTIONS, act, actor, chooseRentAction, createRandom, newRentGame } from '../engine/index.ts';
// [EN] A relative path on purpose: Node runs the tests directly and knows no @shared alias.
// [RU] Относительный путь нарочно: Node запускает тесты напрямую и не знает псевдонима @shared.
// noinspection ES6PreferShortImport
import { SPACE_FOLK } from '../../../shared/characters/roster.ts';

test('every space guest trades in a manner of his own', () => {
  assert.equal(SPACE_FOLK.length, 30);
  assert.deepEqual(SPACE_FOLK.filter(id => !(id in MANNERS)), [], 'a hero without a manner');
  assert.deepEqual(Object.keys(MANNERS).filter(id => !isRentHero(id)), [], 'a manner without a hero');
  for (const { greed, building, caution } of Object.values(MANNERS)) for (const share of [greed, building, caution]) assert.ok(share >= 0 && share <= 1);
  assert.equal(new Set(Object.values(MANNERS).map(manner => JSON.stringify(manner))).size, 30, 'two heroes trade alike');
  assert.deepEqual(SPACE_FOLK.filter(isPlural), ['klony']);
  assert.equal(isRentHero('nobody'), false);
});

test('a company is made of different heroes', () => {
  for (let seed = 1; seed <= 200; seed += 1) {
    const company = pickHeroes(6, createRandom(seed));
    assert.equal(new Set(company).size, 6);
    assert.ok(!pickHeroes(5, createRandom(seed), [company[0]]).includes(company[0]));
  }
});

test('the thirty manners play whole games by the rules', () => {
  for (let table = 0; table < 5; table += 1) {
    const company = SPACE_FOLK.slice(table * 6, table * 6 + 6);
    const random = createRandom(table + 1);
    let game = newRentGame(6, random, { ...DEFAULT_OPTIONS, roundLimit: 40 });
    let steps = 0;
    while (game.phase.kind !== 'over' && steps < 20000) { game = act(game, chooseRentAction(game, mannerOf(company[actor(game)])), random); steps += 1; }
    assert.equal(game.phase.kind, 'over', `table ${table}: the game never ends`);
  }
});
