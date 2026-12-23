// [EN] FILE: games/rent/tests/rules.test.ts — RULES.md, the rule book for the player in five languages, is put together
//      from the very words and numbers of the game: the sections of the «Rules» window, the table of prices and rents
//      of the engine, every card of both decks. The test compares the file with the game, so the book can never fall
//      behind. After a change of the rules write the book again:
//      RENT_RULES=write node --test apps/client/src/games/rent/tests/rules.test.ts
// [RU] ФАЙЛ: RULES.md, книга правил для игрока на пяти языках, собирается из тех же слов и чисел, что и сама игра:
//      разделы окна «Правила», таблица цен и рент из движка, каждая карта обеих колод. Тест сверяет файл с игрой,
//      поэтому книга не может отстать. После правки правил записать её заново — той же командой, что выше.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { BOARD, DECKS, GATE_RENT, MODULE_PRICE, SECTORS, SECTOR_SQUARES, priceOf, rentTable } from '../engine/index.ts';
import { squareTitle } from '../describe.ts';
import en from '../i18n/en.ts';
import es from '../i18n/es.ts';
import fr from '../i18n/fr.ts';
import he from '../i18n/he.ts';
import ru from '../i18n/ru.ts';
import type { RentTexts } from '../i18n/types.ts';

const FILE = new URL('../RULES.md', import.meta.url);
const TITLE = 'Правила «Кровной ренты» · Blood Rent rules · חוקי ״שכר דירה בדם״ · Reglas de Renta de sangre · Règles du Loyer du sang';
const CHAPTERS: readonly { readonly anchor: string; readonly name: string; readonly up: string; readonly t: RentTexts }[] = [
  { anchor: 'russian', name: 'Русский', up: 'К выбору языка', t: ru },
  { anchor: 'english', name: 'English', up: 'Languages', t: en },
  { anchor: 'hebrew', name: 'עברית', up: 'לבחירת שפה', t: he },
  { anchor: 'spanish', name: 'Español', up: 'Idiomas', t: es },
  { anchor: 'french', name: 'Français', up: 'Langues', t: fr },
];

const row = (cells: readonly (string | number)[]): string => `| ${cells.join(' | ')} |`;

/** [EN] What every estate costs and brings. [RU] Сколько стоит и сколько приносит каждая клетка. */
function prices(t: RentTexts): string[] {
  const { table } = t;
  const head = [table.rentTable, table.price, table.rentBare, ...[1, 2, 3, 4].map(table.modules), table.citadel, table.modulePrice];
  const lines = [row(head), row(head.map(() => '---'))];
  for (const sector of SECTORS) for (const square of SECTOR_SQUARES[sector]) {
    const rents = rentTable(priceOf(square));
    lines.push(row([`${t.sectors[sector]}: ${squareTitle(t, square)}`, priceOf(square), ...rents, MODULE_PRICE[sector]]));
  }
  const gates = BOARD.flatMap((cell, square) => (cell.kind === 'gate' ? [square] : []));
  return [...lines, '', `- ${gates.map(square => `${squareTitle(t, square)} (${priceOf(square)})`).join(', ')}. ${GATE_RENT.slice(1).map((rent, index) => `${table.rentGates(index + 1)} → ${rent}`).join('; ')}.`];
}
const cards = (t: RentTexts): string[] => (['chance', 'infection'] as const).flatMap(deck => [
  `### ${t.decks[deck]}`, '', ...DECKS[deck].map(card => { const { title, text } = (t.cards[deck] as Record<string, { title: string; text: string }>)[card.id]; return `- **${title}.** ${text}`; }), '',
]);

function book(): string {
  const chapters = CHAPTERS.map(({ anchor, name, up, t }) => {
    const body = [
      `## ${name}`, '', `**${t.gameTitle}.** ${t.tagline}`, '',
      ...t.rules.sections.flatMap(section => [`### ${section.title}`, '', ...section.lines.map(line => `- ${line}`), '']),
      ...prices(t), '', ...cards(t), `[↑ ${up}](#top)`,
    ];
    return [`<a id="${anchor}"></a>`, '', ...(t.language === 'he' ? ['<div dir="rtl">', '', ...body, '', '</div>'] : body)].join('\n');
  });
  return [
    '<a id="top"></a>', '', `# ${TITLE}`, '', CHAPTERS.map(({ anchor, name }) => `[${name}](#${anchor})`).join(' · '), '',
    'Правила так, как их играет Cosmo Game Hub. Один файл, пять языков; слова и числа берутся из самой игры (`tests/rules.test.ts`).',
    'The rules as Cosmo Game Hub plays them. One file, five languages; the words and the numbers come from the game itself (`tests/rules.test.ts`).',
    '', '---', '', chapters.join('\n\n---\n\n'), '',
  ].join('\n').replace(/\n{3,}/g, '\n\n');
}

test('the rule book says exactly what the game says', () => {
  const text = book();
  if (process.env.RENT_RULES === 'write') fs.writeFileSync(FILE, text);
  assert.ok(fs.existsSync(FILE), 'RULES.md is not written yet: RENT_RULES=write');
  assert.equal(fs.readFileSync(FILE, 'utf8'), text, 'RULES.md is older than the game: write it again with RENT_RULES=write');
  assert.doesNotMatch(text, /undefined|NaN|\[object/);
});
