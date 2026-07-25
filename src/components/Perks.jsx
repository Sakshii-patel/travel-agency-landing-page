import React from 'react';
import { ShieldCheck, Plane, HeartHandshake, Lock, Award, Clock } from 'lucide-react';

export default function Perks() {
  const perks = [
    {
      icon: Clock,
      color: 'var(--accent-teal)',
      title: '24/7 Dedicated Concierge',
      desc: 'Direct line to your personal travel manager who handles dinner reservations, private transfers, and special requests instantly.'
    },
    {
      icon: Plane,
      color: 'var(--accent-gold)',
      title: 'Private Jet & Airport Lounge Access',
      desc: 'Bypass commercial hassle with preferred private aviation charters and complimentary VIP lounge access worldwide.'
    },
    {
      icon: Award,
      color: 'var(--accent-cyan)',
      title: 'Luxury Price & Quality Guarantee',
      desc: 'Hand-picked 5-star properties, audited by our discerning travel critics to ensure top tier service and privacy.'
    },
    {
      icon: Lock,
      color: 'var(--accent-coral)',
      title: 'Zero-Penalty Flexible Guarantee',
      desc: 'Cancel or reschedule your journey up to 14 days before departure with zero penalties and full credit preservation.'
    }
  ];

  return (
    <section className="section-padding" style={{ background: 'rgba(15, 23, 42, 0.4)', borderTop: '1px solid var(--border-glass)', borderBottom: '1px solid var(--border-glass)' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3rem auto' }}>
          <div className="section-tag">
            <ShieldCheck style={{ width: '14px', height: '14px' }} />
            The Aura Difference
          </div>
          <h2 className="section-title">
            Unrivaled Standard of Excellence
          </h2>
          <p className="section-subtitle">
            We redefine luxury travel by elevating every detail from departure to return.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
          {perks.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="glass-panel"
                style={{
                  padding: '2rem',
                  borderRadius: 'var(--radius-lg)',
                  transition: 'transform 0.3s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-6px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '16px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: `1px solid ${item.color}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.25rem'
                }}>
                  <Icon style={{ width: '28px', height: '28px', color: item.color }} />
                </div>

                <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '0.6rem' }}>{item.title}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
