import React from 'react';
import { X, Star, MapPin, Calendar, CheckCircle2, ShieldCheck, PhoneCall, Sparkles, Sun, Users } from 'lucide-react';

export default function DestinationModal({ destination, onClose, onBookNow }) {
  if (!destination) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        
        {/* Header Image banner */}
        <div style={{ position: 'relative', height: '320px', overflow: 'hidden' }}>
          <img
            src={destination.image}
            alt={destination.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(7, 12, 24, 0.4) 0%, rgba(15, 23, 42, 0.95) 100%)'
          }} />

          {/* Close Button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '1.25rem',
              right: '1.25rem',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'rgba(7, 12, 24, 0.7)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 10
            }}
          >
            <X style={{ width: '20px', height: '20px' }} />
          </button>

          {/* Overlay Info */}
          <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', right: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <span className="badge badge-gold">{destination.badge}</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--accent-teal)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <MapPin style={{ width: '14px', height: '14px' }} />
                {destination.country} • {destination.region}
              </span>
            </div>
            <h2 style={{ fontSize: '1.8rem', color: '#fff', lineHeight: 1.2 }}>
              {destination.title}
            </h2>
          </div>
        </div>

        {/* Modal Body */}
        <div className="destination-modal-body" style={{ padding: '2rem' }}>
          
          {/* Quick Metrics Bar */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
            gap: '1rem',
            background: 'rgba(255, 255, 255, 0.04)',
            padding: '1rem',
            borderRadius: 'var(--radius-md)',
            marginBottom: '2rem',
            border: '1px solid var(--border-glass)'
          }}>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Duration</span>
              <span style={{ fontWeight: 700, color: '#fff', fontSize: '0.95rem' }}>{destination.duration}</span>
            </div>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Rating</span>
              <span style={{ fontWeight: 700, color: '#fbbf24', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                <Star style={{ width: '14px', height: '14px', fill: '#fbbf24' }} />
                {destination.rating} / 5.0
              </span>
            </div>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Best Window</span>
              <span style={{ fontWeight: 700, color: '#fff', fontSize: '0.95rem' }}>{destination.bestSeason}</span>
            </div>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Avg Temp</span>
              <span style={{ fontWeight: 700, color: 'var(--accent-teal)', fontSize: '0.95rem' }}>{destination.temp}</span>
            </div>
          </div>

          {/* Description */}
          <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '0.75rem' }}>Experience Overview</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '2rem' }}>
            {destination.description}
          </p>

          {/* Key Highlights */}
          <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '1rem' }}>Bespoke Highlights</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem', marginBottom: '2rem' }}>
            {destination.highlights.map((h, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', background: 'rgba(255, 255, 255, 0.03)', padding: '0.85rem 1rem', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
                <CheckCircle2 style={{ width: '18px', height: '18px', color: 'var(--accent-teal)', flexShrink: 0, marginTop: '2px' }} />
                <span style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>{h}</span>
              </div>
            ))}
          </div>

          {/* Included Luxury Inclusions */}
          <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '1rem' }}>Included Luxury Amenities</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '2.5rem' }}>
            {destination.included.map((inc, i) => (
              <span key={i} style={{
                padding: '0.4rem 0.9rem',
                borderRadius: 'var(--radius-full)',
                background: 'rgba(20, 184, 166, 0.12)',
                border: '1px solid rgba(20, 184, 166, 0.3)',
                color: 'var(--accent-teal)',
                fontSize: '0.82rem',
                fontWeight: 600
              }}>
                ✦ {inc}
              </span>
            ))}
          </div>

          {/* Footer Action */}
          <div className="destination-modal-footer">
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Package Estimate</span>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff', fontFamily: 'var(--font-heading)' }}>
                ${destination.price.toLocaleString()} <span style={{ fontSize: '0.85rem', fontWeight: 400, color: 'var(--text-muted)' }}>/ guest</span>
              </div>
            </div>

            <div className="destination-modal-actions">
              <button className="btn btn-outline" onClick={onClose}>Close</button>
              <button className="btn btn-primary" onClick={() => { onClose(); onBookNow(destination); }}>
                <Sparkles style={{ width: '16px', height: '16px' }} />
                Reserve This Escape
              </button>
            </div>
          </div>

        </div>

        <style>{`
          .destination-modal-footer {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding-top: 1.5rem;
            border-top: 1px solid var(--border-glass);
            gap: 1rem;
            flex-wrap: wrap;
          }
          .destination-modal-actions {
            display: flex;
            gap: 0.85rem;
            align-items: center;
          }
          @media (max-width: 640px) {
            .destination-modal-body {
              padding: 1.25rem !important;
            }
            .destination-modal-footer {
              flex-direction: column !important;
              align-items: stretch !important;
              text-align: center !important;
              gap: 1.25rem !important;
            }
            .destination-modal-actions {
              flex-direction: column-reverse !important;
              width: 100% !important;
              gap: 0.75rem !important;
            }
            .destination-modal-actions .btn {
              width: 100% !important;
              justify-content: center !important;
            }
          }
        `}</style>
      </div>
    </div>
  );
}
