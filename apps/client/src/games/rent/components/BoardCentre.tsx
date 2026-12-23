// [EN] FILE: games/rent/components/BoardCentre.tsx — the heart of the board: the steel frame with four skulls (drawn on
//      our own GPU for this place), the scale of the station's infection round the sign of the plague, the round, the
//      two dice, the card that was drawn and the line that says what has just happened.
// [RU] ФАЙЛ: сердце поля: стальная рама с четырьмя черепами (нарисована на нашей видеокарте для этого места), шкала
//      заражения станции вокруг знака чумы, круг, два кубика, вытянутая карта и строка о том, что только что
//      случилось.
import React from 'react';
import { withBase } from '@shell/utils/withBase';
import { COLLAPSE } from '../engine/index.ts';
import type { Shown } from '../hooks/useRent';
import { useRentTexts } from '../i18n';
import { Sign } from './SquareIcon';
import styles from './Rent.module.css';

const RADIUS = 46;
const ROUND = 2 * Math.PI * RADIUS;
/** [EN] The pips of a die on a 3 × 3 grid. [RU] Точки кубика на сетке 3 × 3. */
const PIPS: Readonly<Record<number, readonly number[]>> = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };

const Die: React.FC<{ readonly value: number; readonly rolling: boolean; readonly second?: boolean }> = ({ value, rolling, second = false }) => (
    <span className={`${styles.die} ${second ? styles.dieSecond : ''} ${rolling ? styles.dieRolling : ''}`}>
        {Array.from({ length: 9 }, (_, index) => <i key={index} className={PIPS[value].includes(index) ? styles.pip : undefined} />)}
    </span>
);

export const BoardCentre: React.FC<{ readonly shown: Shown; readonly line: string }> = ({ shown, line }) => {
    const t = useRentTexts();
    const { game, dice, card, rolling } = shown;
    const text = card ? t.cards[card.deck][card.id] : null;
    const share = game.infection / COLLAPSE;
    const limit = game.options.roundLimit;
    return (
        <>
            <img className={styles.heart} src={withBase('games/rent/covers/2.webp')} alt="" width={768} height={768} draggable={false} />
            <p className={styles.round}>{t.table.round(limit > 0 ? Math.min(game.round, limit) : game.round, limit)}</p>
            <div className={styles.gauge} role="meter" aria-label={t.resources.infection} aria-valuemin={0} aria-valuemax={COLLAPSE} aria-valuenow={game.infection} title={`${t.resources.infection}. ${t.resources.infectionHint}`}>
                <svg viewBox="0 0 100 100" aria-hidden="true">
                    <circle className={styles.gaugeTrack} cx="50" cy="50" r={RADIUS} />
                    <circle className={styles.gaugeFill} cx="50" cy="50" r={RADIUS} strokeDasharray={`${ROUND * share} ${ROUND}`} />
                </svg>
                <span className={styles.gaugeNumber}>{game.infection}%</span>
            </div>
            {dice && (
                <div className={styles.dice} role="img" aria-label={t.table.dice(dice[0], dice[1])}>
                    <Die value={dice[0]} rolling={rolling} />
                    <Die value={dice[1]} rolling={rolling} second />
                </div>
            )}
            {card && text && game.phase.kind !== 'over' && (
                <div key={`${card.deck}-${card.id}-${game.drawn[card.deck]}`} className={`${styles.drawn} ${styles[card.deck]}`} data-popover="">
                    <Sign id={card.deck} className={styles.drawnSign} />
                    <p className={styles.drawnDeck}>{t.decks[card.deck]}</p>
                    <p className={styles.drawnTitle}>{text.title}</p>
                    <p className={styles.drawnText}>{text.text}</p>
                </div>
            )}
            <p className={styles.line} role="status" aria-live="polite">{line}</p>
        </>
    );
};
