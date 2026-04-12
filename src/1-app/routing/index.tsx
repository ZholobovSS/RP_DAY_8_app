import { Main } from '@/2-pages/Main/ui';
import { createBrowserRouter } from 'react-router';
import { NotFoundPage } from '@/2-pages/NotFound';
import { ProfilePage } from '@/2-pages/Profile';
import { SignUpPage } from '@/2-pages/SignUp';
import { App } from '../App';
import { SignOutPage } from '@/2-pages/SignOut';
import { useContextAuthStrategy } from '@/6-shared/lib/useContextAuthStrategy';
// import { ProtectionWrapper } from '@/6-shared/ui/ProtectionWrapper';
import { SignInPage } from '@/2-pages/SignIn';
import { PortalShowcasePage } from '@/2-pages/portal-showcase';
import { withProtection } from '@zh2s/react-utils';

const ProfilePageWithProtection = withProtection(ProfilePage, useContextAuthStrategy);

export const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                index: true,
                element: <Main />,
            },
            {
                path: 'profile',
                element: <ProfilePageWithProtection />,
            },
            {
                path: 'signUp',
                element: <SignUpPage />,
            },
            {
                path: 'signIn',
                element: <SignInPage />,
            },
            {
                path: 'signOut',
                element: <SignOutPage />,
            },
            {
                path: 'portal-showcase',
                element: <PortalShowcasePage />,
            },
            {
                path: '*',
                element: <NotFoundPage />,
            },
        ],
    },
]);
