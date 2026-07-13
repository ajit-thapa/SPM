import { useAuth } from '../context/AuthContext';
import { AuthPage } from '../pages/AuthPage';
export function AuthGate({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="screen-center"><div className="loading-card">Loading workspace…</div></div>;
  if (!user) return <AuthPage />;
  return <>{children}</>;
}
