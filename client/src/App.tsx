import { BrowserRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { DashboardPage } from './pages/DashboardPage';

function Navbar() {
  const location = useLocation();
  const { user, logout, isAdmin } = useAuth();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/packages', label: 'Packages' },
    { path: '/portfolio', label: 'Portfolio' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];

  const handleLogout = async () => {
    await logout();
  };

  return (
    <nav className="brutal-navbar">
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '70px' }}>
        <Link to="/" className="brutal-logo">
          VideoEdit Pro
        </Link>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className="brutal-nav-link"
              style={{
                color: location.pathname === link.path ? 'var(--brutal-primary)' : 'var(--brutal-text-muted)',
                fontWeight: location.pathname === link.path ? 'var(--brutal-font-bold)' : 'var(--brutal-font-normal)',
              }}
            >
              {link.label}
            </Link>
          ))}
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--brutal-space-4)' }}>
              {isAdmin && (
                <Link to="/admin" className="brutal-btn brutal-btn--purple brutal-btn--sm">
                  Admin
                </Link>
              )}
              <Link to="/dashboard" className="brutal-btn brutal-btn--secondary brutal-btn--sm">
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="brutal-btn brutal-btn--outline brutal-btn--sm"
              >
                Logout
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--brutal-space-3)' }}>
              <Link to="/login" className="brutal-btn brutal-btn--ghost brutal-btn--sm">
                Sign In
              </Link>
              <Link to="/register" className="brutal-btn brutal-btn--primary brutal-btn--sm">
                Get Started
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="auth-loading">
        <div className="auth-loading-spinner" />
      </div>
    );
  }

  return user ? <>{children}</> : <Navigate to="/login" replace />;
}

function PublicOnlyRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="auth-loading">
        <div className="auth-loading-spinner" />
      </div>
    );
  }

  return user ? <Navigate to="/dashboard" replace /> : <>{children}</>;
}

