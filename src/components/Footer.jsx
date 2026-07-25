import React from 'react';
import { Compass, Phone, Mail, MapPin, Share2, Globe, MessageCircle, ShieldCheck } from 'lucide-react';
import Logo from './Logo';

export default function Footer({ onOpenBooking }) {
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
  };

  return (
    <footer style={{ background: '#050811', borderTop: '1px solid var(--border-glass)', paddingTop: '5rem', paddingBottom: '3rem' }}>
      <div className="container">
        
        {/* Main Footer Grid */}
        <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>
          
          {/* Brand Info */}
          <div className="footer-brand" style={{ gridColumn: 'span 1' }}>
            <div className="footer-logo-wrapper" style={{ marginBottom: '1.25rem' }}>
              <Logo size="small" />
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              Crafting world-class tailormade journeys, private island buyouts, and wildlife expeditions for discerning travelers global wide.
            </p>
            <div className="footer-socials" style={{ display: 'flex', gap: '0.75rem' }}>
              <a href="#" onClick={(e) => e.preventDefault()} className="btn-icon" title="Global Network"><Globe style={{ width: '18px', height: '18px' }} /></a>
              <a href="#" onClick={(e) => e.preventDefault()} className="btn-icon" title="Share Experience"><Share2 style={{ width: '18px', height: '18px' }} /></a>
              <a href="#" onClick={(e) => e.preventDefault()} className="btn-icon" title="Community"><MessageCircle style={{ width: '18px', height: '18px' }} /></a>
            </div>
          </div>

          {/* Column 1: Top Escapes */}
          <div className="footer-col">
            <h4 style={{ color: '#fff', fontSize: '1rem', marginBottom: '1.25rem', fontFamily: 'var(--font-heading)' }}>Top Escapes</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.88rem' }}>
              <li><a href="#destinations" onClick={(e) => handleNavClick(e, 'destinations')} style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Maldives Lagoon Villa</a></li>
              <li><a href="#destinations" onClick={(e) => handleNavClick(e, 'destinations')} style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Zermatt Ski Chalet</a></li>
              <li><a href="#destinations" onClick={(e) => handleNavClick(e, 'destinations')} style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Kyoto Zen Heritage</a></li>
              <li><a href="#destinations" onClick={(e) => handleNavClick(e, 'destinations')} style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Santorini Cliffside Cave</a></li>
              <li><a href="#destinations" onClick={(e) => handleNavClick(e, 'destinations')} style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Serengeti Safari Camp</a></li>
            </ul>
          </div>

          {/* Column 2: Experiences */}
          <div className="footer-col">
            <h4 style={{ color: '#fff', fontSize: '1rem', marginBottom: '1.25rem', fontFamily: 'var(--font-heading)' }}>Bespoke Services</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.88rem' }}>
              <li><a href="#trip-builder" onClick={(e) => handleNavClick(e, 'trip-builder')} style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Private Jet Charters</a></li>
              <li><a href="#trip-builder" onClick={(e) => handleNavClick(e, 'trip-builder')} style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Superyacht Expeditions</a></li>
              <li><a href="#trip-builder" onClick={(e) => handleNavClick(e, 'trip-builder')} style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Honeymoon Sanctuary</a></li>
              <li><a href="#trip-builder" onClick={(e) => handleNavClick(e, 'trip-builder')} style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Helicopter Glacier Tours</a></li>
              <li><a href="#trip-builder" onClick={(e) => handleNavClick(e, 'trip-builder')} style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Michelin Gastronomy</a></li>
            </ul>
          </div>

          {/* Column 3: Contact & Concierge */}
          <div className="footer-col">
            <h4 style={{ color: '#fff', fontSize: '1rem', marginBottom: '1.25rem', fontFamily: 'var(--font-heading)' }}>24/7 Global Desk</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              <div className="footer-contact-item" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Phone style={{ width: '16px', height: '16px', color: 'var(--accent-teal)' }} />
                <span>+1 (800) 488-AURA (2872)</span>
              </div>
              <div className="footer-contact-item" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Mail style={{ width: '16px', height: '16px', color: 'var(--accent-teal)' }} />
                <span>concierge@auraexpeditions.com</span>
              </div>
              <div className="footer-contact-item" style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                <MapPin style={{ width: '16px', height: '16px', color: 'var(--accent-teal)', marginTop: '3px' }} />
                <span>740 Fifth Avenue, Suite 2800<br />New York, NY 10019</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Disclaimer */}
        <div className="footer-bottom" style={{
          paddingTop: '2rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          fontSize: '0.82rem',
          color: 'var(--text-subtle)'
        }}>
          <div>
            © {new Date().getFullYear()} Aura Expeditions International Inc. All rights reserved. Registered IATA & Virtuoso Member.
          </div>
          <div className="footer-bottom-links" style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#" onClick={(e) => e.preventDefault()} style={{ color: 'var(--text-subtle)', textDecoration: 'none' }}>Privacy Policy</a>
            <a href="#" onClick={(e) => e.preventDefault()} style={{ color: 'var(--text-subtle)', textDecoration: 'none' }}>Terms of Service</a>
            <a href="#" onClick={(e) => e.preventDefault()} style={{ color: 'var(--text-subtle)', textDecoration: 'none' }}>Security & Protection</a>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            text-align: center !important;
          }
          .footer-brand {
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
          }
          .footer-socials {
            justify-content: center !important;
          }
          .footer-col {
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
          }
          .footer-contact-item {
            justify-content: center !important;
            text-align: center !important;
          }
          .footer-bottom {
            flex-direction: column !important;
            text-align: center !important;
            justify-content: center !important;
          }
          .footer-bottom-links {
            justify-content: center !important;
            width: 100% !important;
          }
        }
      `}</style>
    </footer>
  );
}
