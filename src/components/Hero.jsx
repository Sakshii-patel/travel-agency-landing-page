import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Star, Users, MapPin, Calendar, Compass, Play } from 'lucide-react';
import { METRICS } from '../data/travelData';

export default function Hero({ onOpenBooking, onSearchSubmit }) {
  const slides = [
    { image: '/images/maldives.png', title: 'Maldives Overwater Sanctuary', subtitle: 'Crystal Lagunas & Private Ocean Butler' },
    { image: '/images/swiss_alps.png', title: 'Zermatt Alpine & Glacier Escape', subtitle: 'Private Ski Chalet & Helicopter Peaks' },
    { image: '/images/santorini.png', title: 'Santorini Cliffside Caldera', subtitle: 'Sunset Catamarans & Volcanic Wineries' },
    { image: '/images/serengeti.png', title: 'Serengeti Migration Expedition', subtitle: 'Luxury Glamping & Hot Air Balloon Safaris' }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const [searchDestination, setSearchDestination] = useState('');
  const [searchStyle, setSearchStyle] = useState('All Styles');

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(searchDestination, searchStyle);
    }
    const elem = document.getElementById('destinations');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '100px',
      paddingBottom: '4rem',
      overflow: 'hidden'
    }}>
      {/* Background Image Carousel */}
      {slides.map((slide, index) => (
        <div
          key={slide.title}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${slide.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: index === currentSlide ? 1 : 0,
            transition: 'opacity 1.5s ease-in-out',
            transform: index === currentSlide ? 'scale(1.05)' : 'scale(1)',
            transitionProperty: 'opacity, transform',
            transitionDuration: '1.5s, 8s',
            zIndex: 0
          }}
        />
      ))}

      {/* Dark Overlay Gradient */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, rgba(7, 12, 24, 0.6) 0%, rgba(7, 12, 24, 0.85) 75%, rgba(7, 12, 24, 1) 100%)',
        zIndex: 1
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
        <div style={{ maxWidth: '800px', marginTop: '3rem' }}>

          {/* Badge */}
          <div className="section-tag anim-float" style={{ backdropFilter: 'blur(10px)', background: 'rgba(20, 184, 166, 0.2)' }}>
            <Sparkles style={{ width: '16px', height: '16px' }} />
            The Pinnacle of Bespoke Travel
          </div>

          {/* Heading */}
          <h1 className="anim-fade-up" style={{
            fontSize: 'clamp(2.5rem, 5.5vw, 3.6rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            color: '#ffffff',
            marginTop: '0',
            marginBottom: '1.25rem',
            textShadow: '0 4px 20px rgba(0,0,0,0.5)'
          }}>
            Unveil Extraordinary Journeys <br />
            <span className="gradient-text">Crafted Without Compromise.</span>
          </h1>

          <p className="anim-fade-up anim-delay-1" style={{
            fontSize: 'clamp(1.05rem, 1.8vw, 1.3rem)',
            color: 'rgba(255, 255, 255, 0.85)',
            marginBottom: '2.5rem',
            lineHeight: 1.6,
            maxWidth: '680px'
          }}>
            Curated private jet charters, remote overwater sanctuaries, and tailormade expeditions designed by world-renowned travel concierges.
          </p>

          <div className="anim-fade-up anim-delay-2" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
            <a href="#trip-builder" className="btn btn-gold">
              <Sparkles style={{ width: '18px', height: '18px' }} />
              Launch Custom Trip Builder
            </a>
            <button className="btn btn-outline" onClick={onOpenBooking}>
              <ShieldCheck style={{ width: '18px', height: '18px', color: 'var(--accent-teal)' }} />
              Speak with Concierge
            </button>
          </div>

          {/* Search Bar Widget */}
          <div className="glass-panel anim-fade-up anim-delay-3" style={{
            padding: '1.25rem',
            borderRadius: 'var(--radius-lg)',
            marginTop: '3rem',
            marginBottom: '3rem',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
            border: '1px solid rgba(255, 255, 255, 0.15)'
          }}>
            <form onSubmit={handleSearch} style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr)) auto',
              gap: '1rem',
              alignItems: 'center'
            }}>

              {/* Destination Input */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(255,255,255,0.06)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <MapPin style={{ color: 'var(--accent-teal)', width: '20px', height: '20px', flexShrink: 0 }} />
                <div style={{ width: '100%' }}>
                  <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Where to?</label>
                  <input
                    type="text"
                    placeholder="e.g. Maldives, Swiss Alps..."
                    value={searchDestination}
                    onChange={(e) => setSearchDestination(e.target.value)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: '#fff',
                      fontSize: '0.9rem',
                      outline: 'none',
                      width: '100%',
                      fontWeight: 500
                    }}
                  />
                </div>
              </div>

              {/* Style Selector */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(255,255,255,0.06)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <Compass style={{ color: 'var(--accent-gold)', width: '20px', height: '20px', flexShrink: 0 }} />
                <div style={{ width: '100%' }}>
                  <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Travel Style</label>
                  <select
                    value={searchStyle}
                    onChange={(e) => setSearchStyle(e.target.value)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: '#fff',
                      fontSize: '0.9rem',
                      outline: 'none',
                      width: '100%',
                      fontWeight: 500,
                      cursor: 'pointer'
                    }}
                  >
                    <option value="All Styles" style={{ background: '#0f172a', color: '#fff' }}>All Experience Types</option>
                    <option value="Tropical Islands" style={{ background: '#0f172a', color: '#fff' }}>Tropical Islands</option>
                    <option value="Alpine Escapes" style={{ background: '#0f172a', color: '#fff' }}>Alpine Escapes</option>
                    <option value="Cultural Heritage" style={{ background: '#0f172a', color: '#fff' }}>Cultural Heritage</option>
                    <option value="Safari & Wildlife" style={{ background: '#0f172a', color: '#fff' }}>Safari & Wildlife</option>
                  </select>
                </div>
              </div>

              {/* Guests/Travelers */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(255,255,255,0.06)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <Users style={{ color: 'var(--accent-cyan)', width: '20px', height: '20px', flexShrink: 0 }} />
                <div>
                  <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Guests</label>
                  <span style={{ fontSize: '0.9rem', color: '#fff', fontWeight: 500 }}>2 Guests (Couples)</span>
                </div>
              </div>

              {/* Submit CTA */}
              <button type="submit" className="btn btn-primary" style={{ padding: '0.9rem 1.8rem', height: '100%' }}>
                Explore Exp
                <ArrowRight style={{ width: '18px', height: '18px' }} />
              </button>
            </form>
          </div>

          {/* Quick Buttons */}


        </div>

        {/* Slide Indicators & Highlight Box */}
        <div style={{
          marginTop: '3.5rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.25rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          paddingTop: '2rem'
        }}>
          {METRICS.map(m => (
            <div key={m.label} style={{ background: 'rgba(15, 23, 42, 0.5)', padding: '1.25rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255, 255, 255, 0.05)', textAlign: 'center' }}>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--accent-teal)', fontFamily: 'var(--font-heading)' }}>
                {m.value}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                {m.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
