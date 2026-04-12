import { compose } from '@/6-shared/lib/compose';
import { withThemeContext } from './Theme';
import { withTheme } from './MUI';
import { withToastify } from './Toastify';
import { withReactDayPicker } from './ReactDayPicker';
import { withTanStackQuery } from './TanStackQuery';
import { withAuthProvider } from './Auth';
import { withMyToast } from './MyToast';
import { withMyModal } from './MyModal';

export const withProviders = compose(
    withThemeContext,
    withAuthProvider,
    withTheme,
    withMyToast,
    withMyModal,
    withToastify,
    withTanStackQuery,
    withReactDayPicker,
);
