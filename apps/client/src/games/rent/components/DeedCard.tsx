// [EN] FILE: games/rent/components/DeedCard.tsx — the deed of a square: its sign and its story, the owner, the price, the
//      table of rents with the one that is taken now, and on your turn everything you may do with it (choices.ts).
//      For a square nobody can own — what happens there.
// [RU] ФАЙЛ: карточка клетки: знак и история, хозяин, цена, таблица рент с той, что берут сейчас, а в ваш ход — всё,
//      что можно с ней сделать (choices.ts). У клетки, которую нельзя купить, — что на ней происходит.
import React from 'react';
import { flightTo, manageOf, type Choice } from '../choices';
import { squareTitle } from '../describe';
import { BOARD, CITADEL, GATE_RENT, GATE_SQUARES, infectedRent, modulePrice, ownsSector, priceOf, rentOf, rentTable, type RentState } from '../engine/index.ts';
import { useRentTexts, type Who } from '../i18n';
import { ChoiceButton } from './DecisionTray';
import { Sheet } from './Sheet';
import { Seal, Sign, signOf, toneOf } from './SquareIcon';
import styles from './Rent.module.css';

interface DeedCardProps {
    readonly square: number;
    readonly game: RentState;
    readonly who: (player: number) => Who;
    /** [EN] It is your decision now, so the square can be managed. [RU] Сейчас решаете вы, поэтому клеткой можно распоряжаться. */
    readonly yours: boolean;
    /** [EN] The last decision is still being shown: the buttons wait. [RU] Прошлое решение ещё показывается: кнопки ждут. */
    readonly locked: boolean;
    readonly onChoice: (choice: Choice) => void;
    readonly onClose: () => void;
}

export const DeedCard: React.FC<DeedCardProps> = ({ square, game, who, yours, locked, onChoice, onClose }) => {
    const t = useRentTexts();
    const cell = BOARD[square];
    const owner = game.owner[square];
    const here = game.players.flatMap((player, index) => (player.position === square && !player.bankrupt ? [index === 0 ? t.table.you : who(index).name] : []));
    const flight = yours ? flightTo(game, square, 0, t) : null;
    const manage = yours ? manageOf(game, square, 0, t) : [];
    const rent = rentOf(game, square);
    const rows: { readonly label: string; readonly value: number; readonly on: boolean }[] = [];
    if (cell.kind === 'estate') {
        const table = rentTable(cell.price);
        const whole = ownsSector(game, square);
        const level = game.level[square];
        rows.push({ label: t.table.rentBare, value: table[0], on: owner !== null && level === 0 && !whole }, { label: t.table.rentWhole, value: table[0] * 2, on: level === 0 && whole });
        for (let modules = 1; modules <= CITADEL; modules += 1) rows.push({ label: modules === CITADEL ? t.table.citadel : t.table.modules(modules), value: table[modules], on: level === modules });
    } else if (cell.kind === 'gate') {
        const count = owner === null ? 0 : GATE_SQUARES.filter(other => game.owner[other] === owner).length;
        GATE_RENT.slice(1).forEach((value, index) => rows.push({ label: t.table.rentGates(index + 1), value, on: count === index + 1 }));
    }
    const story = cell.kind === 'estate' || cell.kind === 'gate' ? t.tales[cell.id]
        : cell.kind === 'card' ? t.about[cell.deck] : cell.kind === 'corner' || cell.kind === 'due' ? t.about[cell.id] : t.about[cell.kind];
    return (
        <Sheet label={squareTitle(t, square)} onClose={onClose} className={`${styles.deed} ${styles[toneOf(square)]}`}>
            <header className={styles.deedHead}>
                <Sign id={signOf(square)} className={styles.deedSign} />
                <div>
                    <h2 className={styles.deedName}>{squareTitle(t, square)}</h2>
                    {cell.kind === 'estate' && <p className={styles.deedSector}>{t.sectors[cell.sector]}</p>}
                </div>
            </header>
            <p className={styles.deedStory}>{story}</p>
            {cell.kind === 'due' && <p className={styles.deedRow}><span>{t.table.price}</span><b>{cell.amount}</b></p>}
            {rows.length > 0 && (
                <>
                    <p className={styles.deedRow}>
                        <span>{owner === null ? t.table.free : t.table.owner}</span>
                        <b className={owner === null ? '' : styles[`seat${owner}`]}>{owner === null ? priceOf(square) : <><Seal seat={owner} className={styles.playerSeal} /> {owner === 0 ? t.table.you : who(owner).name}</>}</b>
                    </p>
                    {game.pawned[square] && <p className={styles.deedNote}>{t.table.pawned}</p>}
                    {game.infected[square] && !game.pawned[square] && <p className={styles.deedNote}>{t.table.infected}. {t.table.infectedRent(infectedRent(rent))}</p>}
                    <table className={styles.rents}>
                        <caption>{t.table.rentTable}</caption>
                        <tbody>
                            {rows.map(row => (
                                <tr key={row.label} className={row.on && !game.pawned[square] ? styles.rentOn : ''}>
                                    <th scope="row">{row.label}</th>
                                    <td>{row.value}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {cell.kind === 'estate' && <p className={styles.deedRow}><span>{t.table.modulePrice}</span><b>{modulePrice(square)}</b></p>}
                </>
            )}
            {here.length > 0 && <p className={styles.hint}>{t.table.here(here.join(', '))}</p>}
            {owner === 0 && !yours && <p className={styles.hint}>{t.table.notYourTurn}</p>}
            <div className={styles.choices}>
                {flight && <ChoiceButton choice={flight} locked={locked} onPress={onChoice} />}
                {manage.map(choice => <ChoiceButton key={choice.id} choice={choice} locked={locked} onPress={onChoice} />)}
                <button type="button" className={styles.button} onClick={onClose}>{t.table.close}</button>
            </div>
        </Sheet>
    );
};
