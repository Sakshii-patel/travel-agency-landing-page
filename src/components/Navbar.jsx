import React, { useState, useEffect } from 'react';
import { Compass, Globe, Menu, X, ChevronDown, PhoneCall } from 'lucide-react';
import Logo from './Logo';

export default function Navbar({ onOpenBooking }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currency, setCurrency] = useState('USD ($)');
  const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currencies = ['USD ($)', 'EUR (€)', 'GBP (£)', 'AUD ($)', 'JPY (¥)'];

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    if (targetId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const elem = document.getElementById(targetId);
      if (elem) {
        elem.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setMobileMenuOpen(false);
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 900,
        transition: 'all 0.3s ease',
        background: isScrolled ? 'rgba(7, 12, 24, 0.95)' : 'rgba(7, 12, 24, 0.65)',
        backdropFilter: 'blur(16px)',
        borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid transparent'
      }}
    >
      <div
        className="nav-wrapper"
        style={{
          maxWidth: '100%',
          // width: '100%',
          padding: '0 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '80px'
        }}
      >

        {/* Brand Logo */}
        <a href="#" onClick={(e) => handleNavClick(e, 'top')} style={{ textDecoration: 'none', flexShrink: 0 }}>
          <Logo />
        </a>

        {/* Desktop Nav Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }} className="desktop-only">
          <a href="#destinations" onClick={(e) => handleNavClick(e, 'destinations')} style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 500, fontSize: '0.9rem', transition: 'color 0.2s', whiteSpace: 'nowrap' }}>Destinations</a>
          <a href="#trip-builder" onClick={(e) => handleNavClick(e, 'trip-builder')} style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 500, fontSize: '0.9rem', transition: 'color 0.2s', whiteSpace: 'nowrap' }}>Custom Trip Builder</a>
          <a href="#packages" onClick={(e) => handleNavClick(e, 'packages')} style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 500, fontSize: '0.9rem', transition: 'color 0.2s', whiteSpace: 'nowrap' }}>Curated Packages</a>
          <a href="#climate" onClick={(e) => handleNavClick(e, 'climate')} style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 500, fontSize: '0.9rem', transition: 'color 0.2s', whiteSpace: 'nowrap' }}>Climate Guide</a>
          <a href="#reviews" onClick={(e) => handleNavClick(e, 'reviews')} style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 500, fontSize: '0.9rem', transition: 'color 0.2s', whiteSpace: 'nowrap' }}>Reviews</a>
        </nav>

        {/* Right Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexShrink: 0 }}>

          {/* Book Consultation Button (Desktop) */}
          <button className="btn btn-primary desktop-only" onClick={() => onOpenBooking()} style={{ padding: '0.65rem 1.35rem', fontSize: '0.88rem' }}>
            <PhoneCall style={{ width: '15px', height: '15px' }} />
            Book Consultation
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid var(--border-glass)',
              color: '#fff',
              padding: '0.5rem',
              borderRadius: 'var(--radius-sm)',
              cursor: 'pointer',
              alignItems: 'center',
              justifyContent: 'center',
              display: 'none'
            }}
            className="mobile-only"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X style={{ width: '24px', height: '24px' }} /> : <Menu style={{ width: '24px', height: '24px' }} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div style={{
          background: 'rgba(15, 23, 42, 0.98)',
          backdropFilter: 'blur(24px)',
          borderTop: '1px solid var(--border-glass)',
          padding: '1.75rem 1.5rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '1.25rem',
          animation: 'slideUp 0.3s ease'
        }}>
          <a href="#destinations" onClick={(e) => handleNavClick(e, 'destinations')} style={{ color: '#fff', textDecoration: 'none', fontSize: '1.15rem', fontWeight: 600, textAlign: 'center', width: '100%' }}>Destinations</a>
          <a href="#trip-builder" onClick={(e) => handleNavClick(e, 'trip-builder')} style={{ color: '#fff', textDecoration: 'none', fontSize: '1.15rem', fontWeight: 600, textAlign: 'center', width: '100%' }}>Custom Trip Builder</a>
          <a href="#packages" onClick={(e) => handleNavClick(e, 'packages')} style={{ color: '#fff', textDecoration: 'none', fontSize: '1.15rem', fontWeight: 600, textAlign: 'center', width: '100%' }}>Curated Packages</a>
          <a href="#climate" onClick={(e) => handleNavClick(e, 'climate')} style={{ color: '#fff', textDecoration: 'none', fontSize: '1.15rem', fontWeight: 600, textAlign: 'center', width: '100%' }}>Climate Guide</a>
          <a href="#reviews" onClick={(e) => handleNavClick(e, 'reviews')} style={{ color: '#fff', textDecoration: 'none', fontSize: '1.15rem', fontWeight: 600, textAlign: 'center', width: '100%' }}>Reviews</a>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'center', width: '100%', paddingTop: '1.25rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <button
              className="btn btn-primary"
              style={{ width: '100%', maxWidth: '320px', padding: '0.85rem' }}
              onClick={() => { setMobileMenuOpen(false); onOpenBooking(); }}
            >
              <PhoneCall style={{ width: '16px', height: '16px' }} />
              Book Consultation
            </button>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 1220px) {
          .desktop-only {
            display: none !important;
          }
          .mobile-only {
            display: flex !important;
          }
          .nav-wrapper {
            padding: 0 1.25rem !important;
          }
        }
      `}</style>
    </header>
  );
}
