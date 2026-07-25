import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Destinations from './components/Destinations';
import DestinationModal from './components/DestinationModal';
import TripBuilder from './components/TripBuilder';
import Packages from './components/Packages';
import Perks from './components/Perks';
import ClimateGuide from './components/ClimateGuide';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

export default function App() {
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingInitialItem, setBookingInitialItem] = useState(null);
  const [searchFilter, setSearchFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const handleOpenBooking = (item = null) => {
    setBookingInitialItem(item);
    setBookingModalOpen(true);
  };

  const handleSearchSubmit = (destinationQuery, styleCategory) => {
    setSearchFilter(destinationQuery);
    setCategoryFilter(styleCategory === 'All Styles' ? 'All' : styleCategory);
  };

  return (
    <div className="app-main" style={{ background: 'var(--bg-dark)', minHeight: '100vh' }}>
      
      {/* Navigation */}
      <Navbar onOpenBooking={() => handleOpenBooking()} />

      {/* Hero Section */}
      <Hero
        onOpenBooking={() => handleOpenBooking()}
        onSearchSubmit={handleSearchSubmit}
      />

      {/* Filterable Destinations Showcase */}
      <Destinations
        onSelectDestination={(dest) => setSelectedDestination(dest)}
        onBookDestination={(dest) => handleOpenBooking(dest)}
        searchFilter={searchFilter}
        categoryFilter={categoryFilter}
      />

      {/* Interactive Custom Trip Builder */}
      <TripBuilder
        onRequestQuote={(data) => handleOpenBooking()}
      />

      {/* Flagship Curated Packages */}
      <Packages
        onBookPackage={(pkg) => handleOpenBooking(pkg)}
      />

      {/* Brand Perks & Guarantees */}
      <Perks />

      {/* Climate & Weather Guide */}
      <ClimateGuide />

      {/* Guest Reviews & Testimonials */}
      <Testimonials />

      {/* Private VIP Club Newsletter */}
      <Newsletter />

      {/* Footer */}
      <Footer onOpenBooking={() => handleOpenBooking()} />

      {/* Destination In-Depth Detail Modal */}
      <DestinationModal
        destination={selectedDestination}
        onClose={() => setSelectedDestination(null)}
        onBookNow={(dest) => handleOpenBooking(dest)}
      />

      {/* Booking & Consultation Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        initialItem={bookingInitialItem}
      />

    </div>
  );
}
