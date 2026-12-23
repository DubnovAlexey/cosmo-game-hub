// [EN] FILE: games/rent/components/SquareIcon.tsx — the signs of «Blood Rent», drawn by hand as SVG: one for every
//      sector, the jump gates, the two decks, the corners and the special squares, and the small marks of the table
//      (a capsule, a citadel, the seals of the six seats). A sign takes the colour of the text around it.
// [RU] ФАЙЛ: знаки «Кровной ренты», нарисованные вручную в SVG: по одному на каждый сектор, врата прыжка, две колоды,
//      углы и особые клетки, а ещё маленькие метки стола (капсула, цитадель, печати шести мест). Знак берёт цвет
//      текста вокруг себя.
import React from 'react';
import { BOARD, type SectorId } from '../engine/index.ts';

export type SignId = SectorId | 'gate' | 'chance' | 'infection' | 'oxygenTax' | 'cruiser' | 'spaceport' | 'airlock' | 'quarantine' | 'market' | 'court' | 'capsule' | 'citadel';

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const SIGNS: Readonly<Record<SignId, React.ReactNode>> = {
    // [EN] A crane hook over a broken gear. [RU] Крюк крана над сломанной шестернёй.
    scrapyard: (
        <g {...line}>
            <path d="M12 2.5v4.2M12 6.7c2.2 0 3.6 1.5 3.6 3.3 0 2.1-1.7 3.4-3.6 3.4-1.4 0-2.6-.8-3.1-2" />
            <path d="M4.2 21.2c.2-1.6.8-3 1.7-4.1l-1.3-1.5 1.8-1.7 1.5 1.2M19.8 21.2c-.2-1.6-.8-3-1.7-4.1l1.3-1.5-1.8-1.7-1.5 1.2M8.7 21.2a3.4 3.4 0 0 1 6.6 0M2.8 21.2h4M17.2 21.2h4" />
        </g>
    ),
    // [EN] A snowflake behind bars. [RU] Снежинка за решёткой.
    cryoprison: (
        <g {...line}>
            <path d="M4 3.5v17M20 3.5v17M2.8 3.5h18.4M2.8 20.5h18.4" />
            <path d="M12 6v12M6.8 9l10.4 6M17.2 9 6.8 15M12 8.4 10.4 7M12 8.4 13.6 7M12 15.6 10.4 17M12 15.6l1.6 1.4" />
        </g>
    ),
    // [EN] A ship broken in two. [RU] Корабль, переломленный пополам.
    wrecks: (
        <g {...line}>
            <path d="M2.6 14.2 9.8 5.4l1.6 3.2-1.9 1.9 2.2 1.7-1.7 2 1 2.6-4.4 1.5z" />
            <path d="m13.6 9.4 5.2-1.6 2.6 6.5-3.6 4.4-4.4.3.6-2.5 1.8-1.5-2.4-1.6 1.4-1.8z" />
            <path d="M17.4 11.6h.1M7 13.6h.1M12.4 4.2l.7-1.4M15 5.4l1.6-1.2" />
        </g>
    ),
    // [EN] A flame in a ring of plasma. [RU] Пламя в кольце плазмы.
    plasma: (
        <g {...line}>
            <path d="M12.3 3c.7 3.3-3.9 5-3.9 9.2a3.8 3.8 0 0 0 7.6.2c0-1.7-.9-2.6-1.2-4-1 .5-1.4 1.3-1.4 2.2C12 9 13.6 6 12.3 3z" />
            <path d="M6 10.4c-2 .8-3.4 2-3.4 3.4C2.600 16.200 6.800 18 12 18s9.400-1.800 9.400-4.200c0-1.400-1.400-2.600-3.400-3.400M7 20.900h10" />
        </g>
    ),
    // [EN] A flask with something alive in it. [RU] Колба, в которой что-то живое.
    biolab: (
        <g {...line}>
            <path d="M9 3h6M10 3v6.200L4.800 18a2 2 0 0 0 1.700 3h11a2 2 0 0 0 1.700-3L14 9.200V3" />
            <path d="M7 14.600h10" />
            <circle cx="12" cy="17.600" r="1.700" />
            <path d="M12 17.600h.1M9 17.800c-.7-.2-1.200.1-1.600.6M15 17.800c.7-.2 1.200.1 1.600.6" />
        </g>
    ),
    // [EN] A cocktail with an eye instead of an olive. [RU] Коктейль с глазом вместо оливки.
    pleasure: (
        <g {...line}>
            <path d="M3.600 5h16.800L12 13.600zM12 13.600V20M8 20.600h8" />
            <circle cx="12" cy="8.300" r="2.300" />
            <path d="M12 8.300h.1M14 6.900 18.400 2.800" />
        </g>
    ),
    // [EN] A crown on a skull. [RU] Корона на черепе.
    flagship: (
        <g {...line}>
            <path d="m5 9.200-1-6 4.300 3L12 2.400l3.700 3.800 4.300-3-1 6z" />
            <path d="M5.600 9.200c-.4 1-.6 2-.6 3 0 2.300 1.100 3.900 2.700 4.800v3.400h8.600V17c1.600-.9 2.700-2.500 2.700-4.800 0-1-.2-2-.6-3" />
            <circle cx="9.200" cy="13" r="1.500" />
            <circle cx="14.800" cy="13" r="1.500" />
            <path d="M10.600 20.400v-2M13.400 20.400v-2" />
        </g>
    ),
    // [EN] A ring torn open in space. [RU] Кольцо, разорванное в пространстве.
    gate: (
        <g {...line}>
            <ellipse cx="12" cy="12" rx="6.200" ry="9.400" />
            <path d="M12 6.400c2 1.400 2.800 3.400 2.300 5.300-.5 1.800-2.300 2.300-3.300 1.300M12 17.600c-2-1.400-2.800-3.400-2.300-5.300" />
            <path d="M2.400 9.400h2M2 12h2.200M2.400 14.600h2M19.600 9.400h2M19.800 12H22M19.600 14.600h2" />
        </g>
    ),
    // [EN] A drop of blood with a skull in it. [RU] Капля крови с черепом внутри.
    chance: (
        <g {...line}>
            <path d="M12 2.400c3.400 4.600 6.400 8 6.400 12a6.400 6.400 0 0 1-12.800 0c0-4 3-7.400 6.400-12z" />
            <path d="M9 14.400a3 3 0 0 1 6 0c0 1-.5 1.700-1.200 2.200v1.500h-3.600v-1.500C9.500 16.100 9 15.400 9 14.400z" />
            <path d="M10.900 14.300h.1M13.100 14.300h.1" />
        </g>
    ),
    // [EN] The sign of a biological hazard, our own drawing. [RU] Знак биологической угрозы, свой рисунок.
    infection: (
        <g {...line}>
            <circle cx="12" cy="13" r="1.6" />
            <path d="M14.65 4.71A4.3 4.3 0 1 1 9.35 4.71M17.85 19.44A4.3 4.3 0 1 1 20.50 14.85M3.50 14.85A4.3 4.3 0 1 1 6.15 19.44" />
            <circle cx="12" cy="13" r="5.4" strokeDasharray="3.6 7.71" strokeDashoffset="-3.85" strokeWidth="1.2" />
        </g>
    ),
    // [EN] A gas mask: air by the gulp. [RU] Противогаз: воздух глотками.
    oxygenTax: (
        <g {...line}>
            <path d="M5 9.600C5 5.600 8 3 12 3s7 2.600 7 6.600c0 3.400-1.600 5-3 6.200l-.6 1.400H8.600L8 15.800c-1.400-1.200-3-2.800-3-6.200z" />
            <circle cx="9" cy="9.600" r="2" />
            <circle cx="15" cy="9.600" r="2" />
            <path d="M9.400 17.200v2.200a2.600 2.600 0 0 0 5.200 0v-2.200M11 20.200h2" />
        </g>
    ),
    // [EN] A dark cruiser with claw marks. [RU] Тёмный крейсер со следами когтей.
    cruiser: (
        <g {...line}>
            <path d="M2.400 13.400 6 9.200h8.400l7.200 3.400-7.200 4H5z" />
            <path d="M8 9.200V6.400h4v2.800M9.600 11.200l-1 3.400M12 11.200l-1 3.400M14.400 11.200l-1 3.400M3.600 19.600h.1M7 20.600h.1M18 6.400h.1M20.400 18.400h.1" />
        </g>
    ),
    // [EN] A planet with a ring and a way out. [RU] Планета с кольцом и дорогой прочь.
    spaceport: (
        <g {...line}>
            <circle cx="11" cy="14" r="5.600" />
            <path d="M5.600 12.200C3 13.900 1.900 15.600 2.500 16.600c1 1.600 6.200.4 11.500-2.800 3-1.800 5.300-3.800 6.100-5.300M14.800 3.400h5.800v5.800M20.200 3.800l-5 5" />
        </g>
    ),
    // [EN] The wheel of a hatch. [RU] Штурвал люка.
    airlock: (
        <g {...line}>
            <circle cx="12" cy="12" r="9.200" />
            <circle cx="12" cy="12" r="5" />
            <circle cx="12" cy="12" r="1.500" />
            <path d="M12 10.500V7M12 17v-3.500M13.300 12.800l3 1.700M7.700 9.500l3 1.700M13.300 11.200l3-1.700M7.700 14.500l3-1.700M12 2.800v1M12 20.200v1M2.800 12h1M20.200 12h1" />
        </g>
    ),
    // [EN] A bed, a cross and a strap. [RU] Койка, крест и ремень.
    quarantine: (
        <g {...line}>
            <path d="M2.800 20.600V11M2.800 17.200h18.400v3.400M21.200 17.200v-2.600a2 2 0 0 0-2-2H8.600v4.600" />
            <circle cx="5.700" cy="13.800" r="1.500" />
            <path d="M14.600 2.800h2.800v2.400h2.400V8h-2.400v2.400h-2.800V8h-2.400V5.200h2.400zM12.600 12.600v4.600M16.600 12.600v4.600" />
        </g>
    ),
    // [EN] A heart with a price tag. [RU] Сердце с ценником.
    market: (
        <g {...line}>
            <path d="M9.800 20.400C5.400 17 2.600 13.700 2.600 10.200a4.400 4.400 0 0 1 7.200-3.400 4.400 4.400 0 0 1 7.200 3.400c0 .7-.1 1.300-.3 2" />
            <path d="M9.800 6.800c0-2 1-3.400 2.800-4M7.600 6V3.400M14 14.200l3-1.800 4.200 2.400v5.800h-7.200zM17 16.600h.1" />
        </g>
    ),
    // [EN] The scales: a skull weighs more than gold. [RU] Весы: череп тяжелее золота.
    court: (
        <g {...line}>
            <path d="M12 3v17.200M7.600 20.800h8.800M4.400 8.200 19.600 5M4.400 8.200 2 14.400h4.800zM19.600 5l-2.400 6.200H22z" />
            <path d="M2 14.400a2.400 2.400 0 0 0 4.800 0M17.200 11.200a2.400 2.400 0 0 0 4.800 0" />
            <circle cx="12" cy="4" r="1.200" />
        </g>
    ),
    capsule: (
        <g {...line}>
            <rect x="7.600" y="2.800" width="8.800" height="18.400" rx="4.400" />
            <path d="M7.600 9.600h8.800M10.400 13.200c1 1 2.200-1 3.200 0M10.400 16.200c1 1 2.200-1 3.200 0" />
        </g>
    ),
    citadel: (
        <g {...line}>
            <path d="M4 21V9l2.400-3L8.800 9v2.600h2V5L12 2.600 13.200 5v6.600h2V9l2.400-3L20 9v12z" />
            <path d="M10.200 21v-3.600a1.800 1.800 0 0 1 3.600 0V21M6.400 12.600h.1M17.600 12.600h.1M12 8.400h.1" />
        </g>
    ),
};

