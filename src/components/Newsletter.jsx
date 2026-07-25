import React, { useState } from 'react';
import { Send, Sparkles, Check } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setJoined(true);
    }
  };

  return (
    <section className="section-padding" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        
        <div className="glass-panel newsletter-card" style={{
          padding: '4rem 2rem',
          borderRadius: 'var(--radius-lg)',
          textAlign: 'center',
          position: 'relative',
          background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(20, 184, 166, 0.15) 100%)',
          border: '1px solid rgba(20, 184, 166, 0.3)'
        }}>
          
          <div style={{ maxWidth: '640px', margin: '0 auto' }}>
            <div className="section-tag" style={{ background: 'rgba(251, 191, 36, 0.15)', color: '#fbbf24', border: '1px solid rgba(251, 191, 36, 0.3)', margin: '0 auto 1.5rem auto' }}>
              <Sparkles style={{ width: '14px', height: '14px' }} />
              Exclusive Private Travel Club
            </div>

            <h2 className="section-title">
              Unlock Secret Hideaways & <br />
              <span className="gradient-gold-text">$500 Inaugural Travel Credit</span>
            </h2>

            <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.05rem', lineHeight: 1.6 }}>
              Join 45,000+ discerning travelers receiving our unlisted private island openings, last-minute jet empty legs, and concierge updates.
            </p>

            {!joined ? (
              <form onSubmit={handleSubscribe} className="newsletter-form" style={{ display: 'flex', gap: '0.75rem', maxWidth: '500px', margin: '0 auto' }}>
                <input
                  type="email"
                  placeholder="Enter your email address..."
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    flexGrow: 1,
                    minWidth: 0,
                    padding: '0.9rem 1.25rem',
                    borderRadius: 'var(--radius-full)',
                    background: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid var(--border-glass)',
                    color: '#fff',
                    outline: 'none',
                    fontSize: '0.95rem'
                  }}
                />
                <button type="submit" className="btn btn-gold" style={{ flexShrink: 0, padding: '0.9rem 1.75rem' }}>
                  Claim Credit
                  <Send style={{ width: '16px', height: '16px' }} />
                </button>
              </form>
            ) : (
              <div style={{ background: 'rgba(20, 184, 166, 0.2)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--accent-teal)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
                <Check style={{ width: '22px', height: '22px', color: 'var(--accent-teal)' }} />
                <span>Welcome to the Aura Private Club! Your $500 travel voucher voucher code is <strong>AURA-VIP-2026</strong>.</span>
              </div>
            )}

            <span style={{ display: 'block', marginTop: '1.25rem', fontSize: '0.78rem', color: 'var(--text-subtle)' }}>
              No spam. Unsubscribe at any time with one click.
            </span>
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 640px) {
          .newsletter-card {
            padding: 2.5rem 1.25rem !important;
          }
          .newsletter-form {
            flex-direction: column !important;
            width: 100% !important;
          }
          .newsletter-form input {
            width: 100% !important;
            text-align: center !important;
          }
          .newsletter-form button {
            width: 100% !important;
            justify-content: center !important;
          }
        }
      `}</style>
    </section>
  );
}
