import { useState, useRef, useCallback, type FC, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useTheme } from '@/6-shared/lib/theme';
import { TooltipPosition } from './TooltipPosition';
import { getTooltipContainer } from './utils';
import styles from './Tooltip.module.scss';

const GAP = 8;

interface IProps {
    /** Позиция тултипа относительно триггера */
    position?: TooltipPosition;
    /** Содержимое тултипа */
    body: ReactNode;
    /** Элемент, при наведении на который появляется тултип */
    children: ReactNode;
}

function calcCoords(
    triggerRect: DOMRect,
    tooltipRect: DOMRect,
    position: TooltipPosition,
): { top: number; left: number } {
    switch (position) {
        case TooltipPosition.TOP:
            return {
                top: triggerRect.top + window.scrollY - tooltipRect.height - GAP,
                left: triggerRect.left + window.scrollX + (triggerRect.width - tooltipRect.width) / 2,
            };
        case TooltipPosition.BOTTOM:
            return {
                top: triggerRect.bottom + window.scrollY + GAP,
                left: triggerRect.left + window.scrollX + (triggerRect.width - tooltipRect.width) / 2,
            };
        case TooltipPosition.LEFT:
            return {
                top: triggerRect.top + window.scrollY + (triggerRect.height - tooltipRect.height) / 2,
                left: triggerRect.left + window.scrollX - tooltipRect.width - GAP,
            };
        case TooltipPosition.RIGHT:
            return {
                top: triggerRect.top + window.scrollY + (triggerRect.height - tooltipRect.height) / 2,
                left: triggerRect.right + window.scrollX + GAP,
            };
        default:
            return { top: 0, left: 0 };
    }
}

export const Tooltip: FC<IProps> = ({ position = TooltipPosition.TOP, body, children }) => {
    const { theme } = useTheme();
    const [isVisible, setIsVisible] = useState(false);
    const [coords, setCoords] = useState({ top: 0, left: 0 });

    const triggerRef = useRef<HTMLSpanElement>(null);
    const tooltipRef = useRef<HTMLDivElement>(null);

    const showTooltip = useCallback(() => {
        setIsVisible(true);

        // Расчёт координат происходит после рендера тултипа,
        // чтобы можно было измерить его размеры
        requestAnimationFrame(() => {
            const triggerEl = triggerRef.current;
            const tooltipEl = tooltipRef.current;

            if (!triggerEl || !tooltipEl) return;

            const triggerRect = triggerEl.getBoundingClientRect();
            const tooltipRect = tooltipEl.getBoundingClientRect();

            setCoords(calcCoords(triggerRect, tooltipRect, position));
        });
    }, [position]);

    const hideTooltip = useCallback(() => {
        setIsVisible(false);
    }, []);

    const container = getTooltipContainer();

    const tooltipClassName = [
        styles.tooltip,
        isVisible && styles.tooltip_visible,
        styles[`tooltip_${position}`],
        styles[`tooltip_${theme}`],
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <>
            <span ref={triggerRef} className={styles.trigger} onMouseEnter={showTooltip} onMouseLeave={hideTooltip}>
                {children}
            </span>

            {container &&
                createPortal(
                    <div
                        ref={tooltipRef}
                        className={tooltipClassName}
                        style={{ top: coords.top, left: coords.left }}
                        role="tooltip"
                    >
                        {body}
                    </div>,
                    container,
                )}
        </>
    );
};
