import { RegisterForm } from '../../components/auth/RegisterForm';

export function RegisterPage() {
  return (
    <div className="auth-page">
      <div className="auth-card brutal-card">
        <div style={{ textAlign: 'center', marginBottom: 'var(--brutal-space-8)' }}>
          <h1 className="brutal-h2" style={{ marginBottom: 'var(--brutal-space-2)' }}>Create Account</h1>
          <p className="brutal-text-muted">Join VideoEdit Pro and start your project</p>
        </div>
        <RegisterForm />
      </div>
    </div>
  );
}