// [EN] FILE: games/rent/hooks/useRent.ts — one game of «Blood Rent» from the menu to the last credit: the settings, the
//      company at the table, your decisions, the decisions of the opponents (engine/ai/bot.ts, after a human pause),
//      the playback of every decision (playback.ts), the save after every decision and the result in the history.
//      The engine is pure; this hook keeps its state in React and in the browser's storage. The dice of every
//      decision come from the seed of the game and the number of the decision, so a reloaded page cannot reroll them.
// [RU] ФАЙЛ: одна партия «Кровной ренты» от меню до последнего кредита: настройки, компания за столом, ваши решения,
//      решения соперников (engine/ai/bot.ts, после человеческой паузы), проигрывание каждого решения (playback.ts),
//      сохранение после каждого решения и итог в истории. Движок чистый; этот хук держит его состояние в React и в
//      хранилище браузера. Кубики каждого решения берутся из зерна партии и номера решения, поэтому перезагрузкой
//      страницы их не перебросить.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { addGameResult, clearGameSave, loadGame, saveGame } from '@shared/utils/storageEngine';
import { isRentHero, mannerOf, type RentHeroId } from '../characters';
import {
    BOARD_SIZE, DEFAULT_OPTIONS, act, actor, alive, chooseRentAction, createRandom, netWorth, newRentGame,
    type LogEntry, type RentAction, type RentState,
} from '../engine/index.ts';
import type { LengthId } from '../i18n/types';
import { framesOf, type Frame, type PlaybackStart } from './playback';

export const RENT_SAVE_ID = 'rent';
export const RENT_SAVE_VERSION = 1;
/** [EN] Your seat at the table. [RU] Ваше место за столом. */
export const YOU = 0;
export const MAX_OPPONENTS = 5;
/** [EN] The rounds of each length; 0 — until the station collapses. [RU] Кругов в каждой длине; 0 — пока станция не рухнет. */
export const ROUNDS: Readonly<Record<LengthId, number>> = Object.freeze({ short: 20, long: 40, collapse: 0 });

export interface RentSettings {
    readonly opponents: number;
    readonly auction: boolean;
    readonly takeover: boolean;
    readonly length: LengthId;
}
export const DEFAULT_SETTINGS: RentSettings = Object.freeze({ opponents: 3, auction: true, takeover: true, length: 'short' });

export interface RentSave {
    readonly settings: RentSettings;
    /** [EN] Who sits where; seat 0 is yours. [RU] Кто где сидит; место 0 — ваше. */
    readonly company: readonly RentHeroId[];
    readonly game: RentState;
    readonly seed: number;
    /** [EN] How many decisions were taken: the dice of the next one come from it. [RU] Сколько решений принято: из этого числа берутся кубики следующего. */
    readonly decisions: number;
}
export interface RentResultSummary {
    readonly result: 'won' | 'lost';
    readonly rounds: number;
    readonly worth: number;
    readonly players: number;
    readonly hero: RentHeroId;
}
export type Ending = 'won' | 'lost' | 'fallen' | 'resigned';

const freshSeed = (): number => (Math.floor(Math.random() * 0x7fffffff) ^ Date.now()) >>> 0;
/** [EN] Different dice for every decision of one game. [RU] Свои кубики у каждого решения одной партии. */
export const diceOf = (seed: number, decision: number) => createRandom((seed + Math.imul(decision + 1, 0x9e3779b1)) >>> 0);

/** [EN] The log is shown from its end, so only the tail is kept: a long game stays light to save. [RU] Ход партии читают с конца, поэтому хранится только хвост: долгая партия сохраняется легко. */
const LOG_KEPT = 120;
const trimmed = (game: RentState): RentState => (game.log.length > LOG_KEPT * 2 ? { ...game, log: game.log.slice(-LOG_KEPT) } : game);

const isNumbers = (value: unknown, length: number): boolean => Array.isArray(value) && value.length === length;
/** [EN] A save from an older build or another device is checked before it is trusted. [RU] Сохранение из старой сборки или с другого устройства проверяется, прежде чем ему верить. */
export function validSave(data: RentSave | null | undefined): data is RentSave {
    if (!data || !data.settings || !(data.settings.length in ROUNDS) || !Array.isArray(data.company)) return false;
    const { game, company } = data;
    if (company.length < 2 || company.length > MAX_OPPONENTS + 1 || !company.every(isRentHero)) return false;
    if (!game || !Array.isArray(game.players) || game.players.length !== company.length || !game.phase || !game.decks || !game.options) return false;
    if (!isNumbers(game.owner, BOARD_SIZE) || !isNumbers(game.level, BOARD_SIZE) || !isNumbers(game.pawned, BOARD_SIZE) || !isNumbers(game.infected, BOARD_SIZE)) return false;
    return Array.isArray(game.log) && Number.isInteger(data.seed) && Number.isInteger(data.decisions) && game.turn < company.length;
}
export function loadRentSave(): { readonly save: RentSave; readonly timestamp: number } | null {
    const stored = loadGame<RentSave>(RENT_SAVE_ID, RENT_SAVE_VERSION);
    return stored && validSave(stored.data) ? { save: stored.data, timestamp: stored.timestamp } : null;
}

