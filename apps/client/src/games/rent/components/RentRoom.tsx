// [EN] FILE: games/rent/components/RentRoom.tsx — the table of «Blood Rent»: the header, the players, the board with the
//      heart of the station, the decision that is awaited, your estates, the course of the game and its end. The room
//      only puts the parts together: the game itself is in hooks/useRent.ts, the buttons come from choices.ts, the
//      sentences from describe.ts and the dictionaries.
// [RU] ФАЙЛ: стол «Кровной ренты»: шапка, игроки, поле с сердцем станции, решение, которого ждут, ваши владения, ход
//      партии и её конец. Комната только складывает части: сама партия — в hooks/useRent.ts, кнопки приходят из
//      choices.ts, фразы — из describe.ts и словарей.
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { characterFacts } from '@shared/characters/roster';
import type { CharacterText, CharacterTexts } from '@shared/characters/texts';
import { LanguageSwitch } from '@shared/components/LanguageSwitch';
import { Finale } from '@shared/finale/Finale';
import type { Language } from '@shared/i18n/languages';
import { withBase } from '@shell/utils/withBase';
import { isPlural, type RentHeroId } from '../characters';
import { momentOf, type Choice } from '../choices';
import { describe, squareOf } from '../describe';
import { actor, type RentState } from '../engine/index.ts';
import { YOU, loadRentSave, ranking, useRent, type RentSave, type RentSettings } from '../hooks/useRent';
import { RentTextsContext, type RentTexts, type Who } from '../i18n';
import { BoardCentre } from './BoardCentre';
import { DecisionTray } from './DecisionTray';
import { DeedCard } from './DeedCard';
import { Holdings } from './Holdings';
import { PlayersPanel } from './PlayersPanel';
import { RentBoard } from './RentBoard';
import { RentMenu } from './RentMenu';
import { RulesSheet } from './RulesSheet';
import { Seal } from './SquareIcon';
import styles from './Rent.module.css';

interface RentRoomProps {
    readonly language: Language;
    readonly onLanguage: (language: Language) => void;
    readonly texts: RentTexts;
    readonly people: CharacterTexts;
}

/** [EN] The lines of the course that are shown; the rest is history. [RU] Сколько строк хода партии показано; остальное — история. */
const LINES_SHOWN = 60;

/** [EN] The square the decision is about. [RU] Клетка, о которой решают. */
const focusOf = (game: RentState): number | null => ('square' in game.phase ? game.phase.square : null);

