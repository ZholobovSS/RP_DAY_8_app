import type { ComponentType } from 'react';
import { ToastContainer } from '@zh2s/my-toast';

export const withMyToast = (WrappedComponent: ComponentType) => () => (
    <>
        <WrappedComponent />
        <ToastContainer />
    </>
);
