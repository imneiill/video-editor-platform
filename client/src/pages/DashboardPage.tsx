import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export function DashboardPage() {
  const { user, logout, isAdmin } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="brutal-section" style={{ paddingTop: 'calc(70px + var(--brutal-space-20))', minHeight: '100vh' }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--brutal-space-12)', flexWrap: 'wrap', gap: 'var(--brutal-space-4)' }}>
          <div>
            <h1 className="brutal-h2" style={{ marginBottom: 'var(--brutal-space-2)' }}>
              Welcome back, {user?.displayName || 'Creator'}!
            </h1>
            <p className="brutal-text-muted">Manage your projects and account</p>
          </div>
          <button
            onClick={handleLogout}
            className="brutal-btn brutal-btn--secondary"
          >
            Logout
          </button>
        </div>

        {/* Admin Badge */}
        {isAdmin && (
          <div className="brutal-alert brutal-alert--pink" style={{ marginBottom: 'var(--brutal-space-8)', display: 'inline-flex' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{ flexShrink: 0, marginTop: '2px' }}>
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span style={{ marginLeft: 'var(--brutal-space-2)' }}>Admin Access Enabled</span>
          </div>
        )}

        {/* Stats Cards */}
        <div className="brutal-grid brutal-grid-4" style={{ marginBottom: 'var(--brutal-space-16)' }}>
          <div className="brutal-card brutal-card--blue brutal-animate-in">
            <div style={{ fontSize: 'var(--brutal-text-sm)', color: 'var(--brutal-text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 'var(--brutal-space-2)' }}>Active Orders</div>
            <div className="stat-number" style={{ color: 'var(--brutal-blue-500)' }}>3</div>
          </div>
          <div className="brutal-card brutal-card--green brutal-animate-in brutal-animate-in-delay-1">
            <div style={{ fontSize: 'var(--brutal-text-sm)', color: 'var(--brutal-text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 'var(--brutal-space-2)' }}>Completed</div>
            <div className="stat-number" style={{ color: 'var(--brutal-green-500)' }}>12</div>
          </div>
          <div className="brutal-card brutal-card--yellow brutal-animate-in brutal-animate-in-delay-2">
            <div style={{ fontSize: 'var(--brutal-text-sm)', color: 'var(--brutal-text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 'var(--brutal-space-2)' }}>In Progress</div>
            <div className="stat-number" style={{ color: 'var(--brutal-yellow-500)' }}>2</div>
          </div>
          <div className="brutal-card brutal-card--pink brutal-animate-in brutal-animate-in-delay-3">
            <div style={{ fontSize: 'var(--brutal-text-sm)', color: 'var(--brutal-text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 'var(--brutal-space-2)' }}>Total Spent</div>
            <div className="stat-number" style={{ color: 'var(--brutal-pink-500)', fontSize: 'var(--brutal-text-3xl)' }}>₹45,000</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="brutal-card" style={{ marginBottom: 'var(--brutal-space-16)' }}>
          <h2 className="brutal-h4" style={{ marginBottom: 'var(--brutal-space-6)' }}>Quick Actions</h2>
          <div style={{ display: 'flex', gap: 'var(--brutal-space-4)', flexWrap: 'wrap' }}>
            <Link to="/packages" className="brutal-btn brutal-btn--blue">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
              New Project
            </Link>
            <Link to="/portfolio" className="brutal-btn brutal-btn--secondary">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="2" />
                <path d="M8 12l3 3 5-5" />
              </svg>
              Browse Portfolio
            </Link>
            <button className="brutal-btn brutal-btn--outline">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
              Messages
            </button>
            <button className="brutal-btn brutal-btn--outline">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
              Settings
            </button>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="brutal-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--brutal-space-6)' }}>
            <h2 className="brutal-h4" style={{ marginBottom: 0 }}>Recent Orders</h2>
            <Link to="/orders" className="brutal-btn brutal-btn--ghost brutal-btn--sm">View All</Link>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--brutal-text-sm)' }}>
              <thead>
                <tr style={{ borderBottom: 'var(--brutal-border-base) solid var(--brutal-black)' }}>
                  <th style={{ textAlign: 'left', padding: 'var(--brutal-space-3) var(--brutal-space-4)', fontWeight: 'var(--brutal-font-bold)', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--brutal-text-muted)' }}>Order</th>
                  <th style={{ textAlign: 'left', padding: 'var(--brutal-space-3) var(--brutal-space-4)', fontWeight: 'var(--brutal-font-bold)', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--brutal-text-muted)' }}>Package</th>
                  <th style={{ textAlign: 'left', padding: 'var(--brutal-space-3) var(--brutal-space-4)', fontWeight: 'var(--brutal-font-bold)', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--brutal-text-muted)' }}>Status</th>
                  <th style={{ textAlign: 'left', padding: 'var(--brutal-space-3) var(--brutal-space-4)', fontWeight: 'var(--brutal-font-bold)', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--brutal-text-muted)' }}>Date</th>
                  <th style={{ textAlign: 'left', padding: 'var(--brutal-space-3) var(--brutal-space-4)', fontWeight: 'var(--brutal-font-bold)', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--brutal-text-muted)' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { id: 'VE-2024-001234', package: 'Pro YouTube Video', status: 'in_progress', date: 'Dec 1, 2024' },
                  { id: 'VE-2024-001235', package: 'Starter Reel', status: 'review_ready', date: 'Nov 28, 2024' },
                  { id: 'VE-2024-001236', package: 'Wedding Highlight Film', status: 'completed', date: 'Nov 15, 2024' },
                ].map((order) => (
                  <tr key={order.id} style={{ borderBottom: 'var(--brutal-border-thin) solid var(--brutal-border)' }}>
                    <td style={{ padding: 'var(--brutal-space-3) var(--brutal-space-4)', fontFamily: 'var(--brutal-font-mono)', fontWeight: 'var(--brutal-font-bold)' }}>{order.id}</td>
                    <td style={{ padding: 'var(--brutal-space-3) var(--brutal-space-4)' }}>{order.package}</td>
                    <td style={{ padding: 'var(--brutal-space-3) var(--brutal-space-4)' }}>
                      <span className={`brutal-badge ${order.status === 'completed' ? 'brutal-badge--green' : order.status === 'in_progress' ? 'brutal-badge--blue' : 'brutal-badge--yellow'}`}>
                        {order.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td style={{ padding: 'var(--brutal-space-3) var(--brutal-space-4)', color: 'var(--brutal-text-muted)' }}>{order.date}</td>
                    <td style={{ padding: 'var(--brutal-space-3) var(--brutal-space-4)' }}>
                      <button className="brutal-btn brutal-btn--ghost brutal-btn--sm">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* User Info Card */}
        <div className="brutal-card brutal-card--purple" style={{ marginTop: 'var(--brutal-space-16)' }}>
          <h2 className="brutal-h4" style={{ marginBottom: 'var(--brutal-space-6)' }}>Account Information</h2>
          <div className="brutal-grid brutal-grid-2" style={{ gap: 'var(--brutal-space-4)' }}>
            <div>
              <div style={{ fontSize: 'var(--brutal-text-sm)', color: 'var(--brutal-text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 'var(--brutal-space-1)' }}>Email</div>
              <div style={{ fontFamily: 'var(--brutal-font-mono)', fontWeight: 'var(--brutal-font-medium)' }}>{user?.email}</div>
            </div>
            <div>
              <div style={{ fontSize: 'var(--brutal-text-sm)', color: 'var(--brutal-text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 'var(--brutal-space-1)' }}>User ID</div>
              <div style={{ fontFamily: 'var(--brutal-font-mono)', fontWeight: 'var(--brutal-font-medium)', fontSize: 'var(--brutal-text-sm)' }}>{user?.uid}</div>
            </div>
            <div>
              <div style={{ fontSize: 'var(--brutal-text-sm)', color: 'var(--brutal-text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 'var(--brutal-space-1)' }}>Role</div>
              <div>{isAdmin ? <span className="admin-badge">Admin</span> : 'Client'}</div>
            </div>
            <div>
              <div style={{ fontSize: 'var(--brutal-text-sm)', color: 'var(--brutal-text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 'var(--brutal-space-1)' }}>Member Since</div>
              <div style={{ color: 'var(--brutal-text-muted)' }}>{user?.metadata.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString() : 'N/A'}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}