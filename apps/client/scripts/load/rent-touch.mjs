// [EN] FILE: apps/client/scripts/load/rent-touch.mjs — a whole game of «Blood Rent» played on a screen with real touch taps
//      (touch emulation and CDP touch events) or, with INPUT=mouse, with a mouse: the menu, then every decision the
//      table asks for — dice, purchases, auctions, raids, the market, the court, debts — until the game ends. The robot
//      also opens deeds, builds, pawns, turns the page over in the middle (the game must go on from the same place)
//      and presses twice in a hurry. After every press the saved game is compared with the one before it: a button
//      must do exactly what is written on it («the path of a press»). On the way each visible control is hit-tested
//      where a finger would press it: a covered or too small control, a tap that lands on something else and a page
//      wider than the screen are reported.
//      Run: node apps/client/scripts/load/rent-touch.mjs <width> <height> <shot-prefix>
//      OPPONENTS=1..5, LENGTH=short|long|collapse, LANG_CODE=ru|en|he|es|fr, SEED=number, CALM=1 (the opponents do not hurry),
//      RESIGN=early gives up after eight decisions.
// [RU] ФАЙЛ: целая партия в «Кровную ренту» на экране настоящими касаниями (эмуляция касаний и события касания CDP)
//      или, с INPUT=mouse, мышью: меню, затем каждое решение, которого просит стол, — кубики, покупки, торги, рейды,
//      рынок, суд, долги, — пока партия не кончится. Робот ещё открывает карточки клеток, строит, закладывает,
//      перезагружает страницу посреди партии (она должна продолжиться с того же места) и нажимает дважды второпях.
//      После каждого нажатия сохранённая партия сравнивается с прежней: кнопка должна делать ровно то, что на ней
//      написано («путь нажатия»). По дороге каждая видимая кнопка проверяется там, куда нажмёт палец: закрытая или
//      слишком мелкая кнопка, касание мимо цели и страница шире экрана попадают в отчёт.
import fs from 'node:fs';
import { BASE, launch, open, sleep } from './cdp.mjs';

const W = Number(process.argv[2] ?? 390), H = Number(process.argv[3] ?? 844);
const PREFIX = process.argv[4] ?? null;
const MOUSE = process.env.INPUT === 'mouse';
const OPPONENTS = Number(process.env.OPPONENTS ?? 3);
const LENGTH = process.env.LENGTH ?? 'short';
const LANG_CODE = process.env.LANG_CODE ?? 'ru';
const RESIGN_AFTER = process.env.RESIGN === 'early' ? 8 : Infinity;
const SAVE = 'cosmo-game-hub:rent:save';
const ROOM = '#rent-room';

let dice = Number(process.env.SEED ?? 7) >>> 0;
/** [EN] The same choices every time for the same SEED. [RU] Одни и те же решения при одном и том же SEED. */
const random = () => { dice = (Math.imul(dice, 1664525) + 1013904223) >>> 0; return dice / 4294967296; };

const page = await launch();
const errors = [], misses = [];
const problems = new Map(), pressed = new Map();
page.on('Runtime.exceptionThrown', ({ exceptionDetails }) => { errors.push(exceptionDetails?.exception?.description ?? 'exception'); });
page.on('Runtime.consoleAPICalled', ({ type, args }) => { if (type === 'error') errors.push(args.map(arg => arg.value ?? arg.description).join(' ')); });
const report = (key, text) => { if (!problems.has(key)) problems.set(key, text); };

async function tapAt(x, y) {
    if (MOUSE) {
        await page.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
        await sleep(30);
        await page.send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
        await page.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
        return;
    }
    await page.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y, radiusX: 6, radiusY: 6 }] });
    await sleep(40);
    await page.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}
/** [EN] Brings the control into view only when it is not there, waits until it stands still, checks what is under the finger, taps. [RU] Прокручивает к кнопке, только если её не видно, ждёт, пока она остановится, проверяет, что под пальцем, и касается. */
async function tap(finder, twice = false) {
    const found = await page.evaluate(`(() => { const el = (${finder})(); if (!el) return false; const r = el.getBoundingClientRect(); if (r.top < 4 || r.bottom > innerHeight - 4) el.scrollIntoView({ block: 'center', inline: 'nearest' }); return true; })()`);
    if (!found) return false;
    const measure = `(() => { const el = (${finder})(); if (!el) return null; const r = el.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, label: (el.getAttribute('aria-label') || el.textContent.trim()).slice(0, 40) }; })()`;
    let box = await page.evaluate(measure);
    for (let i = 0; i < 8 && box; i += 1) {
        await sleep(60);
        const again = await page.evaluate(measure);
        if (!again) return false;
        const steady = Math.abs(again.x - box.x) < 0.5 && Math.abs(again.y - box.y) < 0.5;
        box = again;
        if (steady) break;
    }
    if (!box) return false;
    const under = await page.evaluate(`(() => { const el = document.elementFromPoint(${box.x}, ${box.y}); const b = el?.closest('button, input, select, label'); return b ? (b.getAttribute('aria-label') || b.textContent.trim()).slice(0, 40) : (el ? el.tagName.toLowerCase() : 'nothing'); })()`);
    if (under !== box.label) misses.push(`aimed at «${box.label}», the finger lands on «${under}»`);
    await tapAt(box.x, box.y);
    if (twice) await tapAt(box.x, box.y);
    return true;
}