function Hero() {
  return (
    <section className="brutal-hero brutal-bg-mesh--vibrant">
      <div className="container">
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h1 className="brutal-h1 brutal-animate-in" style={{ marginBottom: 'var(--brutal-space-6)' }}>
            Professional Video Editing<br/>Made <span className="hero-gradient">Brutally Simple</span>
          </h1>
          <p className="brutal-animate-in brutal-animate-in-delay-1" style={{
            fontSize: 'var(--brutal-text-xl)',
            color: 'var(--brutal-text-muted)',
            marginBottom: 'var(--brutal-space-10)',
            maxWidth: '600px',
            marginLeft: 'auto',
            marginRight: 'auto',
            lineHeight: 'var(--brutal-leading-relaxed)',
          }}>
            From Reels to Wedding Films — Get studio-quality editing without the hassle.
            Transparent pricing. Fast delivery. Unlimited revisions.
          </p>
          <div className="brutal-animate-in brutal-animate-in-delay-2" style={{ display: 'flex', gap: 'var(--brutal-space-4)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" className="brutal-btn brutal-btn--gradient-hero brutal-btn--xl">
              Get Started →
            </Link>
            <Link to="#packages" className="brutal-btn brutal-btn--secondary brutal-btn--xl">
              View Pricing
            </Link>
          </div>

          <div className="brutal-animate-in brutal-animate-in-delay-3 brutal-stats" style={{ marginTop: 'var(--brutal-space-20)', display: 'flex', justifyContent: 'center', gap: 'var(--brutal-space-16)', flexWrap: 'wrap' }}>
            <div style={{ textAlign: 'center' }}>
              <div className="stat-number" style={{ color: 'var(--brutal-blue-500)' }}>500+</div>
              <div style={{ color: 'var(--brutal-text-muted)', fontSize: 'var(--brutal-text-sm)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Projects Delivered</div>
            </div>
            <div className="brutal-divider" style={{ width: '3px', height: '60px', margin: '0', background: 'var(--brutal-border)' }} />
            <div style={{ textAlign: 'center' }}>
              <div className="stat-number" style={{ color: 'var(--brutal-green-500)' }}>48h</div>
              <div style={{ color: 'var(--brutal-text-muted)', fontSize: 'var(--brutal-text-sm)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Avg. Turnaround</div>
            </div>
            <div className="brutal-divider" style={{ width: '3px', height: '60px', margin: '0', background: 'var(--brutal-border)' }} />
            <div style={{ textAlign: 'center' }}>
              <div className="stat-number" style={{ color: 'var(--brutal-pink-500)' }}>99%</div>
              <div style={{ color: 'var(--brutal-text-muted)', fontSize: 'var(--brutal-text-sm)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Packages() {
  const packages = [
    {
      name: 'Starter Reel',
      price: '₹1,500',
      shortDesc: 'Perfect for single Instagram Reel/TikTok',
      features: [
        'Up to 60 seconds final video',
        'Basic cuts & transitions',
        'Music synchronization',
        'Text overlays & captions',
        'Basic color correction',
        '1 revision included',
        'Delivery in 3 business days',
      ],
      popular: false,
      color: 'blue' as const,
    },
    {
      name: 'Pro YouTube Video',
      price: '₹5,000',
      shortDesc: 'Full YouTube video editing package',
      features: [
        'Up to 10 minutes final video',
        'Professional cuts & pacing',
        'Custom intro/outro animation',
        'B-roll integration',
        'Advanced color grading',
        'Sound design & mixing',
        'Custom thumbnail design',
        '2 revisions included',
        'Delivery in 5 business days',
      ],
      popular: true,
      color: 'pink' as const,
    },
    {
      name: 'Wedding Highlight Film',
      price: '₹15,000',
      shortDesc: 'Cinematic wedding highlight video',
      features: [
        '3-5 minute highlight film',
        'Cinematic storytelling edit',
        'Professional color grading',
        'Licensed music selection',
        'Audio cleanup & vows enhancement',
        'Both 16:9 & 9:16 versions',
        '2 revisions included',
        'Delivery in 10 business days',
      ],
      popular: false,
      color: 'yellow' as const,
    },
  ];

  const colorMap = {
    blue: { card: 'brutal-card--blue', badge: 'brutal-badge--blue', btn: 'brutal-btn--blue' },
    pink: { card: 'brutal-card--pink', badge: 'brutal-badge--pink', btn: 'brutal-btn--pink' },
    yellow: { card: 'brutal-card--yellow', badge: 'brutal-badge--yellow', btn: 'brutal-btn--yellow' },
  };

  return (
    <section id="packages" className="brutal-section brutal-section--alt">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 'var(--brutal-space-16)' }}>
          <h2 className="brutal-h2">Simple, Transparent Pricing</h2>
          <p style={{ fontSize: 'var(--brutal-text-lg)', color: 'var(--brutal-text-muted)', maxWidth: '600px', margin: 'var(--brutal-space-4) auto 0' }}>
            Choose the package that fits your needs. No hidden fees. No surprises.
          </p>
        </div>

        <div className="brutal-grid brutal-grid-3">
          {packages.map((pkg, i) => {
            const colors = colorMap[pkg.color];
            return (
              <article
                key={i}
                className={`brutal-card ${colors.card} brutal-package-card ${pkg.popular ? 'brutal-card--primary' : ''}`}
                style={{
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {pkg.popular && (
                  <span className={`brutal-badge ${colors.badge} badge-popular`} style={{
                    position: 'absolute',
                    top: 'calc(var(--brutal-space-6) * -1)',
                    left: '50%',
                    transform: 'translateX(-50%)',
                  }}>
                  Most Popular
                  </span>
                )}
                <h3 className="brutal-h4" style={{ marginBottom: 'var(--brutal-space-2)' }}>
                  {pkg.name}
                </h3>
                <p className="brutal-text-muted" style={{ marginBottom: 'var(--brutal-space-6)' }}>
                  {pkg.shortDesc}
                </p>
                <div style={{ marginBottom: 'var(--brutal-space-6)' }}>
                  <span className="stat-number" style={{ fontSize: 'var(--brutal-text-4xl)', color: `var(--brutal-${pkg.color}-500)` }}>
                    {pkg.price}
                  </span>
                </div>
                <ul style={{ listStyle: 'none', marginBottom: 'var(--brutal-space-8)', flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--brutal-space-3)' }}>
                  {pkg.features.map((feature, j) => (
                    <li key={j} style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 'var(--brutal-space-3)',
                      padding: 'var(--brutal-space-2) 0',
                      fontSize: 'var(--brutal-text-sm)',
                      lineHeight: 'var(--brutal-leading-relaxed)',
                    }}>
                      <span className="feature-check" aria-hidden="true">
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="4 8 7 11 12 4" />
                        </svg>
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/register"
                  className={`brutal-btn ${colors.btn} brutal-btn--block`}
                  style={{ marginTop: 'auto' }}
                >
                  Select {pkg.name}
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  const items = [
    { category: 'Reels', title: 'Fashion Brand Campaign', client: 'StyleCo', color: 'pink' as const },
    { category: 'YouTube', title: 'Tech Review Series', client: 'TechTalk', color: 'blue' as const },
    { category: 'Wedding', title: 'Sarah &amp; Mike Wedding', client: 'Private', color: 'yellow' as const },
    { category: 'Corporate', title: 'Product Launch Video', client: 'InnovateInc', color: 'green' as const },
    { category: 'Music Video', title: 'Indie Artist Debut', client: 'Luna Waves', color: 'purple' as const },
    { category: 'Social Media', title: 'Restaurant Promo Series', client: 'Bistro Local', color: 'cyan' as const },
  ];

  const colorMap = {
    blue: 'brutal-badge--blue',
    pink: 'brutal-badge--pink',
    yellow: 'brutal-badge--yellow',
    green: 'brutal-badge--green',
    purple: 'brutal-badge--purple',
    cyan: 'brutal-badge--cyan',
  };

  return (
    <section id="portfolio" className="brutal-section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 'var(--brutal-space-16)' }}>
          <h2 className="brutal-h2">Our Work</h2>
          <p style={{ fontSize: 'var(--brutal-text-lg)', color: 'var(--brutal-text-muted)', maxWidth: '600px', margin: 'var(--brutal-space-4) auto 0' }}>
            A glimpse of projects we've brought to life for creators and brands.
          </p>
        </div>

        <div className="brutal-grid brutal-grid-3">
          {items.map((item, i) => (
            <article key={i} className={`portfolio-card brutal-card--${item.color}`}>
              <div className="portfolio-card-content">
                <span className={`brutal-badge ${colorMap[item.color]}`} style={{ marginBottom: 'var(--brutal-space-3)' }}>
                  {item.category}
                </span>
                <h3 className="brutal-h5" style={{ marginBottom: 'var(--brutal-space-2)' }}>
                  {item.title}
                </h3>
                <p style={{ color: 'var(--brutal-text-muted)', fontSize: 'var(--brutal-text-sm)' }}>
                  Client: {item.client}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 'var(--brutal-space-12)' }}>
          <button className="brutal-btn brutal-btn--secondary brutal-btn--lg">
            View All Projects →
          </button>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="brutal-section brutal-section--alt brutal-bg-mesh--cool">
      <div className="container">
        <div className="brutal-grid brutal-grid-2" style={{ alignItems: 'center', gap: 'var(--brutal-space-16)' }}>
          <div>
            <h2 className="brutal-h2">Why Choose VideoEdit Pro?</h2>
            <p style={{ fontSize: 'var(--brutal-text-lg)', color: 'var(--brutal-text-muted)', marginBottom: 'var(--brutal-space-8)', lineHeight: 'var(--brutal-leading-relaxed)' }}>
              We're a team of passionate video editors who believe great editing shouldn't be complicated or expensive.
              Our streamlined process means you get professional results without the back-and-forth.
            </p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--brutal-space-4)' }}>
              {[
                'Dedicated editor assigned to your project',
                'Clear timeline with milestone updates',
                'Secure file sharing via Google Drive',
                'Unlimited revisions on select packages',
                'Money-back guarantee if not satisfied',
              ].map((item, i) => (
                <li key={i} style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 'var(--brutal-space-4)',
                  fontSize: 'var(--brutal-text-lg)',
                  lineHeight: 'var(--brutal-leading-relaxed)',
                }}>
                  <span className="feature-check" style={{ marginTop: '2px' }} aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="brutal-card brutal-card--secondary" style={{ minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ textAlign: 'center', padding: 'var(--brutal-space-8)' }}>
              <div style={{ fontSize: '6rem', marginBottom: 'var(--brutal-space-4)' }}>🎬</div>
              <h3 className="brutal-h3" style={{ marginBottom: 'var(--brutal-space-4)' }}>Ready to Start?</h3>
              <p className="brutal-text-muted" style={{ marginBottom: 'var(--brutal-space-8)', maxWidth: '400px', marginLeft: 'auto', marginRight: 'auto' }}>
                Join 500+ happy clients who trust us with their video editing needs.
              </p>
              <Link to="/register" className="brutal-btn brutal-btn--gradient-hero brutal-btn--xl">
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="brutal-section brutal-bg-mesh--warm">
      <div className="container">
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 'var(--brutal-space-12)' }}>
            <h2 className="brutal-h2">Start Your Project</h2>
            <p className="brutal-text-muted" style={{ fontSize: 'var(--brutal-text-lg)' }}>
              Tell us about your project and we'll get back to you within 24 hours.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="brutal-form brutal-card">
            <div className="brutal-grid brutal-grid-2">
              <div>
                <label className="brutal-label" htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  className="brutal-input"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
              <div>
                <label className="brutal-label" htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  className="brutal-input"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
            </div>
            <div>
              <label className="brutal-label" htmlFor="projectType">Project Type *</label>
              <select
                id="projectType"
                className="brutal-input brutal-select"
                value={formData.projectType}
                onChange={(e) => setFormData({...formData, projectType: e.target.value})}
                required
              >
                <option value="">Select a package</option>
                <option value="reel">Starter Reel (₹1,500)</option>
                <option value="youtube">Pro YouTube Video (₹5,000)</option>
                <option value="wedding">Wedding Highlight Film (₹15,000)</option>
                <option value="corporate">Corporate Video (Custom)</option>
                <option value="other">Other / Custom</option>
              </select>
            </div>
            <div>
              <label className="brutal-label" htmlFor="message">Project Details *</label>
              <textarea
                id="message"
                className="brutal-input brutal-textarea"
                rows={5}
                placeholder="Describe your project: style references, duration, deadline, special requirements..."
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                required
              />
            </div>
            <button type="submit" className="brutal-btn brutal-btn--gradient-primary brutal-btn--block brutal-btn--xl">
              {submitted ? 'Sent! ✓' : 'Submit Request'}
            </button>
            {submitted && (
              <div className="brutal-alert brutal-alert--green" style={{ marginTop: 'var(--brutal-space-4)' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '2px' }}>
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Thanks! We'll review your project and get back to you soon.</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="brutal-footer">
      <div className="container">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--brutal-space-6)', textAlign: 'center' }}>
          <Link to="/" className="brutal-logo" style={{ fontSize: 'var(--brutal-text-3xl)' }}>
            VideoEdit Pro
          </Link>
          <p className="brutal-text-muted" style={{ maxWidth: '500px' }}>
            Professional video editing made simple. Transparent pricing, fast delivery, unlimited revisions.
          </p>
          <div style={{ display: 'flex', gap: 'var(--brutal-space-8)', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link to="/packages" className="brutal-text-muted">Packages</Link>
            <Link to="/portfolio" className="brutal-text-muted">Portfolio</Link>
            <Link to="/about" className="brutal-text-muted">About</Link>
            <Link to="/contact" className="brutal-text-muted">Contact</Link>
          </div>
          <p className="brutal-text-muted" style={{ fontSize: 'var(--brutal-text-sm)' }}>
            © 2024 VideoEdit Pro. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={
        <>
          <Navbar />
          <main>
            <Hero />
            <Packages />
            <Portfolio />
            <About />
            <Contact />
          </main>
          <Footer />
        </>
      } />
      <Route path="/login" element={
        <PublicOnlyRoute>
          <LoginPage />
        </PublicOnlyRoute>
      } />
      <Route path="/register" element={
        <PublicOnlyRoute>
          <RegisterPage />
        </PublicOnlyRoute>
      } />
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <DashboardPage />
        </ProtectedRoute>
      } />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;