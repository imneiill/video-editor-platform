import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

function Navbar() {
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/packages', label: 'Packages' },
    { path: '/portfolio', label: 'Portfolio' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      background: 'rgba(15, 23, 42, 0.9)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--border)',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '70px' }}>
        <Link to="/" style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary)' }}>
          VideoEdit Pro
        </Link>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              style={{
                color: location.pathname === link.path ? 'var(--primary)' : 'var(--text-muted)',
                fontWeight: location.pathname === link.path ? '600' : '400',
                transition: 'color 0.2s',
              }}
            >
              {link.label}
            </Link>
          ))}
          <a href="#order" className="btn btn-primary">Start Your Project</a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '70px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div className="container">
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h1 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            fontWeight: '800',
            lineHeight: 1.1,
            marginBottom: '1.5rem',
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Professional Video Editing<br/>Made Simple
          </h1>
          <p style={{
            fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
            color: 'var(--text-muted)',
            marginBottom: '2.5rem',
            maxWidth: '600px',
            marginLeft: 'auto',
            marginRight: 'auto',
            lineHeight: 1.7,
          }}>
            From Reels to Wedding Films - Get studio-quality editing without the hassle.
            Transparent pricing, fast delivery, unlimited revisions.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#order" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              Get Started →
            </a>
            <a href="#packages" className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              View Pricing
            </a>
          </div>

          <div style={{ marginTop: '4rem', display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--primary)' }}>500+</div>
              <div style={{ color: 'var(--text-muted)' }}>Projects Delivered</div>
            </div>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--primary)' }}>48h</div>
              <div style={{ color: 'var(--text-muted)' }}>Avg. Turnaround</div>
            </div>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--primary)' }}>99%</div>
              <div style={{ color: 'var(--text-muted)' }}>Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '800px',
        height: '800px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, var(--primary) 0%, transparent 70%)',
        opacity: '0.05',
        pointerEvents: 'none',
      }} />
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
    },
  ];

  return (
    <section id="packages" style={{ padding: '6rem 0', background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '700', marginBottom: '1rem' }}>
            Simple, Transparent Pricing
          </h2>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
            Choose the package that fits your needs. No hidden fees, no surprises.
          </p>
        </div>

        <div className="grid grid-3">
          {packages.map((pkg, i) => (
            <div
              key={i}
              className="card"
              style={{
                position: 'relative',
                border: pkg.popular ? '2px solid var(--primary)' : '1px solid var(--border)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {pkg.popular && (
                <div style={{
                  position: 'absolute',
                  top: '-12px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'var(--primary)',
                  color: 'white',
                  padding: '0.25rem 1rem',
                  borderRadius: '9999px',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                }}>
                  Most Popular
                </div>
              )}
              <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem' }}>
                {pkg.name}
              </h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                {pkg.shortDesc}
              </p>
              <div style={{ marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--primary)' }}>
                  {pkg.price}
                </span>
              </div>
              <ul style={{ listStyle: 'none', marginBottom: '2rem', flex: 1 }}>
                {pkg.features.map((feature, j) => (
                  <li key={j} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.5rem 0',
                    color: 'var(--text)',
                  }}>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" style={{ color: 'var(--success)', flexShrink: 0 }}>
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="btn" style={{
                width: '100%',
                background: pkg.popular ? 'var(--primary)' : 'var(--bg-card)',
                color: pkg.popular ? 'white' : 'var(--text)',
                border: pkg.popular ? 'none' : '1px solid var(--border)',
              }}>
                Select {pkg.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  const items = [
    { category: 'Reels', title: 'Fashion Brand Campaign', client: 'StyleCo' },
    { category: 'YouTube', title: 'Tech Review Series', client: 'TechTalk' },
    { category: 'Wedding', title: 'Sarah & Mike Wedding', client: 'Private' },
    { category: 'Corporate', title: 'Product Launch Video', client: 'InnovateInc' },
    { category: 'Music Video', title: 'Indie Artist Debut', client: 'Luna Waves' },
    { category: 'Social Media', title: 'Restaurant Promo Series', client: 'Bistro Local' },
  ];

  return (
    <section id="portfolio" style={{ padding: '6rem 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '700', marginBottom: '1rem' }}>
            Our Work
          </h2>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
            A glimpse of projects we've brought to life for creators and brands.
          </p>
        </div>

        <div className="grid grid-3">
          {items.map((item, i) => (
            <div key={i} className="card" style={{
              aspectRatio: '16/9',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              background: `linear-gradient(135deg, var(--bg-card) 0%, var(--bg-secondary) 100%)`,
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.8) 100%)',
              }} />
              <div style={{ position: 'relative', zIndex: 1, padding: '1.5rem' }}>
                <span style={{
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  color: 'var(--primary)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}>
                  {item.category}
                </span>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginTop: '0.5rem' }}>
                  {item.title}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Client: {item.client}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <button className="btn btn-secondary" style={{ padding: '1rem 2rem' }}>
            View All Projects →
          </button>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" style={{ padding: '6rem 0', background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="grid grid-2" style={{ alignItems: 'center', gap: '4rem' }}>
          <div>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '700', marginBottom: '1.5rem' }}>
              Why Choose VideoEdit Pro?
            </h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: 1.8 }}>
              We're a team of passionate video editors who believe great editing shouldn't be complicated or expensive.
              Our streamlined process means you get professional results without the back-and-forth.
            </p>
            <ul style={{ listStyle: 'none' }}>
              {[
                'Dedicated editor assigned to your project',
                'Clear timeline with milestone updates',
                'Secure file sharing via Google Drive',
                'Unlimited revisions on select packages',
                'Money-back guarantee if not satisfied',
              ].map((item, i) => (
                <li key={i} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '0.75rem 0',
                  fontSize: '1.1rem',
                }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--success)', flexShrink: 0 }}>
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="card" style={{ minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎬</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Ready to Start?</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                Join 500+ happy clients who trust us with their video editing needs.
              </p>
              <a href="#order" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                Get a Quote
              </a>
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
    <section id="contact" style={{ padding: '6rem 0' }}>
      <div className="container">
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '700', marginBottom: '1rem' }}>
              Start Your Project
            </h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>
              Tell us about your project and we'll get back to you within 24 hours.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="grid grid-2">
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                  Name *
                </label>
                <input
                  type="text"
                  className="input"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                  Email *
                </label>
                <input
                  type="email"
                  className="input"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                Project Type *
              </label>
              <select
                className="input"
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
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                Project Details *
              </label>
              <textarea
                className="input"
                rows={5}
                placeholder="Describe your project: style references, duration, deadline, special requirements..."
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ padding: '1rem', fontSize: '1.1rem' }}>
              {submitted ? 'Sent! ✓' : 'Submit Request'}
            </button>
            {submitted && (
              <p style={{ color: 'var(--success)', textAlign: 'center', margin: 0 }}>
                Thanks! We'll review your project and get back to you soon.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{
      padding: '3rem 0',
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border)',
    }}>
      <div className="container">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', textAlign: 'center' }}>
          <Link to="/" style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary)' }}>
            VideoEdit Pro
          </Link>
          <p style={{ color: 'var(--text-muted)', maxWidth: '500px' }}>
            Professional video editing made simple. Transparent pricing, fast delivery, unlimited revisions.
          </p>
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link to="/packages" style={{ color: 'var(--text-muted)' }}>Packages</Link>
            <Link to="/portfolio" style={{ color: 'var(--text-muted)' }}>Portfolio</Link>
            <Link to="/about" style={{ color: 'var(--text-muted)' }}>About</Link>
            <Link to="/contact" style={{ color: 'var(--text-muted)' }}>Contact</Link>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            © 2024 VideoEdit Pro. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <Packages />
        <Portfolio />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;