const AUDIT = `(() => {
    const found = [];
    const shown = el => { const r = el.getBoundingClientRect(); const st = getComputedStyle(el); return r.width > 0 && r.height > 0 && st.visibility !== 'hidden' && st.display !== 'none'; };
    const name = el => (el.getAttribute('aria-label') || el.textContent.trim()).slice(0, 30);
    const windows = document.querySelectorAll('[role="dialog"][aria-modal="true"]');
    const scope = windows[windows.length - 1] ?? document.querySelector('${ROOM}');
    for (const el of scope.querySelectorAll('button:not(:disabled), select, input')) {
        if (!shown(el)) continue;
        const r = el.getBoundingClientRect();
        const x = r.x + r.width / 2, y = r.y + r.height / 2;
        const minimum = ${MOUSE} ? 24 : 36;
        if (Math.min(r.width, r.height) < minimum - 0.5) found.push('control ' + (el.dataset.square ? 'a square' : name(el)) + ' is small: ' + Math.round(r.width) + '×' + Math.round(r.height));
        if (x < 1 || y < 1 || x > innerWidth - 1 || y > innerHeight - 1) continue;
        // [EN] A line scrolled out of its list is not covered, it waits for a scroll. [RU] Строка, ушедшая за край своего списка, не закрыта: до неё листают.
        const list = el.closest('[class*="_lines_"]')?.getBoundingClientRect();
        if (list && (y < list.top || y > list.bottom)) continue;
        const hit = document.elementFromPoint(x, y);
        if (!hit || !(el === hit || el.contains(hit) || hit.closest('label')?.contains(el))) found.push('control ' + name(el) + ' is covered by ' + (hit ? hit.tagName.toLowerCase() + '.' + String(hit.className).slice(0, 40) : 'nothing'));
    }
    // [EN] A word cut by the edge of its box. [RU] Слово, обрезанное краем своей рамки.
    for (const el of scope.querySelectorAll('button, p, h1, h2, h3, b, small, li, td, th')) {
        if (!shown(el) || getComputedStyle(el).overflowX === 'auto' || el.children.length > 3) continue;
        if (el.scrollWidth > el.clientWidth + 2 && el.clientWidth > 0 && getComputedStyle(el).display !== 'inline') found.push('text runs out of its box: ' + name(el));
    }
    // [EN] The ring is seen whole: nobody decides by half a board. [RU] Кольцо видно целиком: по половине поля не решают.
    const board = document.querySelector('${ROOM} [class*="_boardFrame_"]')?.getBoundingClientRect();
    if (board && (board.height > innerHeight + 1 || board.width > innerWidth + 1)) found.push('the board is larger than the screen: ' + Math.round(board.width) + '×' + Math.round(board.height));
    const screenWidth = Math.round(window.visualViewport?.width ?? innerWidth);
    if (document.documentElement.scrollWidth > screenWidth + 1 || innerWidth > screenWidth + 1) found.push('the page is wider than the screen: ' + document.documentElement.scrollWidth + ' > ' + screenWidth);
    return found;
})()`;
async function audit(where) {
    for (const problem of await page.evaluate(AUDIT)) report(problem.replace(/\d+×\d+/, '…'), `${problem}  [${where}]`);
}
const shot = async name => { if (!PREFIX) return; const s = await page.send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(`${PREFIX}-${name}.png`, Buffer.from(s.data, 'base64')); };
const save = () => page.evaluate(`JSON.parse(localStorage.getItem('${SAVE}') || 'null')?.data ?? null`);
const inTray = index => `() => document.querySelectorAll('${ROOM} [class*="_tray_"] [data-choice]:not(:disabled)')[${index}]`;
const state = () => page.evaluate(`(() => {
    const room = document.querySelector('${ROOM}');
    const tray = room.querySelector('[class*="_tray_"]');
    return {
        over: !!room.querySelector('[class*="_result_"]'),
        choices: tray ? [...tray.querySelectorAll('[data-choice]')].map(b => ({ id: b.dataset.choice, text: b.textContent, enabled: !b.disabled })) : [],
        picking: !!room.querySelector('[class*="_boardPicking_"]'),
    };
})()`);

