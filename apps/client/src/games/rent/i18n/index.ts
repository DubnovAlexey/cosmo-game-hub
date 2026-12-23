// [EN] FILE: games/rent/i18n/index.ts — the texts of «Blood Rent»: only the language in use is downloaded (each
//      dictionary is a separate chunk), and the room reads it through a React context.
// [RU] ФАЙЛ: тексты «Кровной ренты»: скачивается только нужный язык (каждый словарь — отдельный кусок сборки), а
//      комната читает его через контекст React.
import { createContext, useContext } from 'react';
import type { Language } from '@shared/i18n/languages';
import type { RentTexts } from './types';

export type { LengthId, RentTexts, Who } from './types';

export function loadRentTexts(language: Language): Promise<RentTexts> {
    switch (language) {
        case 'ru': return import('./ru.ts').then(module => module.default);
        case 'he': return import('./he.ts').then(module => module.default);
        case 'es': return import('./es.ts').then(module => module.default);
        case 'fr': return import('./fr.ts').then(module => module.default);
        default: return import('./en.ts').then(module => module.default);
    }
}

export const RentTextsContext = createContext<RentTexts | null>(null);

export function useRentTexts(): RentTexts {
    const texts = useContext(RentTextsContext);
    if (!texts) throw new Error('useRentTexts outside RentTextsContext');
    return texts;
}
