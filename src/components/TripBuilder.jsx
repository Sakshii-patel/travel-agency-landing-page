import React, { useState } from 'react';
import { Sparkles, ArrowRight, Check, Sliders, RefreshCw, ChevronDown } from 'lucide-react';

export default function TripBuilder({ onRequestQuote }) {
  const [step, setStep] = useState(1);
  const [selectedVibe, setSelectedVibe] = useState('Romantic & Honeymoon');
  const [selectedRegion, setSelectedRegion] = useState('South Asia & Indian Ocean');
  const [selectedDuration, setSelectedDuration] = useState('7 - 10 Days');
  const [selectedPreferences, setSelectedPreferences] = useState(['Overwater Villa', '24/7 Personal Butler']);
  const [guestCount, setGuestCount] = useState(2);
  const [submitted, setSubmitted] = useState(false);

  const vibes = [
    { title: 'Romantic & Honeymoon', desc: 'Overwater suites, private sunset cruises & candlelit beach dining', icon: '💖' },
    { title: 'Ultra Luxury Beach', desc: 'Private island villas, superyacht charters & coral reef sanctuaries', icon: '🏝️' },
    { title: 'Alpine Ski & Glaciers', desc: 'Ski-in timber chalets, helicopter peak tours & thermal spa luxury', icon: '🏔️' },
    { title: 'Wildlife Safari', desc: 'High-canvas luxury suites, hot air balloons & Big Five tracking', icon: '🦁' },
    { title: 'Cultural Immersion', desc: 'Private Ryokan stays, exclusive temple access & Michelin dining', icon: '⛩️' }
  ];

  const regions = [
    { title: 'South Asia & Indian Ocean', sample: 'Maldives, Seychelles, Sri Lanka' },
    { title: 'European Alps & Riviera', sample: 'Switzerland, Amalfi Coast, Santorini' },
    { title: 'East Asia Heritage', sample: 'Kyoto, Tokyo, Bhutan' },
    { title: 'East Africa Wildlife', sample: 'Serengeti, Ngorongoro, Zanzibar' },
    { title: 'South American Fjords', sample: 'Patagonia, Peru, Galapagos' }
  ];

  const preferencesList = [
    'Private Jet / First-Class Flight Charter',
    'Overwater Villa / Private Island Suite',
    '24/7 Personal Butler & Concierge',
    'Michelin-Starred Culinary Experiences',
    'Helicopter & Superyacht Transfers',
    'Unlimited Spa & Wellness Treatments'
  ];

  const togglePref = (pref) => {
    if (selectedPreferences.includes(pref)) {
      setSelectedPreferences(selectedPreferences.filter(p => p !== pref));
    } else {
      setSelectedPreferences([...selectedPreferences, pref]);
    }
  };

  // Price estimate calculation logic
  const basePricePerDay = selectedVibe.includes('Ultra Luxury') ? 950 : 750;
  const daysNum = parseInt(selectedDuration) || 8;
  const prefMultiplier = 1 + (selectedPreferences.length * 0.15);
  const calculatedEstimate = Math.round(basePricePerDay * daysNum * guestCount * prefMultiplier);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="trip-builder" className="section-padding" style={{ background: 'linear-gradient(180deg, #070c18 0%, #0d1527 50%, #070c18 100%)' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3rem auto' }}>
          <div className="section-tag" style={{ background: 'rgba(251, 191, 36, 0.12)', border: '1px solid rgba(251, 191, 36, 0.3)', color: '#fbbf24' }}>
            <Sliders style={{ width: '14px', height: '14px' }} />
            Interactive Bespoke Concierge
          </div>
          <h2 className="section-title">
            Design Your Tailormade Expedition <br />
            <span className="gradient-gold-text">Instant Quote & AI Itinerary</span>
          </h2>
          <p className="section-subtitle">
            Configure your dream journey in 4 simple steps to receive a customized price estimate and personalized trip plan from our senior concierges.
          </p>
        </div>

        {/* Wizard Container */}
        <div className="glass-panel wizard-card" style={{
          maxWidth: '960px',
          margin: '0 auto',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid rgba(255, 255, 255, 0.15)'
        }}>

          {/* Stepper Progress Header */}
          <div className="stepper-header" style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: '2rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            paddingBottom: '1.25rem',
            gap: '2.5rem',
            flexWrap: 'wrap'
          }}>
            {[1, 2, 3, 4].map(s => (
              <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: step >= s ? 1 : 0.4 }}>
                <div style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  background: step >= s ? 'var(--gradient-gold)' : 'rgba(255, 255, 255, 0.1)',
                  color: step >= s ? '#070c18' : '#fff',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.9rem',
                  flexShrink: 0
                }}>
                  {s}
                </div>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: step >= s ? '#fff' : 'var(--text-muted)' }} className="desktop-only">
                  {s === 1 && 'Travel Vibe'}
                  {s === 2 && 'Region & Dates'}
                  {s === 3 && 'Amenities'}
                  {s === 4 && 'Quote Preview'}
                </span>
              </div>
            ))}
          </div>

          {/* Step 1: Vibe */}
          {step === 1 && (
            <div>
              <h3 style={{ fontSize: '1.3rem', color: '#fff', marginBottom: '0.5rem' }}>Step 1: Select Your Travel Vibe</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.88rem' }}>What style of expedition inspires you today?</p>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                {vibes.map(v => (
                  <div
                    key={v.title}
                    className="option-card"
                    onClick={() => setSelectedVibe(v.title)}
                    style={{
                      padding: '1.15rem',
                      borderRadius: 'var(--radius-md)',
                      background: selectedVibe === v.title ? 'rgba(251, 191, 36, 0.12)' : 'rgba(255, 255, 255, 0.04)',
                      border: selectedVibe === v.title ? '1px solid #fbbf24' : '1px solid rgba(255, 255, 255, 0.08)',
                      cursor: 'pointer'
                    }}
                  >
                    <div className="icon-pop" style={{ fontSize: '1.8rem', marginBottom: '0.4rem', transition: 'transform 0.3s ease' }}>{v.icon}</div>
                    <div style={{ fontWeight: 700, color: '#fff', fontSize: '1rem', marginBottom: '0.2rem' }}>{v.title}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{v.desc}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button className="btn btn-gold" onClick={() => setStep(2)}>
                  Continue to Region
                  <ArrowRight style={{ width: '16px', height: '16px' }} />
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Region & Guest Count */}
          {step === 2 && (
            <div>
              <h3 style={{ fontSize: '1.3rem', color: '#fff', marginBottom: '0.5rem' }}>Step 2: Region & Travel Group</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.88rem' }}>Where in the world would you like to escape?</p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                {regions.map(r => (
                  <div
                    key={r.title}
                    className="option-card"
                    onClick={() => setSelectedRegion(r.title)}
                    style={{
                      padding: '1.15rem',
                      borderRadius: 'var(--radius-md)',
                      background: selectedRegion === r.title ? 'rgba(20, 184, 166, 0.15)' : 'rgba(255, 255, 255, 0.04)',
                      border: selectedRegion === r.title ? '1px solid var(--accent-teal)' : '1px solid rgba(255, 255, 255, 0.08)',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ fontWeight: 700, color: '#fff', fontSize: '0.95rem', marginBottom: '0.2rem' }}>{r.title}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--accent-teal)' }}>{r.sample}</div>
                  </div>
                ))}
              </div>

              {/* Group & Duration controls */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Number of Guests</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => setGuestCount(Math.max(1, guestCount - 1))}
                      style={{ padding: '0.5rem 1rem' }}
                    >-</button>
                    <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff' }}>{guestCount} Guests</span>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => setGuestCount(guestCount + 1)}
                      style={{ padding: '0.5rem 1rem' }}
                    >+</button>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Trip Duration</label>
                  <div style={{ position: 'relative' }}>
                    <select
                      value={selectedDuration}
                      onChange={(e) => setSelectedDuration(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.75rem 2.8rem 0.75rem 1rem',
                        borderRadius: 'var(--radius-md)',
                        background: 'rgba(255, 255, 255, 0.06)',
                        border: '1px solid var(--border-glass)',
                        color: '#fff',
                        fontSize: '0.9rem',
                        outline: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      <option value="5 - 7 Days" style={{ background: '#0f172a' }}>5 - 7 Days (Short Getaway)</option>
                      <option value="7 - 10 Days" style={{ background: '#0f172a' }}>7 - 10 Days (Signature)</option>
                      <option value="10 - 14 Days" style={{ background: '#0f172a' }}>10 - 14 Days (Grand Voyage)</option>
                      <option value="14+ Days" style={{ background: '#0f172a' }}>14+ Days (World Odyssey)</option>
                    </select>
                    <ChevronDown style={{
                      position: 'absolute',
                      right: '1rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      pointerEvents: 'none',
                      color: '#ffffff',
                      width: '18px',
                      height: '18px'
                    }} />
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
                <button className="btn btn-outline" onClick={() => setStep(1)}>Back</button>
                <button className="btn btn-gold" onClick={() => setStep(3)}>
                  Continue to Amenities
                  <ArrowRight style={{ width: '16px', height: '16px' }} />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Amenities & Perks */}
          {step === 3 && (
            <div>
              <h3 style={{ fontSize: '1.3rem', color: '#fff', marginBottom: '0.5rem' }}>Step 3: Signature Amenities & Service Tiers</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.88rem' }}>Select inclusions to customize your quote.</p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem', marginBottom: '2rem' }}>
                {preferencesList.map(pref => {
                  const isChecked = selectedPreferences.includes(pref);
                  return (
                    <div
                      key={pref}
                      className="option-card"
                      onClick={() => togglePref(pref)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        padding: '0.9rem 1rem',
                        borderRadius: 'var(--radius-md)',
                        background: isChecked ? 'rgba(6, 182, 212, 0.15)' : 'rgba(255, 255, 255, 0.04)',
                        border: isChecked ? '1px solid var(--accent-cyan)' : '1px solid rgba(255, 255, 255, 0.08)',
                        cursor: 'pointer'
                      }}
                    >
                      <div style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '6px',
                        background: isChecked ? 'var(--accent-cyan)' : 'transparent',
                        border: isChecked ? 'none' : '1px solid rgba(255, 255, 255, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        {isChecked && <Check style={{ width: '13px', height: '13px', color: '#070c18' }} />}
                      </div>
                      <span style={{ fontSize: '0.88rem', color: isChecked ? '#fff' : 'var(--text-muted)', fontWeight: 500 }}>{pref}</span>
                    </div>
                  );
                })}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
                <button className="btn btn-outline" onClick={() => setStep(2)}>Back</button>
                <button className="btn btn-gold" onClick={() => setStep(4)}>
                  Generate Instant Quote
                  <Sparkles style={{ width: '16px', height: '16px' }} />
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Quote Preview & Submission (Fully Responsive) */}
          {step === 4 && (
            <div>
              {!submitted ? (
                <div>
                  
                  {/* Total Value Display */}
                  <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <span className="badge badge-gold" style={{ marginBottom: '0.5rem', display: 'inline-block' }}>Estimated Trip Value</span>
                    <div style={{
                      fontSize: 'clamp(2rem, 5vw, 3.2rem)',
                      fontWeight: 800,
                      color: '#fff',
                      fontFamily: 'var(--font-heading)',
                      lineHeight: 1.15
                    }}>
                      ${calculatedEstimate.toLocaleString()}
                    </div>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 400, display: 'block', marginTop: '0.3rem' }}>
                      total estimated value for {guestCount} travelers
                    </span>
                  </div>

                  {/* Itinerary Summary Cards */}
                  <div style={{
                    background: 'rgba(255, 255, 255, 0.04)',
                    padding: '1.25rem',
                    borderRadius: 'var(--radius-md)',
                    marginBottom: '2rem',
                    border: '1px solid var(--border-glass)'
                  }}>
                    <h4 style={{ color: 'var(--accent-teal)', marginBottom: '0.85rem', fontSize: '0.95rem' }}>✦ Selected Itinerary Summary</h4>
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                      gap: '0.85rem',
                      fontSize: '0.85rem'
                    }}>
                      <div style={{ background: 'rgba(0,0,0,0.2)', padding: '0.6rem 0.8rem', borderRadius: '8px' }}>
                        <strong style={{ color: '#fff', display: 'block', fontSize: '0.75rem', textTransform: 'uppercase' }}>Vibe</strong>
                        <span style={{ color: 'var(--text-muted)' }}>{selectedVibe}</span>
                      </div>
                      <div style={{ background: 'rgba(0,0,0,0.2)', padding: '0.6rem 0.8rem', borderRadius: '8px' }}>
                        <strong style={{ color: '#fff', display: 'block', fontSize: '0.75rem', textTransform: 'uppercase' }}>Region</strong>
                        <span style={{ color: 'var(--text-muted)' }}>{selectedRegion}</span>
                      </div>
                      <div style={{ background: 'rgba(0,0,0,0.2)', padding: '0.6rem 0.8rem', borderRadius: '8px' }}>
                        <strong style={{ color: '#fff', display: 'block', fontSize: '0.75rem', textTransform: 'uppercase' }}>Duration</strong>
                        <span style={{ color: 'var(--text-muted)' }}>{selectedDuration}</span>
                      </div>
                      <div style={{ background: 'rgba(0,0,0,0.2)', padding: '0.6rem 0.8rem', borderRadius: '8px' }}>
                        <strong style={{ color: '#fff', display: 'block', fontSize: '0.75rem', textTransform: 'uppercase' }}>Group</strong>
                        <span style={{ color: 'var(--text-muted)' }}>{guestCount} Guests</span>
                      </div>
                    </div>
                  </div>

                  {/* Responsive Form */}
                  <form onSubmit={handleSubmit}>
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                      gap: '1rem',
                      marginBottom: '1.25rem'
                    }}>
                      <input
                        type="text"
                        placeholder="Your Full Name *"
                        required
                        style={{
                          width: '100%',
                          padding: '0.8rem 1rem',
                          borderRadius: 'var(--radius-md)',
                          background: 'rgba(255, 255, 255, 0.06)',
                          border: '1px solid var(--border-glass)',
                          color: '#fff',
                          outline: 'none',
                          fontSize: '0.9rem'
                        }}
                      />
                      <input
                        type="email"
                        placeholder="Email Address *"
                        required
                        style={{
                          width: '100%',
                          padding: '0.8rem 1rem',
                          borderRadius: 'var(--radius-md)',
                          background: 'rgba(255, 255, 255, 0.06)',
                          border: '1px solid var(--border-glass)',
                          color: '#fff',
                          outline: 'none',
                          fontSize: '0.9rem'
                        }}
                      />
                    </div>

                    <div className="step4-actions" style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      marginTop: '1.5rem',
                      flexWrap: 'wrap'
                    }}>
                      <button
                        type="button"
                        className="btn btn-outline"
                        onClick={() => setStep(3)}
                        style={{ padding: '0.65rem 1.25rem', fontSize: '0.88rem' }}
                      >
                        Modify Configuration
                      </button>
                      <button
                        type="submit"
                        className="btn btn-gold"
                        style={{ padding: '0.65rem 1.4rem', fontSize: '0.88rem' }}
                      >
                        Request Detailed Proposal
                        <ArrowRight style={{ width: '15px', height: '15px' }} />
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                  <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(20, 184, 166, 0.2)', border: '2px solid var(--accent-teal)', color: 'var(--accent-teal)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                    <Check style={{ width: '32px', height: '32px' }} />
                  </div>
                  <h3 style={{ fontSize: '1.8rem', color: '#fff', marginBottom: '0.75rem' }}>Custom Expedition Requested!</h3>
                  <p style={{ color: 'var(--text-muted)', maxWidth: '540px', margin: '0 auto 2rem auto', fontSize: '0.95rem' }}>
                    Our Senior Concierge Team is synthesizing your tailored itinerary for <strong>{selectedRegion}</strong>. Expect a formal proposal within 4 hours.
                  </p>
                  <button className="btn btn-outline" onClick={() => { setSubmitted(false); setStep(1); }}>
                    <RefreshCw style={{ width: '16px', height: '16px' }} />
                    Build Another Configuration
                  </button>
                </div>
              )}
            </div>
          )}

        </div>
      </div>

      <style>{`
        .wizard-card {
          padding: 2.5rem;
        }
        @media (max-width: 768px) {
          .wizard-card {
            padding: 1.25rem !important;
          }
          .stepper-header {
            justify-content: center !important;
            gap: 1.25rem !important;
          }
          .step4-actions {
            flex-direction: column;
            align-items: stretch !important;
          }
        }
      `}</style>
    </section>
  );
}
