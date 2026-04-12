import { Button, Typography } from '@mui/material';
import { useCallback, useState, type FC } from 'react';

import styles from './styles.module.scss';
import { toast } from 'react-toastify';
import { toastManager } from '@zh2s/my-toast';
import { Modal } from '@zh2s/my-modal';
import { Tooltip, TooltipPosition } from '@/6-shared/ui/Tooltip';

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
        </div>
    );
};
