// [EN] FILE: games/rent/components/RentGame.tsx — the door of «Blood Rent»: it loads the texts of the game and the names
//      of the heroes in the reader's language (only that language is downloaded), sets the direction of the page for
//      Hebrew and shows the room.
// [RU] ФАЙЛ: вход в «Кровную ренту»: загружает тексты игры и имена героев на языке читателя (скачивается только этот
//      язык), задаёт направление страницы для иврита и показывает комнату.
import React, { useEffect, useState } from 'react';
import '@fontsource/rubik-wet-paint/400.css';
import { loadCharacterTexts, type CharacterTexts } from '@shared/characters/texts';
import { directionOf } from '@shared/i18n/languages';
import { useLanguage } from '@shared/i18n/useLanguage';
import { loadRentTexts, type RentTexts } from '../i18n';
import { RentRoom } from './RentRoom';
import styles from './Rent.module.css';

export const RentGame: React.FC = () => {
    const [language, setLanguage] = useLanguage();
    const [loaded, setLoaded] = useState<{ texts: RentTexts; people: CharacterTexts } | null>(null);
    useEffect(() => {
        let alive = true;
        void Promise.all([loadRentTexts(language), loadCharacterTexts(language)]).then(([texts, people]) => { if (alive) setLoaded({ texts, people }); });
        return () => { alive = false; };
    }, [language]);
    if (!loaded) return <div className={styles.room} aria-busy="true" />;
    return (
        <div lang={loaded.texts.language} dir={directionOf(loaded.texts.language)}>
            <RentRoom language={language} onLanguage={setLanguage} texts={loaded.texts} people={loaded.people} />
        </div>
    );
};

export default RentGame;
