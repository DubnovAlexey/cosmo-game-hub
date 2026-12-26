// [EN] FILE: games/rent/components/Holdings.tsx — your estates in one list, sector by sector, with everything you may do
//      with them now. It is needed most in debt, when there is no time to look for squares round the ring.
// [RU] ФАЙЛ: ваши владения одним списком, сектор за сектором, со всем, что с ними можно сделать сейчас. Нужнее всего
//      при долге, когда некогда искать клетки по кольцу.
import React from 'react';
import { manageOf, type Choice } from '../choices';
import { labelled, squareTitle } from '../describe';
import { CITADEL, SECTORS, SECTOR_SQUARES, infectedRent, rentOf, type RentState } from '../engine/index.ts';
import { useRentTexts } from '../i18n';
import { ChoiceButton } from './DecisionTray';
import { Sign, signOf, toneOf } from './SquareIcon';
import styles from './Rent.module.css';

interface HoldingsProps {
    readonly game: RentState;
    readonly yours: boolean;
    readonly locked: boolean;
    readonly onChoice: (choice: Choice) => void;
    readonly onOpen: (square: number) => void;
}

export const Holdings: React.FC<HoldingsProps> = ({ game, yours, locked, onChoice, onOpen }) => {
    const t = useRentTexts();
    const mine = game.owner.flatMap((owner, square) => (owner === 0 ? [square] : []));
    const whole = SECTORS.some(sector => SECTOR_SQUARES[sector].every(square => game.owner[square] === 0));
    return (
        <section className={`${styles.panel} ${styles.holdings}`} aria-label={t.table.holdings}>
            <h2 className={styles.panelTitle}>{t.table.holdings}</h2>
            {mine.length === 0 ? <p className={styles.hint}>{t.table.noHoldings}</p> : (
                <ul className={styles.estates}>
                    {mine.map(square => {
                        const level = game.level[square];
                        const state = game.pawned[square] ? t.table.pawned : [
                            level === CITADEL ? t.table.citadel : level > 0 ? t.table.modules(level) : '', game.infected[square] ? t.table.infectedRent(infectedRent(rentOf(game, square))) : labelled(t, t.table.rentTable, rentOf(game, square)),
                        ].filter(Boolean).join(' · ');
                        const manage = yours ? manageOf(game, square, 0, t) : [];
                        return (
                            <li key={square} className={`${styles.estate} ${styles[toneOf(square)]}`}>
                                <button type="button" className={styles.estateName} onClick={() => onOpen(square)}>
                                    <Sign id={signOf(square)} className={styles.estateSign} />
                                    <span><b>{squareTitle(t, square)}</b><small>{state}</small></span>
                                </button>
                                {manage.length > 0 && <div className={styles.estateActions}>{manage.map(choice => <ChoiceButton key={choice.id} choice={choice} locked={locked} onPress={onChoice} small />)}</div>}
                            </li>
                        );
                    })}
                </ul>
            )}
            {!whole && <p className={styles.hint}>{t.table.holdingsHint}</p>}
        </section>
    );
};
