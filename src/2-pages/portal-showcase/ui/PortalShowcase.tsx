import { useCallback, type FC } from 'react';
import { Box, Button, Chip, Paper, Typography, Switch, Stack } from '@mui/material';
import { LightMode, DarkMode } from '@mui/icons-material';
import { toastManager } from '@zh2s/my-toast';
import { useTheme } from '@/6-shared/lib/theme';
import { Tooltip, TooltipPosition } from '@/6-shared/ui/Tooltip';
import { ConfirmDialog, useConfirmDialog } from '@/6-shared/ui/ConfirmDialog';

export const PortalShowcase: FC = () => {
    const { theme, toggleTheme } = useTheme();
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
            <Typography variant="body2" sx={{ mb: 2, opacity: 0.6 }}>
                Демонстрация компонентов, отрисованных через React Portal.
            </Typography>

            {/* ── Переключатель темы ── */}
            <Paper
                elevation={2}
                sx={{
                    p: 2,
                    mb: 4,
                    borderRadius: 3,
                    display: 'inline-flex',
                    alignItems: 'center',
                    background:
                        theme === 'dark'
                            ? 'linear-gradient(135deg, #1e1e2f 0%, #2a2a40 100%)'
                            : 'linear-gradient(135deg, #f0f0fa 0%, #e8e8f0 100%)',
                    transition: 'background 0.3s ease',
                }}
            >
                <Stack direction="row" spacing={1} alignItems="center">
                    <LightMode
                        sx={{
                            fontSize: 20,
                            color: theme === 'light' ? '#f9a825' : '#666',
                            transition: 'color 0.3s ease',
                        }}
                    />
                    <Switch
                        checked={theme === 'dark'}
                        onChange={toggleTheme}
                        size="small"
                        inputProps={{ 'aria-label': 'Переключатель темы' }}
                    />
                    <DarkMode
                        sx={{
                            fontSize: 20,
                            color: theme === 'dark' ? '#90caf9' : '#666',
                            transition: 'color 0.3s ease',
                        }}
                    />
                    <Typography
                        variant="body2"
                        sx={{ ml: 1, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}
                    >
                        {theme}
                    </Typography>
                </Stack>
            </Paper>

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