/** [EN] What must have changed in the game after a press; an empty string — all is right. [RU] Что должно было измениться в партии после нажатия; пустая строка — всё верно. */
function broken(action, before, after) {
    const a = before.game, b = after.game;
    const me = a.players[0], now = b.players[0];
    // [EN] The log is trimmed at times, so the new lines are the ones after the last common one. [RU] Ход партии иногда подрезается, поэтому новые строки — те, что после последней общей.
    const last = JSON.stringify(a.log.slice(-6));
    let from = a.log.length === 0 ? 0 : b.log.length;
    while (from > 0 && JSON.stringify(b.log.slice(Math.max(0, from - Math.min(6, a.log.length)), from)) !== last) from -= 1;
    const fresh = b.log.slice(from);
    const has = (kind, test = entry => Boolean(entry)) => fresh.some(entry => entry.kind === kind && test(entry));
    if (after.decisions !== before.decisions + 1) return `decisions ${before.decisions} → ${after.decisions}, expected one more`;
    switch (action.type) {
        case 'roll': return has('roll', entry => entry.player === 0) ? '' : 'no roll of the dice';
        case 'buy': return b.owner[a.phase.square] === 0 && now.cash < me.cash ? '' : 'the square was not bought';
        case 'decline': return b.owner[a.phase.square] === null || b.phase.kind !== 'buy' ? '' : 'the purchase was not declined';
        case 'bid': return (b.phase.kind === 'auction' ? b.phase.bid === action.amount && b.phase.leader === 0 : has('auction', entry => entry.player === 0 && entry.price === action.amount)) ? '' : `the bid ${action.amount} was not made`;
        case 'pass': return b.phase.kind !== 'auction' || !b.phase.bidders.includes(0) ? '' : 'still bidding after a pass';
        case 'takeover': return b.owner[a.phase.square] === 0 ? '' : 'the raid did not take the square';
        case 'heal': return now.bio > me.bio || me.bio === 100 ? '' : 'no flesh came back';
        case 'flesh': return now.bio < me.bio && now.cash > me.cash ? '' : 'no flesh was sold';
        case 'buyPlasma': return now.plasma === me.plasma + 1 && now.cash < me.cash ? '' : 'no capsule was bought';
        case 'sellPlasma': return now.plasma === me.plasma - 1 && now.cash > me.cash ? '' : 'no capsule was sold';
        case 'risk': return has('cruiser') ? '' : 'nobody boarded the cruiser';
        case 'teleport': return has('teleport', entry => entry.to === action.square) ? '' : 'no jump';
        case 'court': return has('court', entry => (action.choice === 'flesh' ? entry.flesh > 0 : entry.flesh === 0)) || b.phase.kind === 'debt' ? '' : 'the court took nothing';
        case 'leave': return has('free') || now.quarantine === null ? '' : 'still in quarantine';
        case 'build': return b.level[action.square] === a.level[action.square] + 1 ? '' : 'nothing was built';
        case 'sell': return b.level[action.square] === a.level[action.square] - 1 ? '' : 'nothing was sold';
        case 'pawn': return b.pawned[action.square] && !a.pawned[action.square] ? '' : 'nothing was pawned';
        case 'redeem': return !b.pawned[action.square] && a.pawned[action.square] ? '' : 'nothing was redeemed';
        case 'infect': return b.infected[action.square] ? '' : 'nothing was infected';
        case 'ransom': return me.corpse !== null && now.corpse === null ? '' : 'still a corpse';
        case 'buyout': return !now.liens.includes(action.owner) ? '' : 'the alimony is still there';
        case 'pay': return a.phase.kind === 'debt' && b.phase.kind !== 'debt' ? '' : 'the debt is still there';
        case 'bankrupt': return now.bankrupt || now.corpse !== null ? '' : 'nothing happened to the bankrupt';
        case 'end': case 'skip': return b.phase.kind !== a.phase.kind || b.turn !== a.turn ? '' : 'the turn did not move on';
        default: return '';
    }
}

