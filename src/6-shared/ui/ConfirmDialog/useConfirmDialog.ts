import { useState, useRef, useCallback } from 'react';

export interface ConfirmDialogOptions {
    title: string;
    description?: string;
}

export interface ConfirmDialogState extends ConfirmDialogOptions {
    isOpen: boolean;
}

/**
 * Хук для управления ConfirmDialog.
 *
 * Возвращает:
 * - `dialogState`  — пропсы для `<ConfirmDialog />`
 * - `showConfirmDialog` — функция, открывающая диалог и возвращающая `Promise<boolean>`
 * - `handleResolve`     — коллбэк, который нужно передать в `<ConfirmDialog onResolve={…} />`
 */
export function useConfirmDialog() {
    const [state, setState] = useState<ConfirmDialogState>({
        isOpen: false,
        title: '',
        description: '',
    });

    /** Ссылка на resolve текущего промиса */
    const resolveRef = useRef<((value: boolean) => void) | null>(null);

    const showConfirmDialog = useCallback((options: ConfirmDialogOptions): Promise<boolean> => {
        return new Promise<boolean>((resolve) => {
            resolveRef.current = resolve;
            setState({ ...options, isOpen: true });
        });
    }, []);

    const handleResolve = useCallback((value: boolean) => {
        setState((prev) => ({ ...prev, isOpen: false }));
        resolveRef.current?.(value);
        resolveRef.current = null;
    }, []);

    return {
        dialogState: state,
        showConfirmDialog,
        handleResolve,
    } as const;
}
