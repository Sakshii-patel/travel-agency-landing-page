import React, { useState } from 'react';
import { Sun, CloudSun, Thermometer, Compass, Calendar, Sparkles } from 'lucide-react';
import { CLIMATE_GUIDE } from '../data/travelData';

export default function ClimateGuide() {
  const [activeRegionIndex, setActiveRegionIndex] = useState(0);
  const activeRegion = CLIMATE_GUIDE[activeRegionIndex];

  return (
    <section id="climate" className="section-padding">
      <div className="container">

        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3rem auto' }}>
          <div className="section-tag" style={{ background: 'rgba(6, 182, 212, 0.12)', border: '1px solid rgba(6, 182, 212, 0.3)', color: '#06b6d4' }}>
            <Sun style={{ width: '14px', height: '14px' }} />
            Seasonal Travel Intelligence
          </div>
          <h2 className="section-title">
            Optimal Travel Windows & Climate <br />
            <span className="gradient-text">Plan With Precision</span>
          </h2>
          <p className="section-subtitle">
            Timing is everything in luxury travel. Discover peak weather seasons, wildlife migration windows, and cherry blossom blooms.
          </p>
        </div>

        {/* Climate Widget Card */}
        <div className="glass-panel" style={{
          borderRadius: 'var(--radius-lg)',
          padding: '2.5rem',
          maxWidth: '960px',
          margin: '0 auto'
        }}>

          {/* Tabs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '2rem', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '1.25rem' }}>
            {CLIMATE_GUIDE.map((item, idx) => (
              <button
                key={item.region}
                onClick={() => setActiveRegionIndex(idx)}
                style={{
                  padding: '0.6rem 1.2rem',
                  borderRadius: 'var(--radius-full)',
                  background: activeRegionIndex === idx ? 'var(--gradient-brand)' : 'rgba(255, 255, 255, 0.05)',
                  color: '#fff',
                  border: 'none',
                  fontWeight: 600,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease'
                }}
              >
                {item.region}
              </button>
            ))}
          </div>

          {/* Detailed Info for Selected Region */}
          <div className="climate-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', alignItems: 'stretch' }}>

            <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255, 255, 255, 0.08)', display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem', color: 'var(--accent-gold)' }}>
                <Calendar style={{ width: '22px', height: '22px' }} />
                <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>Peak Window</span>
              </div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-heading)' }}>
                {activeRegion.peakMonths}
              </div>
            </div>

            <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255, 255, 255, 0.08)', display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem', color: 'var(--accent-teal)' }}>
                <Thermometer style={{ width: '22px', height: '22px' }} />
                <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>Avg Climate</span>
              </div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-heading)' }}>
                {activeRegion.weather}
              </div>
            </div>

            <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255, 255, 255, 0.08)', display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem', color: 'var(--accent-cyan)' }}>
                <Sparkles style={{ width: '22px', height: '22px' }} />
                <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>Signature Vibe</span>
              </div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff' }}>
                {activeRegion.vibe}
              </div>
            </div>

          </div>

          <style>{`
            @media (max-width: 768px) {
              .climate-grid {
                grid-template-columns: 1fr !important;
              }
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}
