import { useCallback, type FC } from 'react';
import { Box, Button, Chip, Paper, Typography } from '@mui/material';
import { toastManager } from '@zh2s/my-toast';
import { Tooltip, TooltipPosition } from '@/6-shared/ui/Tooltip';
import { ConfirmDialog, useConfirmDialog } from '@/6-shared/ui/ConfirmDialog';

export const PortalShowcase: FC = () => {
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

    return (
        <Box>
            <Typography variant="h4" sx={{ mb: 1, fontWeight: 700 }}>
                🌀 Portal Showcase
            </Typography>
            <Typography variant="body2" sx={{ mb: 4, opacity: 0.6 }}>
                Демонстрация компонентов, отрисованных через React Portal.
            </Typography>

            {/* ── Секция 1: Tooltip ── */}
            <Paper
                elevation={3}
                sx={{
                    p: 3,
                    mb: 4,
                    borderRadius: 3,
                    background: 'linear-gradient(135deg, #1e1e2f 0%, #2a2a40 100%)',
                    color: '#e0e0e0',
                }}
            >
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
                    Tooltip (Portal)
                </Typography>

                <Typography variant="body2" sx={{ mb: 3, opacity: 0.7 }}>
                    Наведите на элементы — тултипы отрисовываются в отдельном DOM-контейнере{' '}
                    <Chip label="#tooltip-root" size="small" sx={{ fontSize: 11 }} /> через <code>createPortal</code>.
                </Typography>

                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                    <Tooltip body="Позиция: сверху" position={TooltipPosition.TOP}>
                        <Button variant="contained" color="primary">
                            Top
                        </Button>
                    </Tooltip>

                    <Tooltip body="Позиция: снизу" position={TooltipPosition.BOTTOM}>
                        <Button variant="contained" color="secondary">
                            Bottom
                        </Button>
                    </Tooltip>

                    <Tooltip body="Позиция: слева" position={TooltipPosition.LEFT}>
                        <Button variant="outlined" color="info">
                            Left
                        </Button>
                    </Tooltip>

                    <Tooltip body="Позиция: справа" position={TooltipPosition.RIGHT}>
                        <Button variant="outlined" color="warning">
                            Right
                        </Button>
                    </Tooltip>
                </Box>
            </Paper>

            {/* ── Секция 2: ConfirmDialog ── */}
            <Paper
                elevation={3}
                sx={{
                    p: 3,
                    borderRadius: 3,
                    background: 'linear-gradient(135deg, #1e1e2f 0%, #2a2a40 100%)',
                    color: '#e0e0e0',
                }}
            >
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
                    ConfirmDialog (Portal + Promise)
                </Typography>

                <Typography variant="body2" sx={{ mb: 3, opacity: 0.7 }}>
                    Диалог подтверждения рендерится в{' '}
                    <Chip label="#confirm-dialog-root" size="small" sx={{ fontSize: 11 }} />. Результат возвращается
                    через <code>Promise&lt;boolean&gt;</code>.
                </Typography>

                <Tooltip body="Откроется диалог подтверждения удаления" position={TooltipPosition.TOP}>
                    <Button variant="contained" color="error" onClick={handleDelete}>
                        Удалить
                    </Button>
                </Tooltip>
            </Paper>

            <ConfirmDialog
                title={dialogState.title}
                description={dialogState.description}
                isOpen={dialogState.isOpen}
                onResolve={handleResolve}
            />
        </Box>
    );
};
