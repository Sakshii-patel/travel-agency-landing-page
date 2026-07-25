import React from 'react';
import { Sparkles, Star, Calendar, CheckCircle2, ChevronRight, Shield, Flame } from 'lucide-react';
import { PACKAGES } from '../data/travelData';

export default function Packages({ onBookPackage }) {
  return (
    <section id="packages" className="section-padding">
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3.5rem auto' }}>
          <div className="section-tag">
            <Flame style={{ width: '14px', height: '14px', color: 'var(--accent-coral)' }} />
            Multi-Destination Flagships
          </div>
          <h2 className="section-title">
            Curated Expedition Journeys <br />
            <span className="gradient-text">Seamless Multi-Country Itineraries</span>
          </h2>
          <p className="section-subtitle">
            All-inclusive flagship packages combining private aircraft transfers, luxury villas, and exclusive local experiences.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid-packages">
          {PACKAGES.map(pkg => (
            <div
              key={pkg.id}
              className="glass-panel"
              style={{
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(20, 184, 166, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-card)';
              }}
            >
              {/* Image Preview */}
              <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
                <img src={pkg.image} alt={pkg.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(7,12,24,0.2) 0%, rgba(7,12,24,0.9) 100%)' }} />
                
                <div style={{ position: 'absolute', top: '1rem', left: '1rem' }}>
                  <span className="badge badge-cyan">{pkg.tag}</span>
                </div>

                <div style={{ position: 'absolute', bottom: '1rem', left: '1rem', right: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--accent-gold)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Calendar style={{ width: '14px', height: '14px' }} />
                      {pkg.duration}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{pkg.destinationsCount}</span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', background: 'rgba(7,12,24,0.8)', padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-full)' }}>
                    <Star style={{ width: '14px', height: '14px', color: '#fbbf24', fill: '#fbbf24' }} />
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff' }}>{pkg.rating}</span>
                  </div>
                </div>
              </div>

              {/* Details */}
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <h3 style={{ fontSize: '1.3rem', color: '#fff', marginBottom: '1rem' }}>{pkg.name}</h3>

                <div style={{ marginBottom: '1.5rem', flexGrow: 1 }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>
                    Signature Inclusions
                  </span>
                  {pkg.perks.map((p, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem', fontSize: '0.85rem', color: 'var(--text-main)' }}>
                      <CheckCircle2 style={{ width: '15px', height: '15px', color: 'var(--accent-teal)' }} />
                      {p}
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>All-Inclusive Package</span>
                    <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fff', fontFamily: 'var(--font-heading)' }}>
                      ${pkg.price.toLocaleString()}
                      <span style={{ fontSize: '0.8rem', fontWeight: 400, color: 'var(--text-muted)' }}> / traveler</span>
                    </span>
                  </div>

                  <button className="btn btn-primary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.85rem' }} onClick={() => onBookPackage(pkg)}>
                    Book Package
                    <ChevronRight style={{ width: '14px', height: '14px' }} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
