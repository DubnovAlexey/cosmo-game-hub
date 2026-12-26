// [EN] FILE: games/rent/components/PlayersPanel.tsx — everybody at the table: the portrait (it grows and opens the hero's
//      card with the manner of trading), the credits, the capsules, the flesh, the signs of the sectors a player holds
//      whole, the state (a corpse, in quarantine, out). A change of the purse is named for a moment beside it.
// [RU] ФАЙЛ: все за столом: портрет (растёт и открывает карточку героя с его манерой торговаться), кредиты, капсулы,
//      плоть, знаки секторов, которые игрок держит целиком, состояние (труп, в карантине, выбыл). Изменение кошелька
//      на мгновение называется рядом с ним.
import React, { useEffect, useRef, useState } from 'react';
import { characterFacts } from '@shared/characters/roster';
import type { CharacterTexts } from '@shared/characters/texts';
import { CharacterFace } from '@shared/components/CharacterCard';
import { mannerOf, type RentHeroId } from '../characters';
import { labelled } from '../describe';
import { SECTORS, SECTOR_SQUARES, type RentState } from '../engine/index.ts';
import { useRentTexts, type RentTexts, type Who } from '../i18n';
import { Seal, Sign } from './SquareIcon';
import styles from './Rent.module.css';

/** [EN] The manner of a hero in words. [RU] Манера героя словами. */
export function mannerLines(id: RentHeroId, t: RentTexts): readonly (readonly [string, string])[] {
    const manner = mannerOf(id);
    const word = (value: number): string => (value < 0.4 ? t.manners.low : value < 0.7 ? t.manners.middle : t.manners.high);
    return [[t.manners.greed, word(manner.greed)], [t.manners.building, word(manner.building)], [t.manners.caution, word(manner.caution)]];
}

/** [EN] A number that names its change for a moment: «+150», «−40». [RU] Число, которое на мгновение называет своё изменение: «+150», «−40». */
const Purse: React.FC<{ readonly value: number; readonly suffix?: string }> = ({ value, suffix = '' }) => {
    const before = useRef(value);
    const [change, setChange] = useState<{ readonly amount: number; readonly key: number } | null>(null);
    useEffect(() => {
        const amount = value - before.current;
        before.current = value;
        if (amount === 0) return undefined;
        setChange({ amount, key: Date.now() });
        const timer = window.setTimeout(() => setChange(null), 2200);
        return () => window.clearTimeout(timer);
    }, [value]);
    return (
        <span className={styles.number}>
            {value}{suffix}
            {change && <span key={change.key} aria-hidden="true" className={`${styles.change} ${change.amount > 0 ? styles.changeUp : styles.changeDown}`}>{change.amount > 0 ? '+' : '−'}{Math.abs(change.amount)}</span>}
        </span>
    );
};

interface PlayersPanelProps {
    readonly game: RentState;
    readonly company: readonly RentHeroId[];
    readonly people: CharacterTexts;
    readonly who: (player: number) => Who;
    readonly lit: number | null;
}

export const PlayersPanel: React.FC<PlayersPanelProps> = ({ game, company, people, who, lit }) => {
    const t = useRentTexts();
    return (
        <section className={styles.players} aria-label={t.table.players}>
            {company.map((id, player) => {
                const state = game.players[player];
                const hero = people[id];
                const wholes = SECTORS.filter(sector => SECTOR_SQUARES[sector].every(square => game.owner[square] === player));
                const status = state.bankrupt ? t.table.bankrupt : state.corpse !== null ? t.table.corpse(who(state.corpse)) : state.quarantine !== null ? t.table.quarantined : '';
                return (
                    <div key={id} data-player={player} className={`${styles.player} ${styles[`seat${player}`]} ${lit === player ? styles.playerLit : ''} ${state.bankrupt ? styles.playerOut : ''}`}>
                        <CharacterFace className={styles.face} faceClassName={styles.portrait} side={player % 2 === 0 ? 'start' : 'end'} label={t.hero.about(hero.name)} closeLabel={t.hero.close}
                            story={{ id, name: hero.name, bio: hero.bio, quote: hero.quote, tag: characterFacts(id).guest ? t.hero.guest : t.hero.dweller, manner: player === 0 ? undefined : mannerLines(id, t) }} />
                        <div className={styles.playerText}>
                            <p className={styles.playerName}><Seal seat={player} className={styles.playerSeal} /><span>{player === 0 ? t.table.you : hero.name}</span></p>
                            <p className={styles.purse}>
                                <span className={styles.credits} title={t.resources.credits}><Purse value={state.cash} /></span>
                                <span className={styles.capsules} title={t.resources.plasma}><Sign id="capsule" className={styles.capsuleSign} /><Purse value={state.plasma} /></span>
                                {wholes.map(sector => <span key={sector} className={`${styles.whole} ${styles[sector]}`} title={t.sectors[sector]}><Sign id={sector} className={styles.wholeSign} /></span>)}
                            </p>
                            <div className={styles.flesh} role="meter" aria-label={t.resources.bio} aria-valuemin={0} aria-valuemax={100} aria-valuenow={state.bio} title={labelled(t, t.resources.bio, `${state.bio}%`)}>
                                <span className={`${styles.fleshFill} ${state.bio <= 30 ? styles.fleshLow : ''}`} style={{ inlineSize: `${state.bio}%` }} />
                                <span className={styles.fleshNumber}>{state.bio}%</span>
                            </div>
                            {status && <p className={styles.playerStatus}>{status}</p>}
                            {state.liens.length > 0 && !state.bankrupt && <p className={styles.playerStatus}>{t.table.liens(state.liens.map(owner => who(owner).name).join(', '))}</p>}
                            {state.passes > 0 && <p className={styles.playerNote}>{t.table.passes(state.passes)}</p>}
                        </div>
                    </div>
                );
            })}
        </section>
    );
};
