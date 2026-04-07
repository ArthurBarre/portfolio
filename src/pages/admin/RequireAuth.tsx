import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

export default function RequireAuth() {
  const { session, loading } = useAuth();
  if (loading) {
    return <div className="p-8 font-mono text-xs uppercase">Loading…</div>;
  }
  if (!session) return <Navigate to="/admin/login" replace />;
  return <Outlet />;
}