export const RentRoom: React.FC<RentRoomProps> = ({ language, onLanguage, texts: t, people }) => {
    const [menuOpen, setMenuOpen] = useState(true);
    const [rulesOpen, setRulesOpen] = useState(false);
    const [deed, setDeed] = useState<number | null>(null);
    const [picking, setPicking] = useState(false);
    const [saved, setSaved] = useState(() => loadRentSave());
    const play = useRent(!menuOpen && !rulesOpen && deed === null);
    const { table, shown, ending } = play;
    const company = table?.company;

    const who = useCallback((player: number): Who => {
        const id = company?.[player] ?? 'markus';
        // [EN] Only the languages with cases keep «to whom». [RU] Форму «кому» хранят только языки с падежами.
        const text: CharacterText & { readonly to?: string } = people[id];
        return { name: text.name, to: text.to ?? text.name, female: characterFacts(id).female, plural: isPlural(id), you: player === YOU };
    }, [company, people]);

    const deciding = shown && ending === null && shown.game.phase.kind !== 'over' ? actor(shown.game) : null;
    const yours = deciding === YOU;
    const moment = shown && yours ? momentOf(shown.game, YOU, t, who) : null;
    const line = shown?.entry ? describe(shown.entry, t, who, shown.game.options) ?? '' : '';
    const waiting = !shown || deciding === null ? '' : shown.game.phase.kind === 'auction' ? t.prompts.auctionWait(who(deciding)) : t.table.theirTurn(who(deciding));
    const course = useMemo(() => (shown ? shown.game.log.slice(-LINES_SHOWN).flatMap((entry, index) => {
        const text = describe(entry, t, who, shown.game.options);
        return text ? [{ key: index, text, player: 'player' in entry ? entry.player : null, square: squareOf(entry) }] : [];
    }).reverse() : []), [shown, t, who]);

    // ----- pressing -----
    useEffect(() => { if (shown?.game.phase.kind !== 'spaceport') setPicking(false); }, [shown]);
    const press = (choice: Choice) => {
        if (!choice.action) { setPicking(true); return; }
        // [EN] A flight ends the choice of a square; a module leaves the deed open for the next one. [RU] Полёт завершает выбор клетки; модуль оставляет карточку открытой для следующего.
        if (choice.action.type === 'teleport') { setPicking(false); setDeed(null); }
        play.decide(choice.action);
    };

    // ----- giving up takes two presses -----
    const [resignAsked, setResignAsked] = useState(false);
    useEffect(() => {
        if (!resignAsked) return undefined;
        const timer = window.setTimeout(() => setResignAsked(false), 6000);
        return () => window.clearTimeout(timer);
    }, [resignAsked]);

    // ----- the screen goes where the game is -----
    const deck = useRef<HTMLElement>(null);
    const result = useRef<HTMLElement>(null);
    const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const seed = table?.seed;
    // [EN] The buttons are seen without scrolling: a phone with the bars of its browser is too low for the players, the
    //      board and the tray together, so there the tray stands at the bottom edge. It is looked for again only when
    //      another kind of decision comes: whoever builds from the list below is not thrown back after every module.
    // [RU] Кнопки видны без прокрутки: телефон с панелями браузера слишком низок для игроков, поля и лотка сразу,
    //      поэтому там лоток встаёт у нижнего края. Снова экран едет к нему, только когда решение сменило вид: того,
    //      кто строит из списка ниже, не отбрасывает назад после каждого модуля.
    const tray = useRef<HTMLElement>(null);
    const placed = useRef<number | undefined>(undefined);
    const asked = yours && shown && !play.busy ? `${shown.game.round} ${shown.game.phase.kind}` : null;
    useEffect(() => {
        if (seed === undefined || !deck.current || !tray.current) return;
        const behavior = still() ? 'auto' : 'smooth';
        if (placed.current === seed) {
            if (asked !== null) tray.current.scrollIntoView({ block: 'nearest', behavior });
            return;
        }
        placed.current = seed;
        const fits = tray.current.getBoundingClientRect().bottom - deck.current.getBoundingClientRect().top <= window.innerHeight - 16;
        if (fits) deck.current.scrollIntoView({ block: 'start', behavior });
        else tray.current.scrollIntoView({ block: 'end', behavior });
    }, [seed, asked]);
    useEffect(() => { if (ending !== null) result.current?.scrollIntoView({ block: 'nearest', behavior: still() ? 'auto' : 'smooth' }); }, [ending]);

    const start = (settings: RentSettings, heroes: readonly RentHeroId[]) => { play.begin(settings, heroes); setMenuOpen(false); };
    const resume = (save: RentSave) => { play.resume(save); setMenuOpen(false); };
    const openMenu = () => { setSaved(loadRentSave()); setDeed(null); setMenuOpen(true); };
    const savedTime = new Date(play.savedAt ?? 0).toLocaleTimeString(language, { hour: '2-digit', minute: '2-digit' });

    const standings = table && ending !== null ? ranking(table.game, ending === 'resigned') : [];
    const rival = standings.find(place => place.player !== YOU)?.player ?? 1;
    const winner = table?.game.winner ?? rival;
    const collapsed = table?.game.log.slice(-2).some(entry => entry.kind === 'collapse') ?? false;
    const reason = ending === 'resigned' ? t.result.resigned : ending === 'fallen' ? t.result.fallen
        : collapsed ? t.result.collapse : table && table.game.players.filter(player => !player.bankrupt && player.corpse === null).length > 1 ? t.result.byRounds : t.result.lastFree;

    return (
        <RentTextsContext.Provider value={t}>
            <div id="rent-room" className={styles.room}>
                <header className={styles.header}>
                    <div>
                        <h1 className={styles.title}>{t.gameTitle}</h1>
                        <p className={styles.subtitle}>{t.tagline}</p>
                    </div>
                    <div className={styles.settings}>
                        <LanguageSwitch value={language} onChange={onLanguage} label={t.header.language} className={styles.language} />
                        <button type="button" className={styles.button} onClick={() => setRulesOpen(true)}>{t.header.rules}</button>
                        <button type="button" className={styles.button} onClick={openMenu}>{t.header.menu}</button>
                        {/* [EN] The line takes its place, unseen, before the first save: otherwise it pushes the table down while the screen is on its way. [RU] Строка ещё до первого сохранения занимает своё место, невидимая: иначе она сдвигает стол, пока экран к нему едет. */}
                        {table && ending === null && <span className={styles.savedAt} style={{ visibility: play.savedAt === null ? 'hidden' : undefined }}>{t.header.savedAt(savedTime)}</span>}
                    </div>
                </header>

                {table && shown && (
                    <main ref={deck} className={styles.deck}>
                        {ending !== null && (
                            <section ref={result} className={`${styles.panel} ${styles.result}`} role="status">
                                <img className={styles.resultArt} src={withBase(`games/rent/covers/${collapsed ? 3 : 1}.webp`)} alt="" width={768} height={439} decoding="async" draggable={false} />
                                <div className={styles.resultText}>
                                    <p className={styles.resultLine}>{ending === 'won' ? t.result.won : ending === 'lost' ? t.result.lost(who(winner)) : reason}</p>
                                    {(ending === 'won' || ending === 'lost') && <p className={styles.hint}>{reason}</p>}
                                    <h2 className={styles.panelTitle}>{t.result.ranking}</h2>
                                    <ol className={styles.ranking}>
                                        {standings.map(({ player, worth, corpse }) => (
                                            <li key={player} className={styles[`seat${player}`]}>
                                                <Seal seat={player} className={styles.playerSeal} />
                                                <span>{player === YOU ? t.table.you : who(player).name}{corpse && <small>{t.result.notFree}</small>}</span>
                                                <b>{worth}</b>
                                            </li>
                                        ))}
                                    </ol>
                                    <button type="button" className={`${styles.button} ${styles.buttonMain}`} onClick={openMenu}>{t.result.again}</button>
                                </div>
                            </section>
                        )}

                        <PlayersPanel game={shown.game} company={table.company} people={people} who={who} lit={deciding} />
                        <RentBoard game={shown.game} positions={shown.positions} company={table.company} who={who} lit={ending === null ? shown.game.turn : null}
                            focus={ending === null ? focusOf(shown.game) : null} picking={picking} onPress={setDeed}>
                            <BoardCentre shown={shown} line={line} />
                        </RentBoard>
                        {ending === null && (
                            <DecisionTray frame={tray} moment={moment} waiting={waiting} line={line} locked={play.busy} picking={picking} fast={play.fast} onFast={play.setFast} onPress={press} onStopPicking={() => setPicking(false)} />
                        )}
                        <Holdings game={shown.game} yours={yours} locked={play.busy} onChoice={press} onOpen={setDeed} />
                        <section className={`${styles.panel} ${styles.course}`} aria-label={t.log.title}>
                            <h2 className={styles.panelTitle}>{t.log.title}</h2>
                            {course.length === 0 ? <p className={styles.hint}>{t.log.empty}</p> : (
                                <ol className={styles.lines} tabIndex={0} aria-label={t.log.title}>
                                    {/* [EN] A line about a square opens its deed: easier to hit than a narrow square of the ring. [RU] Строка о клетке открывает её карточку: попасть в неё легче, чем в узкую клетку кольца. */}
                                    {course.map(({ key, text, player, square }) => (
                                        <li key={key} className={player !== null ? styles[`seat${player}`] : ''}>
                                            {square === null ? text : <button type="button" className={styles.lineButton} onClick={() => setDeed(square)}>{text}</button>}
                                        </li>
                                    ))}
                                </ol>
                            )}
                            {ending === null && (
                                <div className={styles.choices}>
                                    {resignAsked ? (
                                        <>
                                            <button type="button" className={`${styles.button} ${styles.buttonDanger}`} onClick={() => { play.resign(); setResignAsked(false); }}>{t.table.resignSure}</button>
                                            <button type="button" className={styles.button} onClick={() => setResignAsked(false)}>{t.table.cancel}</button>
                                        </>
                                    ) : <button type="button" className={styles.button} onClick={() => setResignAsked(true)}>{t.table.resign}</button>}
                                </div>
                            )}
                        </section>
                    </main>
                )}

                {/* [EN] The end of the game: mockery or honour (shared/finale). [RU] Конец партии: издёвка или почёт (shared/finale). */}
                <Finale game="rent" outcome={ending === null ? null : ending === 'won' ? 'win' : 'lose'} hero={table ? table.company[winner === YOU ? rival : winner] : null} />

                {deed !== null && shown && (
                    <DeedCard square={deed} game={shown.game} who={who} yours={yours} locked={play.busy} onChoice={press} onClose={() => setDeed(null)} />
                )}
                {menuOpen && (
                    <RentMenu settings={table?.settings ?? null} saved={saved} language={language} people={people} onStart={start} onContinue={resume}
                        onRules={() => setRulesOpen(true)} onClose={table && ending === null ? () => setMenuOpen(false) : null} />
                )}
                {rulesOpen && <RulesSheet onClose={() => setRulesOpen(false)} />}
            </div>
        </RentTextsContext.Provider>
    );
};
