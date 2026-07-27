import React, { useState } from 'react';
import { X, Calendar, Users, ShieldCheck, Sparkles, Check, Phone, Mail, User, Clock, CreditCard, ChevronDown } from 'lucide-react';
import { DESTINATIONS } from '../data/travelData';

export default function BookingModal({ isOpen, onClose, initialItem }) {
  if (!isOpen) return null;

  const [selectedDestination, setSelectedDestination] = useState(
    initialItem ? initialItem.title : DESTINATIONS[0].title
  );
  const [guests, setGuests] = useState(2);
  const [travelDate, setTravelDate] = useState('2026-10-15');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  
  // Add-ons
  const [addOns, setAddOns] = useState({
    privateJet: false,
    loungeAccess: true,
    privateChef: false,
    travelInsurance: true
  });

  const [isSuccess, setIsSuccess] = useState(false);

  const foundItem = DESTINATIONS.find(d => d.title === selectedDestination) || DESTINATIONS[0];
  const basePrice = foundItem ? foundItem.price : 3500;
  
  let addOnsTotal = 0;
  if (addOns.privateJet) addOnsTotal += 2200;
  if (addOns.loungeAccess) addOnsTotal += 150;
  if (addOns.privateChef) addOnsTotal += 600;
  if (addOns.travelInsurance) addOnsTotal += 250;

  const totalEstimate = (basePrice * guests) + addOnsTotal;

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setIsSuccess(true);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '720px' }}>
        
        {/* Header */}
        <div style={{
          padding: '1.5rem 2rem',
          borderBottom: '1px solid var(--border-glass)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'rgba(15, 23, 42, 0.9)'
        }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--accent-teal)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              ✦ Priority Concierge Booking
            </div>
            <h2 style={{ fontSize: '1.5rem', color: '#fff' }}>Reserve Your Custom Escape</h2>
          </div>
          <button
            onClick={onClose}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <X style={{ width: '18px', height: '18px' }} />
          </button>
        </div>

        {/* Content */}
        <div className="booking-modal-body" style={{ padding: '2rem' }}>
          {!isSuccess ? (
            <form onSubmit={handleBookingSubmit}>
              
              {/* Destination Selector */}
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem', fontWeight: 600 }}>
                  Select Target Destination or Package
                </label>
                <div style={{ position: 'relative' }}>
                  <select
                    value={selectedDestination}
                    onChange={(e) => setSelectedDestination(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.8rem 2.8rem 0.8rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(255, 255, 255, 0.06)',
                      border: '1px solid var(--border-glass)',
                      color: '#fff',
                      fontSize: '0.92rem',
                      outline: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    {DESTINATIONS.map(d => (
                      <option key={d.id} value={d.title} style={{ background: '#0f172a' }}>
                        {d.title} (${d.price.toLocaleString()} / guest)
                      </option>
                    ))}
                  </select>
                  <ChevronDown style={{
                    position: 'absolute',
                    right: '1.2rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    pointerEvents: 'none',
                    color: '#ffffff',
                    width: '18px',
                    height: '18px'
                  }} />
                </div>
              </div>

              {/* Grid: Date & Guests */}
              <div className="booking-modal-grid-2" style={{ marginBottom: '1.25rem' }}>
                <div style={{ minWidth: 0 }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem', fontWeight: 600 }}>
                    Target Departure Date
                  </label>
                  <input
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    style={{
                      width: '100%',
                      minWidth: 0,
                      padding: '0.8rem 0.75rem',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(255, 255, 255, 0.06)',
                      border: '1px solid var(--border-glass)',
                      color: '#fff',
                      fontSize: '0.9rem',
                      outline: 'none',
                      colorScheme: 'dark'
                    }}
                  />
                </div>

                <div style={{ minWidth: 0 }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.4rem', fontWeight: 600 }}>
                    Number of Guests
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="12"
                    value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value) || 1)}
                    style={{
                      width: '100%',
                      minWidth: 0,
                      padding: '0.8rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(255, 255, 255, 0.06)',
                      border: '1px solid var(--border-glass)',
                      color: '#fff',
                      fontSize: '0.9rem',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              {/* Add-ons selection */}
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.6rem', fontWeight: 600 }}>
                  Enhance Your Journey (Bespoke Add-ons)
                </label>

                <div className="booking-modal-addons-grid">
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.65rem 0.85rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(255,255,255,0.06)', cursor: 'pointer', fontSize: '0.85rem', color: '#fff' }}>
                    <input
                      type="checkbox"
                      checked={addOns.privateJet}
                      onChange={(e) => setAddOns({ ...addOns, privateJet: e.target.checked })}
                    />
                    Private Jet Charter (+$2,200)
                  </label>

                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.65rem 0.85rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(255,255,255,0.06)', cursor: 'pointer', fontSize: '0.85rem', color: '#fff' }}>
                    <input
                      type="checkbox"
                      checked={addOns.loungeAccess}
                      onChange={(e) => setAddOns({ ...addOns, loungeAccess: e.target.checked })}
                    />
                    VIP Lounge Access (+$150)
                  </label>

                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.65rem 0.85rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(255,255,255,0.06)', cursor: 'pointer', fontSize: '0.85rem', color: '#fff' }}>
                    <input
                      type="checkbox"
                      checked={addOns.privateChef}
                      onChange={(e) => setAddOns({ ...addOns, privateChef: e.target.checked })}
                    />
                    In-Villa Private Chef (+$600)
                  </label>

                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.65rem 0.85rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(255,255,255,0.06)', cursor: 'pointer', fontSize: '0.85rem', color: '#fff' }}>
                    <input
                      type="checkbox"
                      checked={addOns.travelInsurance}
                      onChange={(e) => setAddOns({ ...addOns, travelInsurance: e.target.checked })}
                    />
                    Comprehensive Protection (+$250)
                  </label>
                </div>
              </div>

              {/* Personal Details */}
              <div className="booking-modal-grid-2" style={{ marginBottom: '1.5rem' }}>
                <input
                  type="text"
                  placeholder="Full Name *"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: 'var(--radius-md)', background: 'rgba(255, 255, 255, 0.06)', border: '1px solid var(--border-glass)', color: '#fff', outline: 'none', fontSize: '0.9rem' }}
                />
                <input
                  type="email"
                  placeholder="Email Address *"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: 'var(--radius-md)', background: 'rgba(255, 255, 255, 0.06)', border: '1px solid var(--border-glass)', color: '#fff', outline: 'none', fontSize: '0.9rem' }}
                />
              </div>

              {/* Price Calculation Box */}
              <div style={{
                background: 'rgba(20, 184, 166, 0.12)',
                border: '1px solid rgba(20, 184, 166, 0.3)',
                padding: '1.25rem',
                borderRadius: 'var(--radius-md)',
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.75rem'
              }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--accent-teal)', textTransform: 'uppercase', fontWeight: 700 }}>Total Estimated Investment</span>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff', fontFamily: 'var(--font-heading)' }}>
                    ${totalEstimate.toLocaleString()}
                  </div>
                </div>

                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'right' }}>
                  No payment charged now.<br />Concierge confirmation first.
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.9rem' }}>
                <Sparkles style={{ width: '18px', height: '18px' }} />
                Submit Reservation Inquiry
              </button>

            </form>
          ) : (
            <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(20, 184, 166, 0.2)', border: '2px solid var(--accent-teal)', color: 'var(--accent-teal)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                <Check style={{ width: '36px', height: '36px' }} />
              </div>
              <h3 style={{ fontSize: '1.8rem', color: '#fff', marginBottom: '0.5rem' }}>Reservation Inquiry Received!</h3>
              <p style={{ color: 'var(--text-muted)', maxWidth: '480px', margin: '0 auto 2rem auto', fontSize: '0.95rem' }}>
                Thank you, <strong>{name || 'Valued Guest'}</strong>. A dedicated Senior Travel Director has been assigned to lock in your dates for <strong>{selectedDestination}</strong>.
              </p>
              <button className="btn btn-gold" onClick={() => { setIsSuccess(false); onClose(); }}>
                Done & Return to Site
              </button>
            </div>
          )}
        </div>

        <style>{`
          .booking-modal-grid-2 {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
          }
          .booking-modal-addons-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 0.75rem;
          }
          @media (max-width: 600px) {
            .booking-modal-body {
              padding: 1.25rem !important;
            }
            .booking-modal-grid-2,
            .booking-modal-addons-grid {
              grid-template-columns: 1fr !important;
              gap: 0.85rem !important;
            }
          }
        `}</style>

      </div>
    </div>
  );
}
