import { Button, Typography, Box, Paper, Chip } from '@mui/material';
import { useCallback, useRef, useState, type FC } from 'react';

import styles from './styles.module.scss';
import { toast } from 'react-toastify';
import { toastManager } from '@zh2s/my-toast';
import { Modal } from '@zh2s/my-modal';
import { Tooltip, TooltipPosition } from '@/6-shared/ui/Tooltip';
import { ConfirmDialog, useConfirmDialog } from '@/6-shared/ui/ConfirmDialog';

/** Максимальное кол-во записей в лог-окне */
const MAX_LOG_ENTRIES = 20;

interface LogEntry {
    id: number;
    text: string;
    type: 'click' | 'hover';
}

export const Main: FC = () => {
    const reactToastifyHandler = () => {
        toast.success('reactToastifyHandler');
    };

    const myToasHandler = (type: 'success' | 'error') => {
        toastManager.notify({ type, title: 'Hello world' });
    };

    const [isModalOpen, setIsModalOpen] = useState(false);

    const closeModalHandler = useCallback(() => {
        setIsModalOpen(false);
    }, []);

    // ─── ConfirmDialog (Promise-based) ─────────────────────
    const { dialogState, showConfirmDialog, handleResolve } = useConfirmDialog();

    const handleDelete = useCallback(async () => {
        const confirmed = await showConfirmDialog({
            title: 'Удалить элемент?',
            description: 'Это действие необратимо.',
        });

        if (confirmed) {
            toastManager.notify({ type: 'success', title: 'Элемент удалён' });
        } else {
            toastManager.notify({ type: 'error', title: 'Удаление отменено' });
        }
    }, [showConfirmDialog]);

    // ─── Event bubbling demo ───────────────────────────────
    const [eventLog, setEventLog] = useState<LogEntry[]>([]);
    const idRef = useRef(0);

    const log = useCallback((text: string, type: LogEntry['type']) => {
        setEventLog((prev) => {
            const next: LogEntry = { id: ++idRef.current, text, type };
            return [next, ...prev].slice(0, MAX_LOG_ENTRIES);
        });
    }, []);

    const clearLog = useCallback(() => {
        setEventLog([]);
        idRef.current = 0;
    }, []);

    return (
        <div className={styles.wr}>
            <Typography sx={{ mb: 4 }}>Main page</Typography>

            <Tooltip body="Вызвать уведомление React Toastify" position={TooltipPosition.TOP}>
                <Button variant="contained" sx={{ mr: 2 }} onClick={reactToastifyHandler}>
                    React Toastify
                </Button>
            </Tooltip>

            <Button variant="contained" sx={{ mr: 2 }} color="success" onClick={() => myToasHandler('success')}>
                My Toast
            </Button>

            <Button variant="contained" sx={{ mr: 2 }} color="error" onClick={() => myToasHandler('error')}>
                My Toast
            </Button>

            <Button variant="contained" sx={{ mr: 2 }} color="warning" onClick={() => setIsModalOpen(true)}>
                My Modal
            </Button>

            <Button variant="contained" sx={{ mr: 2 }} color="error" onClick={handleDelete}>
                Удалить
            </Button>

            <Modal
                isOpen={isModalOpen}
                title="Title for modal"
                body={
                    <Button variant="contained" sx={{ mr: 2 }} color="error" onClick={() => myToasHandler('error')}>
                        My Toast
                    </Button>
                }
                closeHandler={closeModalHandler}
            />

            {/* ── Демо: Проверка всплытия событий через Tooltip ── */}
            <Paper
                elevation={3}
                sx={{
                    mt: 6,
                    p: 3,
                    borderRadius: 3,
                    background: 'linear-gradient(135deg, #1e1e2f 0%, #2a2a40 100%)',
                    color: '#e0e0e0',
                }}
            >
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
                    🧪 Тест всплытия событий (Event Bubbling)
                </Typography>

                <Typography variant="body2" sx={{ mb: 3, opacity: 0.7 }}>
                    Кликни по кнопкам и наведи курсор — в логе должны появляться события от <b>дочерних</b> и{' '}
                    <b>родительских</b> элементов.
                </Typography>

                {/* Родительский контейнер с обработчиками */}
                <Box
                    id="bubbling-parent"
                    onClick={() => log('🟦 Parent onClick — клик всплыл до родителя', 'click')}
                    onMouseEnter={() => log('🟦 Parent onMouseEnter', 'hover')}
                    onMouseLeave={() => log('🟦 Parent onMouseLeave', 'hover')}
                    sx={{
                        p: 3,
                        mb: 2,
                        border: '2px dashed rgba(100, 140, 255, 0.5)',
                        borderRadius: 2,
                        position: 'relative',
                        display: 'flex',
                        gap: 2,
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        '&:hover': { borderColor: 'rgba(100, 140, 255, 0.9)' },
                    }}
                >
                    <Chip label="Parent (onClick + onMouseEnter/Leave)" size="small" sx={{ mb: 1 }} />

                    {/* Кнопка ВНУТРИ Tooltip */}
                    <Tooltip body="Тултип для кнопки внутри родителя" position={TooltipPosition.TOP}>
                        <Button
                            id="tooltip-child-btn"
                            variant="contained"
                            color="primary"
                            onClick={() => log('🟢 Tooltip-child Button onClick', 'click')}
                        >
                            Кнопка в Tooltip
                        </Button>
                    </Tooltip>

                    {/* Кнопка БЕЗ Tooltip — для сравнения */}
                    <Button
                        id="plain-child-btn"
                        variant="outlined"
                        color="secondary"
                        onClick={() => log('🟡 Plain Button onClick (без Tooltip)', 'click')}
                    >
                        Кнопка без Tooltip
                    </Button>
                </Box>

                {/* Лог событий */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="subtitle2">📋 Лог событий</Typography>
                    <Button size="small" variant="text" color="inherit" onClick={clearLog}>
                        Очистить
                    </Button>
                </Box>

                <Box
                    id="event-log"
                    sx={{
                        maxHeight: 220,
                        overflowY: 'auto',
                        p: 1.5,
                        borderRadius: 1,
                        backgroundColor: 'rgba(0,0,0,0.3)',
                        fontFamily: '"JetBrains Mono", "Fira Code", monospace',
                        fontSize: 12,
                        lineHeight: 1.8,
                    }}
                >
                    {eventLog.length === 0 && (
                        <Typography variant="caption" sx={{ opacity: 0.4 }}>
                            Пока нет событий…
                        </Typography>
                    )}
                    {eventLog.map((entry) => (
                        <Box
                            key={entry.id}
                            sx={{
                                color: entry.type === 'click' ? '#81c784' : '#64b5f6',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            <span style={{ opacity: 0.4, marginRight: 8 }}>#{entry.id}</span>
                            {entry.text}
                        </Box>
                    ))}
                </Box>
            </Paper>

            <ConfirmDialog
                title={dialogState.title}
                description={dialogState.description}
                isOpen={dialogState.isOpen}
                onResolve={handleResolve}
            />
        </div>
    );
};
