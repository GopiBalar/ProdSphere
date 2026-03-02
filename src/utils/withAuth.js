import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { protectedRoutes } from './protectedRoutes';

export default function withAuth(Component) {
  return function AuthWrapper(props) {
    const { data: session, status } = useSession();
    const router = useRouter();

    const isProtected = protectedRoutes.includes(router.pathname);

    useEffect(() => {
      if (status === 'loading') return;
      if (isProtected && !session) {
        router.push('/login');
        return;
      }

      if (session) {
        if (router.pathname === '/login') {
          if (session.user.adminMode) {
            router.push('/dashboard');
          } else {
            router.push('/');
          }
        }

        if (router.pathname === '/' && session.user.adminMode) {
          router.push('/dashboard');
        }
      }
    }, [session, status, isProtected, router]);

    return <Component {...props} />;
  };
}