/** [EN] Presses the control and checks what it did. [RU] Нажимает кнопку и проверяет, что она сделала. */
async function decide(finder, id, twice = false) {
    const action = JSON.parse(id);
    const before = await save();
    if (!(await tap(finder, twice))) return;
    pressed.set(action.type, (pressed.get(action.type) ?? 0) + 1);
    await sleep(60);
    const after = await save();
    // [EN] A finished game has no save: there is nothing to compare. [RU] У законченной партии нет сохранения: сравнивать нечего.
    if (!before || !after) return;
    const wrong = broken(action, before, after);
    if (wrong) report(`press ${action.type}`, `pressing ${id}: ${wrong}`);
}

let decisions = 0, reloaded = false, opened = 0, hurried = 0, flights = 0;
const begun = Date.now();
try {
    await page.send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: MOUSE ? 1 : 2, mobile: !MOUSE });
    if (!MOUSE) await page.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
    await page.send('Page.addScriptToEvaluateOnNewDocument', { source: `try { if (!sessionStorage.getItem('seeded')) { localStorage.clear(); localStorage.setItem('cosmo-game-hub:language', '${LANG_CODE}'); sessionStorage.setItem('seeded', '1'); } } catch {}` });
    await open(page, `${BASE}/games/rent/`, 1800);
    await audit('menu');
    await shot('menu');
    const menuButton = (group, index) => `() => document.querySelectorAll('${ROOM} [role=dialog] [role=group]')[${group}]?.querySelectorAll('button[aria-pressed]')[${index}]`;
    await tap(menuButton(1, OPPONENTS - 1));
    await tap(menuButton(2, ['short', 'long', 'collapse'].indexOf(LENGTH)));
    await audit('menu, changed');
    await tap(`() => document.querySelector('${ROOM} [role=dialog] [class*="_menuActions_"] button')`);
    await sleep(900);
    await audit('the table');
    await shot('start');
    if (!process.env.CALM) await tap(`() => document.querySelector('${ROOM} [class*="_trayHead_"] button')`);

    let waited = 0;
    for (;;) {
        const now = await state();
        if (now.over) break;
        const open_ = now.choices.flatMap((choice, index) => (choice.enabled ? [{ ...choice, index: now.choices.slice(0, index).filter(other => other.enabled).length }] : []));
        if (open_.length === 0) {
            await sleep(120);
            waited += 120;
            if (waited > 40000) { await shot('stall'); report('stopped', 'STALL: nobody moves'); break; }
            continue;
        }
        waited = 0;
        decisions += 1;
        if (decisions === RESIGN_AFTER) {
            await tap(`() => document.querySelector('${ROOM} [class*="_course_"] [class*="_choices_"] button')`);
            await sleep(150);
            await audit('giving up asked');
            await tap(`() => document.querySelector('${ROOM} [class*="_course_"] [class*="_choices_"] button')`);
            await sleep(500);
            continue;
        }
        if (decisions === 14 && !reloaded) {
            // [EN] The page is turned over in the middle of the game. [RU] Страница перезагружается посреди партии.
            reloaded = true;
            const before = await save();
            await open(page, `${BASE}/games/rent/`, 1500);
            await audit('menu with a saved game');
            await shot('continue');
            await tap(`() => document.querySelector('${ROOM} [class*="_saved_"] button')`);
            await sleep(500);
            const after = await save();
            if (JSON.stringify(before?.game) !== JSON.stringify(after?.game)) report('reload', 'the game is different after the page was turned over');
            if (!process.env.CALM) await tap(`() => document.querySelector('${ROOM} [class*="_trayHead_"] button')`);
            continue;
        }
        if (decisions % 9 === 5) {
            // [EN] A deed is opened, read and put away. [RU] Карточка клетки открывается, читается и убирается.
            const square = Math.floor(random() * 32);
            await tap(`() => document.querySelector('${ROOM} [data-square="${square}"]')`);
            await sleep(200);
            await audit('a deed');
            if (opened < 2) await shot(`deed-${opened}`);
            opened += 1;
            if (!(await page.evaluate(`!!document.querySelector('[role=dialog][aria-modal=true]')`))) report('deed', `square ${square} opens nothing`);
            await tap(`() => [...document.querySelectorAll('${ROOM} [role=dialog] button')].pop()`);
            await sleep(100);
        }
        // [EN] Estates are managed from the list: build what can be built, sometimes pawn and redeem. [RU] Владениями распоряжаются из списка: строить всё, что можно, иногда закладывать и выкупать.
        const manage = await page.evaluate(`[...document.querySelectorAll('${ROOM} [class*="_holdings_"] [data-choice]:not(:disabled)')].map(b => b.dataset.choice)`);
        const kind = JSON.parse(open_[0].id.startsWith('{') ? open_[0].id : '{}').type;
        const wanted = manage.map((id, index) => ({ id, index, type: JSON.parse(id).type })).filter(({ type }) => type === 'build' || type === 'infect' || (type === 'redeem' && random() < 0.4) || (type === 'pawn' && random() < 0.02) || (type === 'sell' && random() < 0.03));
        if (wanted.length > 0 && random() < 0.75) {
            const choice = wanted[Math.floor(random() * wanted.length)];
            await decide(`() => document.querySelectorAll('${ROOM} [class*="_holdings_"] [data-choice]:not(:disabled)')[${choice.index}]`, choice.id);
            await sleep(80);
            continue;
        }
        const flight = open_.find(choice => !choice.id.startsWith('{'));
        if (flight && random() < 0.6) {
            // [EN] From the spaceport: «jump», a square, «fly here». [RU] Из космопорта: «прыгнуть», клетка, «лететь сюда».
            flights += 1;
            await tap(inTray(flight.index));
            await sleep(150);
            if (!(await state()).picking) report('flight', 'the board does not ask for a square');
            await shot('flight');
            const target = [31, 9, 14, 5][flights % 4];
            await tap(`() => document.querySelector('${ROOM} [data-square="${target}"]')`);
            await sleep(200);
            await decide(`() => document.querySelector('${ROOM} [role=dialog] [data-choice*="teleport"]')`, JSON.stringify({ type: 'teleport', square: target }));
            await sleep(100);
            continue;
        }
        const real = open_.filter(choice => choice.id.startsWith('{'));
        let choice = real[0];
        if (kind === 'bid' || real.some(other => other.id.includes('"pass"'))) choice = random() < 0.45 ? real[0] : real[real.length - 1];
        else if (kind === 'pay') choice = real[0];
        else if (random() < 0.3) choice = real[Math.floor(random() * real.length)];
        const phase = JSON.parse(choice.id).type;
        if (!pressed.has(phase)) { await audit(`before ${phase}`); await shot(`do-${phase}`); }
        // [EN] A hurried newcomer presses «roll» twice: the second press must change nothing. [RU] Торопливый новичок жмёт «бросить» дважды: второе нажатие не должно ничего изменить.
        const twice = phase === 'roll' && decisions % 4 === 0;
        if (twice) hurried += 1;
        await decide(inTray(choice.index), choice.id, twice);
        if (decisions === 6) { await sleep(350); await shot('walk'); }
        if (decisions === 40 || decisions === 90) { await audit(`decision ${decisions}`); await shot(`mid-${decisions}`); }
        if (decisions > 900) { report('stopped', 'STALL: the game does not end'); break; }
    }
    // [EN] The scene comes out of the dark for a second and a half: the picture is taken when the player can already read it. [RU] Сцена полторы секунды выходит из темноты: снимок — когда игрок уже может прочесть.
    await sleep(2000);
    await shot('finale');
    await page.evaluate(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))`);
    await tapAt(W / 2, H / 2);
    await sleep(1200);
    await audit('the end');
    await shot('end');
    const minutes = ((Date.now() - begun) / 60000).toFixed(1);
    const result = await page.evaluate(`[...document.querySelectorAll('${ROOM} [class*="_resultText_"] p, ${ROOM} [class*="_ranking_"] li')].map(p => p.textContent.trim()).join(' / ')`);
    if (await page.evaluate(`!!localStorage.getItem('${SAVE}')`)) report('save', 'a finished game left its save behind');
    if (!(await page.evaluate(`(JSON.parse(localStorage.getItem('cosmo-game-hub:rent:results') || '[]')).length === 1`))) report('history', 'the result is not in the history');
    console.log(`decisions: ${decisions}; minutes: ${minutes}; deeds: ${opened}; hurried presses: ${hurried}; flights: ${flights}; reloaded: ${reloaded}`);
    console.log(`pressed: ${[...pressed].map(([type, count]) => `${type} ${count}`).join(', ')}`);
    console.log(result);
} catch (error) {
    report('stopped', String(error.message ?? error));
} finally {
    await page.close();
}
if (problems.size === 0) console.log('no covered, tiny or lying controls');
else for (const problem of problems.values()) console.log(`PROBLEM: ${problem}`);
console.log(misses.length ? `MISSES (${misses.length}):\n  ${[...new Set(misses)].slice(0, 8).join('\n  ')}` : 'every tap landed on its target');
console.log(errors.length ? `ERRORS: ${errors.slice(0, 4).join(' | ')}` : 'console errors: 0');
process.exitCode = problems.size || misses.length || errors.length ? 1 : 0;
