import React from 'react';
import { Star, Quote, CheckCircle2, MessageSquare } from 'lucide-react';
import { TESTIMONIALS } from '../data/travelData';

export default function Testimonials() {
  return (
    <section id="reviews" className="section-padding" style={{ background: 'rgba(15, 23, 42, 0.5)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3.5rem auto' }}>
          <div className="section-tag" style={{ background: 'rgba(251, 191, 36, 0.12)', border: '1px solid rgba(251, 191, 36, 0.3)', color: '#fbbf24' }}>
            <MessageSquare style={{ width: '14px', height: '14px' }} />
            Verified Guest Stories
          </div>
          <h2 className="section-title">
            Words From Our Travelers
          </h2>
          <p className="section-subtitle">
            Hear how our concierge team turned dream itineraries into unforgettable memories.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {TESTIMONIALS.map(t => (
            <div
              key={t.id}
              className="glass-panel"
              style={{
                padding: '2rem',
                borderRadius: 'var(--radius-lg)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative'
              }}
            >
              <Quote style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', width: '40px', height: '40px', color: 'rgba(255, 255, 255, 0.05)' }} />

              <div>
                {/* Rating */}
                <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1.25rem' }}>
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} style={{ width: '16px', height: '16px', color: '#fbbf24', fill: '#fbbf24' }} />
                  ))}
                </div>

                {/* Comment */}
                <p style={{ color: 'var(--text-main)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '1.5rem', fontStyle: 'italic' }}>
                  "{t.comment}"
                </p>
              </div>

              {/* User Avatar & Info */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingTop: '1.25rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <img
                  src={t.avatar}
                  alt={t.name}
                  style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--accent-teal)' }}
                />
                <div>
                  <div style={{ fontWeight: 700, color: '#fff', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    {t.name}
                    <CheckCircle2 style={{ width: '14px', height: '14px', color: 'var(--accent-teal)' }} />
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {t.role} • {t.location}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--accent-gold)', marginTop: '0.2rem' }}>
                    ✦ {t.trip}
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
