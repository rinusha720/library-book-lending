import { type FormEvent, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { StatusBanner } from '../components/StatusBanner';
import { useAuthStore } from '../store/useAuthStore';

interface LocationState {
  from?: string;
}

export function LoginPage() {
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state as LocationState | null;
  const redirectTo = state?.from ?? '/admin';

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = login(username, password);
    if (!result.ok) {
      setError(result.error ?? 'Authentication failed.');
      return;
    }
    setError(null);
    void navigate(redirectTo, { replace: true });
  };

  return (
    <main className="container container--narrow">
      <section className="page-header">
        <h1>Librarian Login</h1>
        <p>
          Simulated client-side session authentication for accessing the Librarian Desk.
        </p>
      </section>

      {error && <StatusBanner variant="error" message={error} />}

      <form className="card form" onSubmit={handleSubmit} noValidate>
        <div className="form__group">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="e.g. librarian"
            autoComplete="username"
            required
          />
        </div>

        <div className="form__group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimum 4 characters"
            autoComplete="current-password"
            required
          />
        </div>

        <button type="submit" className="btn btn--primary">
          Sign In
        </button>
      </form>
    </main>
  );
}