/** [EN] The pause before an opponent decides, ms. [RU] Пауза перед решением соперника, мс. */
const THINK_MS = 650;
/** [EN] The opponents hurry: their turns are played this much shorter. [RU] Соперники спешат: их ходы показываются во столько раз короче. */
const FAST = 0.35;
const wantsStill = (): boolean => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

interface Table {
    readonly settings: RentSettings;
    readonly company: readonly RentHeroId[];
    readonly game: RentState;
    readonly seed: number;
    readonly decisions: number;
}
/** [EN] What the eye sees: the panels keep the old numbers until the playback of a decision is over. [RU] Что видит глаз: панели держат старые числа, пока решение не проиграно до конца. */
export interface Shown {
    readonly game: RentState;
    readonly positions: readonly number[];
    readonly dice: readonly [number, number] | null;
    readonly card: PlaybackStart['card'];
    /** [EN] The last line of the log worth telling. [RU] Последняя строка хода партии, о которой стоит сказать. */
    readonly entry: LogEntry | null;
    readonly rolling: boolean;
}
const stillOf = (game: RentState): Shown => ({ game, positions: game.players.map(player => player.position), dice: game.dice, card: null, entry: game.log[game.log.length - 1] ?? null, rolling: false });

export interface RentApi {
    readonly table: Table | null;
    readonly shown: Shown | null;
    /** [EN] A decision is being played out: nobody may press. [RU] Решение проигрывается: нажимать пока нечего. */
    readonly busy: boolean;
    /** [EN] The game waits for your decision. [RU] Игра ждёт вашего решения. */
    readonly yours: boolean;
    readonly ending: Ending | null;
    readonly fast: boolean;
    readonly savedAt: number | null;
    readonly begin: (settings: RentSettings, company: readonly RentHeroId[]) => void;
    readonly resume: (save: RentSave) => void;
    readonly decide: (action: RentAction) => void;
    readonly resign: () => void;
    readonly setFast: (fast: boolean) => void;
    readonly saveNow: () => void;
}