export const Sign: React.FC<{ readonly id: SignId; readonly className?: string }> = ({ id, className }) => (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">{SIGNS[id]}</svg>
);

export function signOf(square: number): SignId {
    const cell = BOARD[square];
    switch (cell.kind) {
        case 'estate': return cell.sector;
        case 'card': return cell.deck;
        case 'corner': case 'due': return cell.id;
        default: return cell.kind;
    }
}

/** [EN] The class of a square's colour in Rent.module.css: the sector, the deck or the kind. [RU] Класс цвета клетки в Rent.module.css: сектор, колода или вид. */
export function toneOf(square: number): string {
    const cell = BOARD[square];
    return cell.kind === 'estate' ? cell.sector : cell.kind === 'card' ? cell.deck : cell.kind;
}

/** [EN] The seal of a seat: its own shape, so the owner of a square is told apart without the colour. [RU] Печать места: своя форма, чтобы хозяина клетки различали и без цвета. */
const SEALS: readonly string[] = [
    'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
    'M12 3 22 20.500H2z',
    'M4 4h16v16H4z',
    'M12 2 22 12 12 22 2 12z',
    'm12 2 2.900 6.500 7.100.8-5.300 4.800 1.500 7L12 17.500 5.800 21l1.500-6.900L2 9.300l7.100-.8z',
    'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
];
export const Seal: React.FC<{ readonly seat: number; readonly className?: string }> = ({ seat, className }) => (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d={SEALS[seat % SEALS.length]} fill="currentColor" stroke="#0a0709" strokeWidth="1.600" strokeLinejoin="round" />
    </svg>
);
