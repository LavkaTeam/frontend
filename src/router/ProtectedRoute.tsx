import { Navigate, useLocation } from 'react-router-dom';
import { Loader } from '@/components/ui/Loader';
import { AccessDenied } from '@/components/AccessDenied/AccessDenied';
import { useUser } from '@/hooks/useUser';
import { isDemoMode } from '@/features/demo/config';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: string[];
}

export const ProtectedRoute = ({
  children,
  allowedRoles = [],
}: ProtectedRouteProps) => {
  const { data: user, isLoading } = useUser();
  const location = useLocation();

  if (isLoading) return <Loader />;
  if (!user) {
    return (
      <Navigate
        // The demo has no login form: its entrance is where a visitor without a
        // session (or with a dead one) starts.
        to={isDemoMode ? '/demo' : '/login'}
        replace
        state={{ from: `${location.pathname}${location.search}` }}
      />
    );
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    // The admin has no buyer/seller cabinet; send them to their own.
    if (user.role === 'ADMIN') return <Navigate to='/admin' replace />;

    return <AccessDenied />;
  }

  return <>{children}</>;
};