export function useRent(active: boolean): RentApi {
    const [table, setTable] = useState<Table | null>(null);
    const [shown, setShown] = useState<Shown | null>(null);
    const [frames, setFrames] = useState<readonly Frame[]>([]);
    const [resigned, setResigned] = useState(false);
    const [fast, setFast] = useState(false);
    const [savedAt, setSavedAt] = useState<number | null>(null);
    const reported = useRef(false);
    const busy = frames.length > 0;

    const open = useCallback((next: Table) => {
        setTable(next);
        setShown(stillOf(next.game));
        setFrames([]);
        setResigned(false);
        reported.current = false;
    }, []);
    const begin = useCallback((settings: RentSettings, company: readonly RentHeroId[]) => {
        const seed = freshSeed();
        const options = { ...DEFAULT_OPTIONS, auction: settings.auction, takeover: settings.takeover, roundLimit: ROUNDS[settings.length] };
        open({ settings, company, seed, decisions: 0, game: newRentGame(company.length, createRandom(seed), options) });
    }, [open]);
    const resume = useCallback((save: RentSave) => open(save), [open]);

    /** [EN] Takes a decision and queues its playback. A decision the engine refuses changes nothing. [RU] Принимает решение и ставит его проигрывание в очередь. Решение, которое движок отверг, ничего не меняет. */
    const take = useCallback((current: Table, view: Shown, action: RentAction, pace: number): boolean => {
        const before = trimmed(current.game);
        let after: RentState;
        try {
            after = act(before, action, diceOf(current.seed, current.decisions));
        } catch {
            return false;
        }
        const next = framesOf(after.log.slice(before.log.length), { positions: view.positions, dice: view.dice, card: view.card }, { pace, still: wantsStill(), you: YOU });
        setTable({ ...current, game: after, decisions: current.decisions + 1 });
        setFrames(next);
        if (next.length === 0) setShown({ ...stillOf(after), dice: after.dice ?? view.dice, card: view.card, entry: view.entry });
        return true;
    }, []);

    // [EN] The playback: one frame after another; the numbers change when the last one is over.
    // [RU] Проигрывание: кадр за кадром; числа меняются, когда последний закончился.
    useEffect(() => {
        if (!table || frames.length === 0) return undefined;
        const [frame, ...rest] = frames;
        setShown(view => (view ? { ...view, positions: frame.positions, dice: frame.dice, card: frame.card, entry: frame.entry ?? view.entry, rolling: frame.rolling } : view));
        const timer = window.setTimeout(() => {
            if (rest.length === 0) {
                setShown(view => ({ ...stillOf(table.game), dice: frame.dice, card: frame.card, entry: frame.entry ?? view?.entry ?? null }));
            }
            setFrames(rest);
        }, frame.ms);
        return () => window.clearTimeout(timer);
    }, [frames, table]);

    const game = table?.game ?? null;
    // [EN] The result is known with the last decision, before its playback is over: giving up in that second must not turn
    //      a victory into a defeat, and leaving the page must not lose the result. Only the screen waits for the playback.
    // [RU] Итог известен вместе с последним решением, ещё до конца его показа: сдача в эту секунду не должна превращать
    //      победу в поражение, а уход со страницы — терять итог. Показа ждёт только экран.
    const ending = useMemo<Ending | null>(() => {
        if (!game) return null;
        if (resigned) return 'resigned';
        if (game.players[YOU].bankrupt) return 'fallen';
        return game.phase.kind === 'over' ? (game.winner === YOU ? 'won' : 'lost') : null;
    }, [game, resigned]);
    const waiting = game && game.phase.kind !== 'over' ? actor(game) : null;
    const yours = !busy && ending === null && waiting === YOU;

    const decide = useCallback((action: RentAction) => {
        if (!table || !shown || !yours) return;
        take(table, shown, action, 1);
    }, [table, shown, yours, take]);

    // [EN] The opponents: a pause, then a decision of their manner; they wait while a window is open. A decision the engine refuses never stops the game.
    // [RU] Соперники: пауза, затем решение в их манере; пока открыто окно, они ждут. Решение, которое движок отверг, не останавливает игру.
    useEffect(() => {
        if (!active || busy || ending !== null || !table || !shown || waiting === null || waiting === YOU) return undefined;
        const pace = fast ? FAST : 1;
        const timer = window.setTimeout(() => {
            const action = chooseRentAction(table.game, mannerOf(table.company[waiting]));
            if (take(table, shown, action, pace)) return;
            for (const spare of [{ type: 'skip' }, { type: 'pass' }, { type: 'decline' }, { type: 'end' }, { type: 'roll' }] as const) {
                if (take(table, shown, spare, pace)) return;
            }
        }, THINK_MS * pace);
        return () => window.clearTimeout(timer);
    }, [active, busy, ending, table, shown, waiting, fast, take]);

    const resign = useCallback(() => { if (ending === null) setResigned(true); }, [ending]);

    const saveNow = useCallback(() => {
        if (!table) return;
        // [EN] A finished game has nothing to continue: its save is removed. [RU] У законченной партии нечего продолжать: её сохранение убирается.
        if (resigned || table.game.phase.kind === 'over' || table.game.players[YOU].bankrupt) { clearGameSave(RENT_SAVE_ID); return; }
        if (saveGame<RentSave>(RENT_SAVE_ID, RENT_SAVE_VERSION, table)) setSavedAt(Date.now());
    }, [table, resigned]);
    // [EN] Saved after every decision, and once more when the page is hidden or closed. [RU] Сохраняется после каждого решения и ещё раз, когда страницу прячут или закрывают.
    useEffect(() => {
        saveNow();
        window.addEventListener('pagehide', saveNow);
        document.addEventListener('visibilitychange', saveNow);
        return () => {
            window.removeEventListener('pagehide', saveNow);
            document.removeEventListener('visibilitychange', saveNow);
        };
    }, [saveNow]);

    // [EN] The result goes to the history once per game. [RU] Итог попадает в историю один раз за партию.
    useEffect(() => {
        if (!table || ending === null || reported.current) return;
        reported.current = true;
        addGameResult<RentResultSummary>(RENT_SAVE_ID, {
            result: ending === 'won' ? 'won' : 'lost', rounds: table.game.round, worth: netWorth(table.game, YOU), players: table.company.length, hero: table.company[YOU],
        });
    }, [table, ending]);

    return { table, shown, busy, yours, ending: busy && !resigned ? null : ending, fast, savedAt, begin, resume, decide, resign, setFast, saveNow };
}

/** [EN] The players from the richest to the poorest, the winner first, the corpses below the free; whoever gave up comes last. [RU] Игроки от самого богатого к самому бедному: победитель первым, трупы ниже свободных; кто сдался — последним. */
export function ranking(game: RentState, gaveUp = false): readonly { readonly player: number; readonly worth: number; readonly corpse: boolean }[] {
    const standing = alive(game);
    return game.players
        .map(({ corpse }, player) => ({ player, worth: standing.includes(player) ? netWorth(game, player) : 0, corpse: corpse !== null && standing.includes(player) }))
        .sort((a, b) => (gaveUp ? Number(a.player === YOU) - Number(b.player === YOU) : 0) || Number(b.player === game.winner) - Number(a.player === game.winner) || Number(a.corpse) - Number(b.corpse) || b.worth - a.worth);
}
