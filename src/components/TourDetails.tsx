import React from 'react';
import { motion } from 'motion/react';
import { X, MapPin, Clock, Star, Check, Info, Users, Globe, ArrowLeft } from 'lucide-react';
import { Tour } from '../types';

interface TourDetailsProps {
  tour: Tour;
  onClose: () => void;
  onBook: () => void;
}

const TourDetails: React.FC<TourDetailsProps> = ({ tour, onClose, onBook }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] bg-white overflow-y-auto"
    >
      {/* Hero Header */}
      <div className="relative h-[60vh] md:h-[70vh]">
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ocean/40 via-transparent to-white" />
        
        <div className="absolute top-8 left-8 flex gap-4">
          <button
            onClick={onClose}
            className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white hover:text-ocean transition-all"
          >
            <ArrowLeft size={24} />
          </button>
        </div>

        <div className="absolute bottom-12 left-0 w-full px-6">
          <div className="max-w-7xl mx-auto space-y-4">
            <div className="flex flex-wrap gap-3">
              <span className="bg-teal px-4 py-1 rounded-full text-white text-xs font-bold uppercase tracking-widest">
                {tour.category}
              </span>
              <span className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-white text-xs font-bold uppercase tracking-widest">
                {tour.destination}
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-ocean leading-tight max-w-4xl">
              {tour.title}
            </h1>
            <div className="flex items-center gap-6 text-ocean font-medium">
              <div className="flex items-center gap-2">
                <Star className="text-coral" size={20} fill="currentColor" />
                <span>{tour.rating} ({tour.reviewsCount} Reviews)</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="text-teal" size={20} />
                <span>{tour.duration}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-16">
            {/* Overview */}
            <section className="space-y-6">
              <h2 className="text-3xl font-serif font-bold text-ocean">Tour Overview</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                {tour.description}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
                {tour.highlights.map((highlight, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl">
                    <div className="w-8 h-8 bg-teal/10 text-teal rounded-full flex items-center justify-center shrink-0">
                      <Check size={18} />
                    </div>
                    <span className="font-medium text-ocean">{highlight}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Itinerary */}
            {tour.itinerary.length > 0 && (
              <section className="space-y-8">
                <h2 className="text-3xl font-serif font-bold text-ocean">Itinerary</h2>
                <div className="space-y-8 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
                  {tour.itinerary.map((item, i) => (
                    <div key={i} className="relative pl-12">
                      <div className="absolute left-0 top-1 w-8 h-8 bg-white border-2 border-teal rounded-full flex items-center justify-center z-10">
                        <div className="w-2 h-2 bg-teal rounded-full" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-sm font-bold text-teal uppercase tracking-wider">{item.time}</span>
                        <h4 className="text-xl font-bold text-ocean">{item.activity}</h4>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Included / Not Included */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <section className="space-y-6">
                <h3 className="text-2xl font-serif font-bold text-ocean">What's Included</h3>
                <ul className="space-y-4">
                  {tour.included.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-600">
                      <Check className="text-teal" size={18} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
              <section className="space-y-6">
                <h3 className="text-2xl font-serif font-bold text-ocean">What's Not Included</h3>
                <ul className="space-y-4">
                  {tour.notIncluded.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-600">
                      <X className="text-coral" size={18} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>

          {/* Sidebar Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 p-8 space-y-8">
              <div className="flex items-end justify-between">
                <div>
                  <span className="text-sm text-gray-400 block">Starting from</span>
                  <span className="text-4xl font-bold text-ocean">${tour.price}</span>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-coral font-bold">
                    <Star size={16} fill="currentColor" />
                    <span>{tour.rating}</span>
                  </div>
                  <span className="text-xs text-gray-400">{tour.reviewsCount} Reviews</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-2xl flex items-center gap-4">
                  <Users className="text-teal" size={20} />
                  <div>
                    <p className="text-xs text-gray-400 uppercase font-bold">Group Size</p>
                    <p className="text-sm font-bold">Private or Small Group</p>
                  </div>
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl flex items-center gap-4">
                  <Globe className="text-teal" size={20} />
                  <div>
                    <p className="text-xs text-gray-400 uppercase font-bold">Languages</p>
                    <p className="text-sm font-bold">{tour.languages.join(', ')}</p>
                  </div>
                </div>
              </div>

              <button
                onClick={onBook}
                className="btn-primary w-full py-5 text-lg"
              >
                Book This Tour
              </button>

              <div className="text-center space-y-4">
                <p className="text-xs text-gray-400">No hidden fees • Instant confirmation</p>
                <div className="flex items-center justify-center gap-4">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-3 opacity-30" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-5 opacity-30" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-3 opacity-30" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TourDetails;
