import { useEffect, useRef, useCallback, type FC } from 'react';
import { createPortal } from 'react-dom';
import { useTheme } from '@/6-shared/lib/theme';
import styles from './ConfirmDialog.module.scss';

const CONFIRM_ROOT_ID = 'confirm-dialog-root';

const getContainer = () => document.getElementById(CONFIRM_ROOT_ID);

export interface ConfirmDialogProps {
    /** Заголовок диалога */
    title: string;
    /** Описание / подсказка */
    description?: string;
    /** Диалог открыт */
    isOpen: boolean;
    /** Коллбэк с результатом: true — подтвердить, false — отмена */
    onResolve: (value: boolean) => void;
}

export const ConfirmDialog: FC<ConfirmDialogProps> = ({ title, description, isOpen, onResolve }) => {
    const { theme } = useTheme();
    const dialogRef = useRef<HTMLDivElement>(null);

    // --- фокус-трап: при открытии фокусируем кнопку «Отмена» ---
    const cancelBtnRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (isOpen) {
            // Небольшая задержка, чтобы анимация появления отработала
            requestAnimationFrame(() => cancelBtnRef.current?.focus());
        }
    }, [isOpen]);

    // --- закрытие по Escape ---
    const handleKeyDown = useCallback(
        (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onResolve(false);
            }
        },
        [onResolve],
    );

    useEffect(() => {
        if (isOpen) {
            document.addEventListener('keydown', handleKeyDown);
            return () => document.removeEventListener('keydown', handleKeyDown);
        }
    }, [isOpen, handleKeyDown]);

    // --- закрытие по клику на оверлей ---
    const handleOverlayClick = useCallback(
        (e: React.MouseEvent) => {
            if (e.target === e.currentTarget) {
                onResolve(false);
            }
        },
        [onResolve],
    );

    if (!isOpen) return null;

    const container = getContainer();
    if (!container) return null;

    const overlayClassName = [styles.overlay, styles.overlay_visible].join(' ');
    const dialogClassName = [styles.dialog, styles[`dialog_${theme}`]].join(' ');

    return createPortal(
        <div className={overlayClassName} onClick={handleOverlayClick} role="presentation">
            <div
                ref={dialogRef}
                className={dialogClassName}
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="confirm-dialog-title"
                aria-describedby="confirm-dialog-desc"
            >
                <h2 id="confirm-dialog-title" className={styles.title}>
                    {title}
                </h2>
                {description && (
                    <p id="confirm-dialog-desc" className={styles.description}>
                        {description}
                    </p>
                )}
                <div className={styles.actions}>
                    <button
                        ref={cancelBtnRef}
                        type="button"
                        className={`${styles.btn} ${styles.btn_cancel}`}
                        onClick={() => onResolve(false)}
                    >
                        Отмена
                    </button>
                    <button
                        type="button"
                        className={`${styles.btn} ${styles.btn_confirm}`}
                        onClick={() => onResolve(true)}
                    >
                        Подтвердить
                    </button>
                </div>
            </div>
        </div>,
        container,
    );
};
