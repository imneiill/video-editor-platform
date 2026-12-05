import { LoginForm } from '../../components/auth/LoginForm';

export function LoginPage() {
  return (
    <div className="auth-page">
      <div className="auth-card brutal-card">
        <div style={{ textAlign: 'center', marginBottom: 'var(--brutal-space-8)' }}>
          <h1 className="brutal-h2" style={{ marginBottom: 'var(--brutal-space-2)' }}>Welcome Back</h1>
          <p className="brutal-text-muted">Sign in to your VideoEdit Pro account</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}