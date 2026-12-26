// [EN] FILE: games/rent/components/DecisionTray.tsx — the decision that is awaited: one sentence about the moment and the
//      buttons (choices.ts). While somebody else moves, it says who, and the opponents can be hurried. A person who
//      plays by keyboard keeps the focus here from decision to decision.
// [RU] ФАЙЛ: решение, которого ждут: одна фраза о моменте и кнопки (choices.ts). Пока ходит кто-то другой, здесь
//      сказано кто, а соперников можно поторопить. У того, кто играет с клавиатуры, фокус остаётся здесь от решения
//      к решению.
import React, { useEffect, useRef } from 'react';
import type { Choice, Moment } from '../choices';
import { useRentTexts } from '../i18n';
import styles from './Rent.module.css';

const TONES: Readonly<Record<Choice['tone'], string>> = { main: styles.buttonMain, plain: '', danger: styles.buttonDanger };

interface ChoiceButtonProps {
    readonly choice: Choice;
    readonly locked: boolean;
    readonly small?: boolean;
    readonly onPress: (choice: Choice) => void;
}

export const ChoiceButton: React.FC<ChoiceButtonProps> = ({ choice, locked, small = false, onPress }) => (
    <button type="button" data-choice={choice.id} disabled={!choice.enabled || locked} onClick={() => onPress(choice)}
        className={`${styles.button} ${TONES[choice.tone]} ${small ? styles.buttonSmall : ''} ${locked && choice.enabled ? styles.buttonLocked : ''}`}>{choice.label}</button>
);

interface DecisionTrayProps {
    /** [EN] The screen is brought here when a decision is awaited. [RU] Сюда едет экран, когда ждут решения. */
    readonly frame: React.Ref<HTMLElement>;
    /** [EN] null — it is not your decision now. [RU] null — сейчас решаете не вы. */
    readonly moment: Moment | null;
    readonly waiting: string;
    /** [EN] What has just happened; on a computer it stands on the board. [RU] Что только что случилось; на компьютере это стоит на поле. */
    readonly line: string;
    readonly locked: boolean;
    readonly picking: boolean;
    readonly fast: boolean;
    readonly onFast: (fast: boolean) => void;
    readonly onPress: (choice: Choice) => void;
    readonly onStopPicking: () => void;
}

export const DecisionTray: React.FC<DecisionTrayProps> = ({ frame, moment, waiting, line, locked, picking, fast, onFast, onPress, onStopPicking }) => {
    const t = useRentTexts();
    const box = useRef<HTMLDivElement>(null);
    const byKeyboard = useRef(false);
    useEffect(() => {
        if (!byKeyboard.current || !moment || locked) return;
        const at = document.activeElement;
        if (at && at !== document.body && !box.current?.contains(at)) return;
        box.current?.querySelector<HTMLElement>('button:not(:disabled)')?.focus({ preventScroll: true });
    }, [moment, locked]);
    return (
        <section ref={frame} className={`${styles.panel} ${styles.tray} ${moment && !locked ? styles.trayYours : ''}`} aria-label={t.table.yourTurn}>
            <div className={styles.trayHead}>
                <h2 className={styles.panelTitle}>{moment ? t.table.yourTurn : waiting}</h2>
                <button type="button" className={`${styles.button} ${styles.buttonSmall}`} aria-pressed={fast} onClick={() => onFast(!fast)}>{fast ? t.table.calmer : t.table.faster}</button>
            </div>
            <p className={styles.trayLine}>{line}</p>
            {moment && (
                <>
                    <p className={styles.prompt}>{picking ? t.prompts.teleportPick : moment.prompt}</p>
                    {moment.hint && !picking && <p className={styles.hint}>{moment.hint}</p>}
                    <div ref={box} className={styles.choices} onClickCapture={event => { byKeyboard.current = event.detail === 0; }}>
                        {picking
                            ? <button type="button" className={styles.button} onClick={onStopPicking}>{t.table.back}</button>
                            : moment.choices.map(choice => <ChoiceButton key={choice.id} choice={choice} locked={locked} onPress={onPress} />)}
                    </div>
                </>
            )}
        </section>
    );
};
