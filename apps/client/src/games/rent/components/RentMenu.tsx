// [EN] FILE: games/rent/components/RentMenu.tsx — the menu of a new game: your hero, how many opponents and who they are,
//      the auctions, the raids, the length. A game that was interrupted can be continued from here.
// [RU] ФАЙЛ: меню новой партии: ваш герой, сколько соперников и кто они, торги, рейды, длина. Прерванную партию можно
//      продолжить отсюда.
import React, { useState } from 'react';
import { characterFacts } from '@shared/characters/roster';
import type { CharacterTexts } from '@shared/characters/texts';
import { CharacterFace } from '@shared/components/CharacterCard';
import type { Language } from '@shared/i18n/languages';
import { pickHeroes, type RentHeroId } from '../characters';
import { DEFAULT_SETTINGS, MAX_OPPONENTS, type RentSave, type RentSettings } from '../hooks/useRent';
import { useRentTexts, type LengthId } from '../i18n';
import { mannerLines } from './PlayersPanel';
import { Sheet } from './Sheet';
import styles from './Rent.module.css';

interface RentMenuProps {
    readonly settings: RentSettings | null;
    readonly saved: { readonly save: RentSave; readonly timestamp: number } | null;
    readonly language: Language;
    readonly people: CharacterTexts;
    readonly onStart: (settings: RentSettings, company: readonly RentHeroId[]) => void;
    readonly onContinue: (save: RentSave) => void;
    readonly onRules: () => void;
    readonly onClose: (() => void) | null;
}

const LENGTHS: readonly LengthId[] = ['short', 'long', 'collapse'];

export const RentMenu: React.FC<RentMenuProps> = ({ settings, saved, language, people, onStart, onContinue, onRules, onClose }) => {
    const t = useRentTexts();
    const [choice, setChoice] = useState<RentSettings>(settings ?? DEFAULT_SETTINGS);
    // [EN] The whole table is invited at once; the number of opponents says how many of them sit down. [RU] Приглашён сразу полный стол; число соперников говорит, сколько из них сядет.
    const [company, setCompany] = useState<readonly RentHeroId[]>(() => pickHeroes(MAX_OPPONENTS + 1, Math.random));
    const seated = company.slice(0, choice.opponents + 1);
    const hero = people[company[0]];
    const when = saved ? new Date(saved.timestamp).toLocaleString(language, { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) : '';
    const option = (active: boolean) => `${styles.button} ${styles.choice} ${active ? styles.choiceOn : ''}`;
    const story = (id: RentHeroId, you: boolean) => ({
        id, name: people[id].name, bio: people[id].bio, quote: people[id].quote, tag: characterFacts(id).guest ? t.hero.guest : t.hero.dweller, manner: you ? undefined : mannerLines(id, t),
    });
    const anotherHero = () => setCompany(current => [pickHeroes(1, Math.random, current)[0], ...current.slice(1)]);
    const anotherCompany = () => setCompany(current => [current[0], ...pickHeroes(MAX_OPPONENTS, Math.random, current)]);
    const toggle = (key: 'auction' | 'takeover', label: string, hint: string) => (
        <div className={styles.field} role="group" aria-label={label}>
            <div className={styles.fieldRow}>
                <span className={styles.fieldLabel}>{label}</span>
                {[true, false].map(value => (
                    <button key={String(value)} type="button" className={option(choice[key] === value)} aria-pressed={choice[key] === value} onClick={() => setChoice({ ...choice, [key]: value })}>{value ? t.setup.on : t.setup.off}</button>
                ))}
            </div>
            <span className={styles.hint}>{hint}</span>
        </div>
    );
    return (
        <Sheet label={t.setup.title} onClose={onClose} className={styles.menu}>
            <h2 className={styles.menuTitle}>{t.setup.title}</h2>
            <p className={styles.menuText}>{t.setup.intro}</p>
            {saved && (
                <div className={styles.saved}>
                    <p className={styles.hint}>{t.setup.savedLine(when)}</p>
                    <button type="button" className={`${styles.button} ${styles.buttonMain}`} onClick={() => onContinue(saved.save)}>{t.setup.continue}</button>
                </div>
            )}

            <div className={styles.field} role="group" aria-label={t.setup.hero}>
                <span className={styles.fieldLabel}>{t.setup.hero}</span>
                <div className={`${styles.heroRow} ${styles.seat0}`}>
                    <CharacterFace className={styles.face} faceClassName={styles.portrait} side="start" label={t.hero.about(hero.name)} closeLabel={t.hero.close} story={story(company[0], true)} />
                    <span className={styles.heroName}>{hero.name}</span>
                    <button type="button" className={styles.button} onClick={anotherHero}>{t.setup.anotherHero}</button>
                </div>
            </div>

            <div className={styles.field} role="group" aria-label={t.setup.players}>
                <span className={styles.fieldLabel}>{t.setup.players}</span>
                <div className={styles.choices}>
                    {Array.from({ length: MAX_OPPONENTS }, (_, index) => index + 1).map(count => (
                        <button key={count} type="button" className={option(choice.opponents === count)} aria-pressed={choice.opponents === count} onClick={() => setChoice({ ...choice, opponents: count })}>{count}</button>
                    ))}
                </div>
                <div className={styles.heroRow}>
                    {seated.slice(1).map((id, index) => (
                        <span key={id} className={styles[`seat${index + 1}`]}>
                            <CharacterFace className={styles.face} faceClassName={styles.portrait} side={index < 2 ? 'start' : 'end'} label={t.hero.about(people[id].name)} closeLabel={t.hero.close} story={story(id, false)} />
                        </span>
                    ))}
                    <button type="button" className={styles.button} onClick={anotherCompany}>{t.setup.another}</button>
                </div>
            </div>

            <div className={styles.field} role="group" aria-label={t.setup.length}>
                <span className={styles.fieldLabel}>{t.setup.length}</span>
                <div className={styles.choices}>
                    {LENGTHS.map(length => (
                        <button key={length} type="button" className={option(choice.length === length)} aria-pressed={choice.length === length} onClick={() => setChoice({ ...choice, length })}>{t.setup.lengths[length]}</button>
                    ))}
                </div>
                <span className={styles.hint}>{t.setup.lengthHints[choice.length]}</span>
            </div>

            {toggle('auction', t.setup.auction, t.setup.auctionHint)}
            {toggle('takeover', t.setup.takeover, t.setup.takeoverHint)}

            <div className={styles.menuActions}>
                <button type="button" className={`${styles.button} ${styles.buttonMain}`} onClick={() => onStart(choice, seated)}>{t.setup.start}</button>
                <button type="button" className={styles.button} onClick={onRules}>{t.header.rules}</button>
                {onClose && <button type="button" className={styles.button} onClick={onClose}>{t.setup.close}</button>}
            </div>
        </Sheet>
    );
};
