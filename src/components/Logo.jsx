import React from 'react';

export default function Logo({ size = 'medium' }) {
  const isSmall = size === 'small';
  const iconSize = isSmall ? 36 : 44;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', userSelect: 'none' }}>
      
      {/* Dynamic Emblem Badge */}
      <div
        className="logo-badge"
        style={{
          width: `${iconSize}px`,
          height: `${iconSize}px`,
          borderRadius: '14px',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          border: '1px solid rgba(20, 184, 166, 0.4)',
          boxShadow: '0 0 20px rgba(6, 182, 212, 0.25), inset 0 1px 1px rgba(255, 255, 255, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
          transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease'
        }}
      >
        {/* Animated Background Shimmer */}
        <div style={{
          position: 'absolute',
          inset: '-50%',
          background: 'conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(20, 184, 166, 0.2) 180deg, transparent 360deg)',
          animation: 'spin 12s linear infinite'
        }} />

        {/* Custom Travel Emblem SVG */}
        <svg
          width={iconSize * 0.62}
          height={iconSize * 0.62}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ position: 'relative', zIndex: 2 }}
        >
          <defs>
            <linearGradient id="logoGradPrimary" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#14b8a6" />
              <stop offset="50%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
            <linearGradient id="logoGradGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Outer Compass Orbital Ring */}
          <circle cx="24" cy="24" r="20" stroke="url(#logoGradPrimary)" strokeWidth="2.5" strokeDasharray="3 3.5" opacity="0.75" />
          
          {/* Cardinal North Star Points */}
          <path d="M24 2 V6 M24 42 V46 M2 24 H6 M42 24 H46" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />

          {/* Dynamic Stylized Origami Jet & Mountain Horizon */}
          <path
            d="M24 8 L37 38 L24 30 L11 38 L24 8 Z"
            fill="url(#logoGradPrimary)"
            filter="url(#glow)"
          />
          <path
            d="M24 8 L37 38 L24 30 Z"
            fill="url(#logoGradGold)"
            opacity="0.9"
          />

          {/* Central Compass Diamond Gem */}
          <polygon points="24,18 27,24 24,30 21,24" fill="#ffffff" />
        </svg>

        <style>{`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .logo-badge:hover {
            transform: scale(1.08) rotate(3deg);
            box-shadow: 0 0 30px rgba(20, 184, 166, 0.5), inset 0 1px 1px rgba(255, 255, 255, 0.4);
          }
        `}</style>
      </div>

      {/* Brand Text */}
      <div>
        <div style={{
          fontFamily: 'var(--font-heading)',
          fontWeight: 800,
          fontSize: isSmall ? '1.2rem' : '1.45rem',
          letterSpacing: '0.04em',
          color: '#ffffff',
          lineHeight: 1,
          display: 'flex',
          alignItems: 'center',
          gap: '0.35rem'
        }}>
          <span>AURA</span>
          <span style={{
            background: 'linear-gradient(135deg, #14b8a6 0%, #06b6d4 50%, #fbbf24 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: 800
          }}>
            EXPEDITIONS
          </span>
        </div>
        {!isSmall && (
          <span style={{
            fontSize: '0.62rem',
            color: 'var(--text-muted)',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            fontWeight: 600,
            display: 'block',
            marginTop: '3px'
          }}>
            ✦ Bespoke Luxury Journeys ✦
          </span>
        )}
      </div>

    </div>
  );
}
