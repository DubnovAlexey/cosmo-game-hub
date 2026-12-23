// [EN] FILE: games/rent/components/Sheet.tsx — a window over the table: the deed of a square, the rules, the menu. On a
//      computer it stands in the middle, on a phone it comes up from the bottom, under the thumb. Escape and a press
//      beside it close it; the keyboard goes into the window and comes back to where it was.
// [RU] ФАЙЛ: окно поверх стола: карточка клетки, правила, меню. На компьютере стоит посередине, на телефоне
//      поднимается снизу, под большой палец. Escape и нажатие рядом закрывают его; клавиатура переходит в окно и
//      возвращается туда, где была.
import React, { useEffect, useRef } from 'react';
import styles from './Rent.module.css';

interface SheetProps {
    readonly label: string;
    /** [EN] null — the window cannot be closed: there is nothing behind it yet. [RU] null — окно нельзя закрыть: за ним пока ничего нет. */
    readonly onClose: (() => void) | null;
    readonly className?: string;
    readonly children: React.ReactNode;
}

const FOCUSABLE = 'button:not(:disabled), select, input, a[href], [tabindex="0"]';

export const Sheet: React.FC<SheetProps> = ({ label, onClose, className = '', children }) => {
    const box = useRef<HTMLDivElement>(null);
    const close = useRef(onClose);
    close.current = onClose;
    useEffect(() => {
        const before = document.activeElement;
        box.current?.focus({ preventScroll: true });
        const onKey = (event: KeyboardEvent) => {
            // [EN] Only the window on top answers; a hero's card opened inside it closes first. [RU] Отвечает только верхнее окно; раскрытая в нём карточка героя закрывается первой.
            const windows = document.querySelectorAll('[role="dialog"][aria-modal="true"]');
            if (windows[windows.length - 1] !== box.current) return;
            if (event.key === 'Escape' && box.current?.querySelector('[role="dialog"]')) return;
            if (event.key === 'Escape') { close.current?.(); return; }
            if (event.key !== 'Tab' || !box.current) return;
            const inside = [...box.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
            if (inside.length === 0) return;
            const first = inside[0];
            const last = inside[inside.length - 1];
            const at = document.activeElement;
            if (event.shiftKey && (at === first || at === box.current)) { event.preventDefault(); last.focus(); }
            else if (!event.shiftKey && at === last) { event.preventDefault(); first.focus(); }
        };
        window.addEventListener('keydown', onKey);
        return () => {
            window.removeEventListener('keydown', onKey);
            if (before instanceof HTMLElement && before.isConnected) before.focus({ preventScroll: true });
        };
    }, []);
    return (
        <div className={styles.backdrop} onPointerDown={event => { if (event.target === event.currentTarget) onClose?.(); }}>
            <div ref={box} className={`${styles.sheet} ${className}`} role="dialog" aria-modal="true" aria-label={label} tabIndex={-1}>{children}</div>
        </div>
    );
};
