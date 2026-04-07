import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

export default function Login() {
  const { signIn, session, loading } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (loading) return null;
  if (session) return <Navigate to="/admin" replace />;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    setBusy(true);
    try {
      await signIn(email, password);
      nav('/admin');
    } catch (e: any) {
      setErr(e.message || 'Login failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="frame min-h-[calc(100vh-2rem)] grid place-items-center">
      <form onSubmit={onSubmit} className="w-full max-w-md border border-ink p-8">
        <div className="label mb-2">[ ADMIN ] — LOGIN</div>
        <h1 className="font-sans font-light text-4xl tracking-tightest mb-6">Sign in</h1>

        <label className="label block mt-4">EMAIL</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border-b border-ink bg-transparent py-2 font-mono text-sm outline-none focus:border-accent"
        />

        <label className="label block mt-6">PASSWORD</label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border-b border-ink bg-transparent py-2 font-mono text-sm outline-none focus:border-accent"
        />

        {err && (
          <div className="mt-4 font-mono text-[11px] uppercase text-accent border border-accent px-3 py-2">
            {err}
          </div>
        )}

        <button
          type="submit"
          disabled={busy}
          className="mt-8 w-full border border-ink px-4 py-3 font-mono text-xs uppercase tracking-[0.06em] hover:bg-ink hover:text-bg disabled:opacity-50"
        >
          {busy ? 'SIGNING IN…' : 'SIGN IN →'}
        </button>
      </form>
    </div>
  );
}
