// [EN] FILE: games/rent/components/RentBoard.tsx — the board of «Blood Rent»: a ring of 32 steel plates round the heart
//      of the station. Every square is a button that opens its deed; it shows its sign, its price, the seal of its
//      owner, the lit windows of its modules, a pawn and an infection. The tokens are the portraits of the players:
//      they walk over the squares (hooks/playback.ts gives the place, geometry.ts counts the centre).
// [RU] ФАЙЛ: поле «Кровной ренты»: кольцо из 32 стальных плит вокруг сердца станции. Каждая клетка — кнопка, которая
//      открывает свою карточку; на ней знак, цена, печать хозяина, горящие окна модулей, заклад и заражение. Фишки —
//      портреты игроков: они идут по клеткам (место даёт hooks/playback.ts, центр считает geometry.ts).
import React from 'react';
import { portraitFocus, portraitPath } from '@shared/characters/roster';
import { withBase } from '@shell/utils/withBase';
import type { RentHeroId } from '../characters';
import { labelled, squareTitle } from '../describe';
import { BOARD, CITADEL, isOwnable, priceOf, type RentState } from '../engine/index.ts';
import { useRentTexts, type Who } from '../i18n';
import { cellOf, tokenBox } from './geometry';
import { Seal, Sign, signOf, toneOf } from './SquareIcon';
import styles from './Rent.module.css';

interface RentBoardProps {
    readonly game: RentState;
    readonly positions: readonly number[];
    readonly company: readonly RentHeroId[];
    readonly who: (player: number) => Who;
    /** [EN] The player whose token is lit. [RU] Игрок, чья фишка светится. */
    readonly lit: number | null;
    /** [EN] The square being decided about: for sale, under the hammer, a lab. [RU] Клетка, о которой сейчас решают: продаётся, идёт с молотка, лаборатория. */
    readonly focus: number | null;
    /** [EN] The squares to choose from (a flight from the spaceport). [RU] Клетки, из которых выбирают (полёт из космопорта). */
    readonly picking: boolean;
    readonly onPress: (square: number) => void;
    readonly children: React.ReactNode;
}

const seatClass = (seat: number): string => styles[`seat${seat}`];

export const RentBoard: React.FC<RentBoardProps> = ({ game, positions, company, who, lit, focus, picking, onPress, children }) => {
    const t = useRentTexts();
    const crowds = BOARD.map((_, square) => positions.flatMap((at, player) => (at === square && !game.players[player].bankrupt ? [player] : [])));

    const label = (square: number): string => {
        const cell = BOARD[square];
        const owner = game.owner[square];
        const parts = [squareTitle(t, square)];
        if (cell.kind === 'estate') parts.push(t.sectors[cell.sector]);
        if (isOwnable(square)) parts.push(owner === null ? `${t.table.free}, ${t.table.price} ${priceOf(square)}` : owner === 0 ? t.table.yours : labelled(t, t.table.owner, who(owner).name));
        if (game.level[square] > 0) parts.push(game.level[square] === CITADEL ? t.table.citadel : t.table.modules(game.level[square]));
        if (game.pawned[square]) parts.push(t.table.pawned);
        if (game.infected[square]) parts.push(t.table.infected);
        if (crowds[square].length > 0) parts.push(t.table.here(crowds[square].map(player => who(player).name).join(', ')));
        return parts.join(', ');
    };

    return (
        <div className={`${styles.boardFrame} ${picking ? styles.boardPicking : ''}`}>
            <div className={styles.board} role="group" aria-label={t.table.board}>
                {BOARD.map((_, square) => {
                    const { row, column, edge, corner } = cellOf(square);
                    const owner = game.owner[square];
                    const level = game.level[square];
                    const classes = [
                        styles.square, styles[edge], corner ? styles.corner : '', styles[toneOf(square)],
                        owner !== null ? `${styles.owned} ${seatClass(owner)}` : '', game.pawned[square] ? styles.pawned : '', game.infected[square] ? styles.infected : '',
                        lit !== null && positions[lit] === square ? styles.standing : '', focus === square ? styles.focused : '',
                    ];
                    return (
                        <button key={square} type="button" data-square={square} className={classes.filter(Boolean).join(' ')} style={{ gridRow: row + 1, gridColumn: column + 1 }}
                            aria-label={label(square)} title={squareTitle(t, square)} onClick={() => onPress(square)}>
                            <Sign id={signOf(square)} className={styles.sign} />
                            <span className={styles.squareName} aria-hidden="true">{squareTitle(t, square)}</span>
                            {isOwnable(square) && owner === null && <span className={styles.squarePrice} aria-hidden="true">{priceOf(square)}</span>}
                            {owner !== null && <Seal seat={owner} className={styles.seal} />}
                            {level > 0 && (
                                <span className={`${styles.windows} ${level === CITADEL ? styles.tower : ''}`} aria-hidden="true">
                                    {level === CITADEL ? <Sign id="citadel" className={styles.citadel} /> : Array.from({ length: level }, (_, index) => <i key={index} className={styles.window} />)}
                                </span>
                            )}
                        </button>
                    );
                })}
                <div className={styles.centre}>{children}</div>
                <div className={styles.tokens} aria-hidden="true">
                    {company.map((hero, player) => {
                        if (game.players[player].bankrupt) return null;
                        const crowd = crowds[positions[player]];
                        // [EN] Two places for one token: on a small board and on a board with names; the style sheet knows which one is on the screen.
                        // [RU] Два места одной фишки: на малом поле и на поле с названиями; какое из них на экране, знает таблица стилей.
                        const small = tokenBox(positions[player], crowd.indexOf(player), crowd.length);
                        const named = tokenBox(positions[player], crowd.indexOf(player), crowd.length, true);
                        const place = {
                            '--x': `${small.x}%`, '--y': `${small.y}%`, '--w': `${small.width}%`, '--named-x': `${named.x}%`, '--named-y': `${named.y}%`, '--named-w': `${named.width}%`,
                        } as React.CSSProperties;
                        return (
                            <span key={hero} className={`${styles.token} ${seatClass(player)} ${lit === player ? styles.tokenLit : ''} ${game.players[player].corpse !== null ? styles.tokenCorpse : ''}`}
                                style={place}>
                                <img src={withBase(portraitPath(hero))} alt="" draggable={false} style={portraitFocus(hero)} />
                            </span>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
