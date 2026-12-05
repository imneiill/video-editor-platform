import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export function RegisterForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { register, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    setLoading(true);

    try {
      await register(formData.email, formData.password, formData.name);
      navigate('/dashboard', { replace: true });
    } catch (err: unknown) {
      const error = err as { code?: string; message?: string };
      switch (error.code) {
        case 'auth/email-already-in-use':
          setError('An account with this email already exists');
          break;
        case 'auth/invalid-email':
          setError('Invalid email address');
          break;
        case 'auth/weak-password':
          setError('Password is too weak');
          break;
        default:
          setError(error.message || 'Registration failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      await loginWithGoogle();
      navigate('/dashboard', { replace: true });
    } catch (err: unknown) {
      const error = err as { code?: string; message?: string };
      if (error.code === 'auth/popup-closed-by-user') return;
      setError(error.message || 'Google registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      {error && (
        <div className="brutal-alert brutal-alert--red" style={{ marginBottom: 'var(--brutal-space-4)' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{ flexShrink: 0, marginTop: '2px' }}>
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" />
            <line x1="9" y1="9" x2="15" y2="15" />
          </svg>
          <span>{error}</span>
        </div>
      )}

      <div>
        <label className="brutal-label" htmlFor="reg-name">Full Name *</label>
        <input
          type="text"
          id="reg-name"
          name="name"
          className="brutal-input"
          placeholder="John Doe"
          value={formData.name}
          onChange={handleChange}
          required
          autoComplete="name"
          disabled={loading}
        />
      </div>

      <div>
        <label className="brutal-label" htmlFor="reg-email">Email *</label>
        <input
          type="email"
          id="reg-email"
          name="email"
          className="brutal-input"
          placeholder="your@email.com"
          value={formData.email}
          onChange={handleChange}
          required
          autoComplete="email"
          disabled={loading}
        />
      </div>

      <div style={{ position: 'relative' }}>
        <label className="brutal-label" htmlFor="reg-password">Password *</label>
        <input
          type={showPassword ? 'text' : 'password'}
          id="reg-password"
          name="password"
          className="brutal-input"
          placeholder="••••••••"
          value={formData.password}
          onChange={handleChange}
          required
          autoComplete="new-password"
          disabled={loading}
          style={{ paddingRight: '50px' }}
          minLength={8}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          style={{
            position: 'absolute',
            right: 'var(--brutal-space-3)',
            top: 'calc(100% + var(--brutal-space-2))',
            padding: 'var(--brutal-space-1) var(--brutal-space-2)',
            fontSize: 'var(--brutal-text-xs)',
            color: 'var(--brutal-text-muted)',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          {showPassword ? 'Hide' : 'Show'}
        </button>
      </div>

      <div>
        <label className="brutal-label" htmlFor="reg-confirm">Confirm Password *</label>
        <input
          type={showPassword ? 'text' : 'password'}
          id="reg-confirm"
          name="confirmPassword"
          className="brutal-input"
          placeholder="••••••••"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
          autoComplete="new-password"
          disabled={loading}
        />
      </div>

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--brutal-space-2)' }}>
        <input
          type="checkbox"
          id="terms"
          required
          style={{
            width: '18px',
            height: '18px',
            accentColor: 'var(--brutal-primary)',
            marginTop: '2px',
            flexShrink: 0,
          }}
        />
        <label htmlFor="terms" style={{ fontSize: 'var(--brutal-text-sm)', lineHeight: 'var(--brutal-leading-relaxed)' }}>
          I agree to the <Link to="/terms" style={{ textDecoration: 'underline' }}>Terms of Service</Link> and <Link to="/privacy" style={{ textDecoration: 'underline' }}>Privacy Policy</Link>
        </label>
      </div>

      <button
        type="submit"
        className="brutal-btn brutal-btn--primary brutal-btn--block brutal-btn--lg"
        disabled={loading}
        style={{ marginTop: 'var(--brutal-space-2)' }}
      >
        {loading ? 'Creating account...' : 'Create Account'}
      </button>

      <div className="auth-divider">
        <span>or continue with</span>
      </div>

      <button
        type="button"
        onClick={handleGoogleLogin}
        className="social-btn"
        disabled={loading}
      >
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
        <span>Continue with Google</span>
      </button>

      <div className="auth-footer">
        Already have an account? <Link to="/login">Sign in</Link>
      </div>
    </form>
  );
}