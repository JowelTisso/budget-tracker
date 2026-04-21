import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

export default function AuthPage() {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const fn = mode === 'login' ? signIn : signUp;
    const { error: err } = await fn(email, password);
    if (err) setError(err.message);
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg">
      <div className="w-90 bg-surface border border-hair rounded-3xl p-8">
        <div className="mb-6">
          <div className="flex items-center gap-2.5 mb-1">
            <div className="w-8 h-8 rounded-lg bg-indigo flex items-center justify-center text-white font-bold text-sm">P</div>
            <span className="font-bold text-base">Pots</span>
          </div>
          <h2 className="m-0 text-3xl font-bold">
            {mode === 'login' ? 'Sign in' : 'Create account'}
          </h2>
        </div>

        <form onSubmit={submit} className="flex flex-col gap-3">
          <div className="field">
            <label>Email</label>
            <input
              className="input"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              autoFocus
            />
          </div>
          <div className="field">
            <label>Password</label>
            <input
              className="input"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>

          {error && (
            <div className="text-sm text-danger py-2">
              {error}
            </div>
          )}

          <button
            className="btn primary justify-center mt-1"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}
          </button>
        </form>

        <div className="mt-4 text-center text-sm text-muted">
          {mode === 'login' ? (
            <>No account? <button className="btn ghost px-1 text-sm" onClick={() => setMode('signup')}>Sign up</button></>
          ) : (
            <>Have an account? <button className="btn ghost px-1 text-sm" onClick={() => setMode('login')}>Sign in</button></>
          )}
        </div>
      </div>
    </div>
  );
}
