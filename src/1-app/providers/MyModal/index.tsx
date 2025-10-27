import type { ComponentType } from 'react';
import { ModalContainer } from '@zh2s/my-modal';

export const withMyModal = (WrappedComponent: ComponentType) => () => (
    <>
        <WrappedComponent />
        <ModalContainer />
    </>
);
