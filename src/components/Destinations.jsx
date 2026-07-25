import React, { useState } from 'react';
import { Star, Heart, MapPin, Calendar, Clock, ChevronRight, Check, Compass, Sparkles } from 'lucide-react';
import { DESTINATIONS } from '../data/travelData';

export default function Destinations({ onSelectDestination, onBookDestination, searchFilter, categoryFilter }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState({});

  const categories = ['All', 'Tropical Islands', 'Alpine Escapes', 'Cultural Heritage', 'Safari & Wildlife'];

  const activeCategory = categoryFilter || selectedCategory;

  const toggleFavorite = (id, e) => {
    e.stopPropagation();
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredDestinations = DESTINATIONS.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const effectiveQuery = searchFilter || searchQuery;
    const matchesQuery = !effectiveQuery ||
      item.title.toLowerCase().includes(effectiveQuery.toLowerCase()) ||
      item.country.toLowerCase().includes(effectiveQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(effectiveQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <section id="destinations" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">

        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3rem auto' }}>
          <div className="section-tag">
            <Compass style={{ width: '14px', height: '14px' }} />
            Curated Global Destinations
          </div>
          <h2 className="section-title">
            Handcrafted Luxury Escapes <br />
            <span className="gradient-text">Designed For Extraordinary Moments</span>
          </h2>
          <p className="section-subtitle">
            Explore our world-class portfolio of private islands, glacier chalets, and wild safari sanctuaries—all paired with 24/7 private concierge support.
          </p>
        </div>

        {/* Filters & Search */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem',
          marginBottom: '2.5rem',
          paddingBottom: '1.5rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
        }}>

          {/* Category Tabs */}
          <div className="scrollable-tabs">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '0.6rem 1.25rem',
                  borderRadius: 'var(--radius-full)',
                  border: activeCategory === cat ? '1px solid var(--accent-teal)' : '1px solid var(--border-glass)',
                  background: activeCategory === cat ? 'rgba(20, 184, 166, 0.18)' : 'rgba(255, 255, 255, 0.04)',
                  color: activeCategory === cat ? 'var(--accent-teal)' : 'var(--text-muted)',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.25s ease'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Local Search Input */}
          <div style={{ position: 'relative', width: '280px' }}>
            <input
              type="text"
              placeholder="Search destination..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.65rem 1rem 0.65rem 2.5rem',
                borderRadius: 'var(--radius-full)',
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid var(--border-glass)',
                color: '#fff',
                fontSize: '0.88rem',
                outline: 'none'
              }}
            />
            <Compass style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', width: '16px', height: '16px', color: 'var(--text-muted)' }} />
          </div>
        </div>

        {/* Destination Cards Grid */}
        {filteredDestinations.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 1rem', background: 'rgba(15, 23, 42, 0.4)', borderRadius: 'var(--radius-lg)' }}>
            <Sparkles style={{ width: '40px', height: '40px', color: 'var(--accent-gold)', marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.4rem', color: '#fff', marginBottom: '0.5rem' }}>No Escapes Found</h3>
            <p style={{ color: 'var(--text-muted)' }}>Try adjusting your search criteria or category filter.</p>
          </div>
        ) : (
          <div className="grid-destinations">
            {filteredDestinations.map(item => (
              <div
                key={item.id}
                className="glass-panel"
                style={{
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column'
                }}
                onClick={() => onSelectDestination(item)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(6, 182, 212, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-card)';
                }}
              >
                {/* Image Container */}
                <div style={{ position: 'relative', height: '240px', overflow: 'hidden' }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }}
                  />
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(7, 12, 24, 0.3) 0%, rgba(7, 12, 24, 0.8) 100%)'
                  }} />

                  {/* Top Badges */}
                  <div style={{ position: 'absolute', top: '1rem', left: '1rem', right: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="badge badge-gold">{item.badge}</span>
                    <button
                      onClick={(e) => toggleFavorite(item.id, e)}
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        background: 'rgba(7, 12, 24, 0.6)',
                        backdropFilter: 'blur(8px)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        color: favorites[item.id] ? '#f43f5e' : '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        transition: 'transform 0.2s'
                      }}
                    >
                      <Heart style={{ width: '18px', height: '18px', fill: favorites[item.id] ? '#f43f5e' : 'none' }} />
                    </button>
                  </div>

                  {/* Rating & Country */}
                  <div style={{ position: 'absolute', bottom: '1rem', left: '1rem', right: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                    <div>
                      <span style={{ fontSize: '0.8rem', color: 'var(--accent-teal)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <MapPin style={{ width: '14px', height: '14px' }} />
                        {item.country} • {item.region}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', background: 'rgba(7,12,24,0.7)', padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-full)', backdropFilter: 'blur(4px)' }}>
                      <Star style={{ width: '14px', height: '14px', color: '#fbbf24', fill: '#fbbf24' }} />
                      <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff' }}>{item.rating}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>({item.reviewsCount})</span>
                    </div>
                  </div>
                </div>

                {/* Body Content */}
                <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <h3 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '1.25rem', lineHeight: 1.3 }}>
                    {item.title}
                  </h3>

                  {/* Highlights list */}
                  <div style={{ marginBottom: '1.5rem', flexGrow: 1, color: 'var(--text-muted)' }}>
                    {item.highlights.slice(0, 2).map((h, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.4rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        <Check style={{ width: '14px', height: '14px', color: 'var(--text-muted)', flexShrink: 0, marginTop: '2px' }} />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* Card Footer: Price & CTA */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '1rem',
                    borderTop: '1px solid rgba(255, 255, 255, 0.08)'
                  }}>
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Starting from</span>
                      <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff', fontFamily: 'var(--font-heading)' }}>
                        ${item.price.toLocaleString()}
                        <span style={{ fontSize: '0.8rem', fontWeight: 400, color: 'var(--text-muted)' }}> / guest</span>
                      </span>
                    </div>

                    <button
                      className="btn btn-outline"
                      style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                      onClick={(e) => {
                        e.stopPropagation();
                        onBookDestination(item);
                      }}
                    >
                      Book Escape
                      <ChevronRight style={{ width: '14px', height: '14px' }} />
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
