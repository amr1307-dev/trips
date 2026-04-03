import React from 'react';
import { Star, Clock, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Tour } from '../types';

interface TourCardProps {
  tour: Tour;
}

const TourCard: React.FC<TourCardProps> = ({ tour }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="card-luxury group"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-ocean">
            {tour.category}
          </span>
        </div>
        <button className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-coral transition-colors">
          <Star size={18} fill="currentColor" />
        </button>
      </div>

      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <MapPin size={14} className="text-teal" />
            <span>{tour.destination}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={14} className="text-teal" />
            <span>{tour.duration}</span>
          </div>
        </div>

        <h3 className="text-xl font-serif font-bold text-ocean group-hover:text-teal transition-colors line-clamp-1">
          {tour.title}
        </h3>

        <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
          {tour.shortDescription}
        </p>

        <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
          <div>
            <span className="text-xs text-gray-400 block">From</span>
            <span className="text-2xl font-bold text-ocean">${tour.price}</span>
          </div>
          <button className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-ocean hover:bg-teal hover:text-white transition-all duration-300">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default TourCard;
