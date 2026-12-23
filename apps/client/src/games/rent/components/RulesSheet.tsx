// [EN] FILE: games/rent/components/RulesSheet.tsx — the rules for the player, opened from the header and from the menu.
//      The text lives in the dictionaries, and its numbers come from the engine.
// [RU] ФАЙЛ: правила для игрока, открываются из шапки и из меню. Текст живёт в словарях, а числа в нём — из движка.
import React from 'react';
import { useRentTexts } from '../i18n';
import { Sheet } from './Sheet';
import styles from './Rent.module.css';

export const RulesSheet: React.FC<{ readonly onClose: () => void }> = ({ onClose }) => {
    const { rules, table } = useRentTexts();
    return (
        <Sheet label={rules.title} onClose={onClose} className={styles.rules}>
            <h2 className={styles.menuTitle}>{rules.title}</h2>
            <div className={styles.rulesText}>
                {rules.sections.map(section => (
                    <section key={section.title}>
                        <h3 className={styles.rulesHead}>{section.title}</h3>
                        {section.lines.map(line => <p key={line}>{line}</p>)}
                    </section>
                ))}
            </div>
            <div className={styles.choices}><button type="button" className={`${styles.button} ${styles.buttonMain}`} onClick={onClose}>{table.close}</button></div>
        </Sheet>
    );
};
