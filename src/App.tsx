import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Search, MapPin, Calendar, Users, ArrowRight, Star, ShieldCheck, Phone } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import TourCard from './components/TourCard';
import TourDetails from './components/TourDetails';
import BookingModal from './components/BookingModal';
import { TOURS, DESTINATIONS, REVIEWS } from './constants';
import { Tour } from './types';

const App = () => {
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleTourClick = (tour: Tour) => {
    setSelectedTour(tour);
  };

  const handleBookClick = () => {
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video/Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1539768942893-daf53e448371?auto=format&fit=crop&q=80&w=2000"
            alt="Egypt Red Sea"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ocean/60 via-ocean/30 to-ocean/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 bg-teal/20 backdrop-blur-md border border-teal/30 rounded-full text-teal font-bold text-sm tracking-widest uppercase mb-6">
              Elite Red Sea Travel
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold leading-tight mb-6">
              Discover the Magic <br />
              <span className="text-teal italic">of Ancient Egypt</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
              Premium tours, luxury excursions, and unforgettable adventures in Hurghada and Sharm El-Sheikh.
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <div className="glass p-4 rounded-3xl grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
              <div className="flex items-center gap-3 px-4 md:border-r border-white/10 text-left">
                <MapPin className="text-teal" size={20} />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Location</p>
                  <p className="text-sm font-semibold">Where to go?</p>
                </div>
              </div>
              <div className="flex items-center gap-3 px-4 md:border-r border-white/10 text-left">
                <Calendar className="text-teal" size={20} />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Date</p>
                  <p className="text-sm font-semibold">When?</p>
                </div>
              </div>
              <div className="flex items-center gap-3 px-4 text-left">
                <Users className="text-teal" size={20} />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Guests</p>
                  <p className="text-sm font-semibold">How many?</p>
                </div>
              </div>
              <button className="btn-primary w-full h-full flex items-center justify-center gap-2">
                <Search size={20} />
                <span>Search</span>
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex items-center justify-center gap-4 pt-8"
          >
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`https://i.pravatar.cc/150?u=${i}`}
                  alt="User"
                  className="w-10 h-10 rounded-full border-2 border-ocean"
                />
              ))}
            </div>
            <p className="text-sm font-medium">
              <span className="text-teal font-bold">2,500+</span> happy tourists this month
            </p>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center p-1">
            <div className="w-1 h-2 bg-white rounded-full" />
          </div>
        </div>
      </section>

      {/* Top Destinations */}
      <section className="py-24 bg-gray-50" id="destinations">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="space-y-4">
              <span className="text-teal font-bold tracking-widest uppercase text-sm">Explore Egypt</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-ocean">Top Destinations</h2>
            </div>
            <button className="flex items-center gap-2 text-ocean font-bold hover:text-teal transition-colors group">
              View All Destinations <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {DESTINATIONS.map((dest, i) => (
              <motion.div
                key={dest.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="relative h-[400px] rounded-3xl overflow-hidden group cursor-pointer"
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean/90 via-ocean/20 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full p-8 space-y-2">
                  <span className="text-teal font-bold text-sm">{dest.tourCount} Tours</span>
                  <h3 className="text-3xl font-serif font-bold text-white">{dest.name}</h3>
                  <p className="text-gray-300 text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {dest.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Tours */}
      <section className="py-24" id="tours">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-teal font-bold tracking-widest uppercase text-sm">Handpicked for you</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-ocean">Featured Experiences</h2>
            <p className="text-gray-500">Discover our most popular activities and tours, curated for luxury and adventure seekers.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {TOURS.map((tour) => (
              <div key={tour.id} onClick={() => handleTourClick(tour)} className="cursor-pointer">
                <TourCard tour={tour} />
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button className="btn-secondary">Explore All Tours</button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-ocean text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&q=80&w=1000"
            alt="Pattern"
            className="w-full h-full object-cover grayscale"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <span className="text-teal font-bold tracking-widest uppercase text-sm">The Yallatrip Advantage</span>
                <h2 className="text-4xl md:text-5xl font-serif font-bold">Why Travel With Us?</h2>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { title: 'Elite Guides', desc: 'Expert local guides with deep historical knowledge.' },
                  { title: 'Luxury Fleet', desc: 'Travel in comfort with our premium vehicles and yachts.' },
                  { title: 'Secure Booking', desc: 'Safe and transparent booking process with 24/7 support.' },
                  { title: 'Custom Tours', desc: 'Tailor-made experiences designed just for you.' }
                ].map((item, i) => (
                  <div key={i} className="space-y-3">
                    <div className="w-12 h-12 bg-teal/20 rounded-2xl flex items-center justify-center text-teal">
                      <ShieldCheck size={24} />
                    </div>
                    <h4 className="text-xl font-bold">{item.title}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000"
                  alt="Experience"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 glass p-8 rounded-3xl hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="text-4xl font-bold text-teal">15+</div>
                  <div className="text-sm font-medium">
                    Years of <br /> Excellence
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-teal font-bold tracking-widest uppercase text-sm">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-ocean">What Our Guests Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review) => (
              <div key={review.id} className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 space-y-6">
                <div className="flex gap-1 text-coral">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-600 italic leading-relaxed">"{review.comment}"</p>
                <div className="flex items-center gap-4 pt-4 border-t border-gray-50">
                  <img src={review.avatar} alt={review.userName} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-ocean">{review.userName}</h4>
                    <p className="text-xs text-gray-400">{review.userCountry}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-teal rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
               <img src="https://images.unsplash.com/photo-1539768942893-daf53e448371?auto=format&fit=crop&q=80&w=1000" alt="Pattern" className="w-full h-full object-cover" />
            </div>
            <div className="relative z-10 max-w-2xl space-y-8">
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight">
                Get Exclusive <br /> Travel Offers
              </h2>
              <p className="text-white/80 text-lg">
                Subscribe to our newsletter and receive 10% off your first booking.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 bg-white/10 border border-white/20 backdrop-blur-md rounded-full px-8 py-4 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30"
                />
                <button className="bg-white text-teal px-10 py-4 rounded-full font-bold hover:bg-ocean hover:text-white transition-all duration-300">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/201234567890"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-50"
      >
        <Phone size={32} />
      </a>

      {/* Overlays */}
      <AnimatePresence>
        {selectedTour && (
          <TourDetails
            tour={selectedTour}
            onClose={() => setSelectedTour(null)}
            onBook={handleBookClick}
          />
        )}
      </AnimatePresence>

      {selectedTour && (
        <BookingModal
          tour={selectedTour}
          isOpen={isBookingOpen}
          onClose={() => setIsBookingOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
