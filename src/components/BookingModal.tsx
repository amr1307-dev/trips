import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Users, CreditCard, CheckCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { Tour } from '../types';

interface BookingModalProps {
  tour: Tour;
  isOpen: boolean;
  onClose: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ tour, isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '',
    adults: 1,
    children: 0,
    name: '',
    email: '',
    phone: '',
    specialRequests: '',
  });

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-ocean/80 backdrop-blur-sm"
          onClick={onClose}
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-4xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
        >
          {/* Left Side - Tour Info */}
          <div className="hidden md:block w-1/3 bg-ocean text-white p-10 space-y-8">
            <div className="space-y-4">
              <span className="text-teal font-bold uppercase text-xs tracking-widest">Booking for</span>
              <h3 className="text-2xl font-serif font-bold leading-tight">{tour.title}</h3>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-teal">
                  <Calendar size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Duration</p>
                  <p className="font-semibold">{tour.duration}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-teal">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Secure</p>
                  <p className="font-semibold">Instant Confirmation</p>
                </div>
              </div>
            </div>

            <div className="pt-10 border-t border-white/10">
              <p className="text-sm text-gray-400 mb-2">Total Price</p>
              <p className="text-4xl font-bold text-teal">${tour.price * (formData.adults + formData.children * 0.5)}</p>
              <p className="text-xs text-gray-500 mt-2">* Children under 12 get 50% discount</p>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="flex-1 p-8 md:p-12 overflow-y-auto">
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={24} />
            </button>

            {/* Stepper */}
            <div className="flex items-center gap-4 mb-10">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    step >= i ? 'bg-teal text-white' : 'bg-gray-100 text-gray-400'
                  }`}>
                    {step > i ? <CheckCircle size={16} /> : i}
                  </div>
                  {i < 3 && <div className={`w-12 h-0.5 ${step > i ? 'bg-teal' : 'bg-gray-100'}`} />}
                </div>
              ))}
            </div>

            {step === 1 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <h2 className="text-3xl font-serif font-bold text-ocean">Select Date & Guests</h2>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-500 uppercase">Travel Date</label>
                    <input
                      type="date"
                      className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal/20"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-500 uppercase">Adults</label>
                      <input
                        type="number"
                        min="1"
                        className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal/20"
                        value={formData.adults}
                        onChange={(e) => setFormData({ ...formData, adults: parseInt(e.target.value) })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-500 uppercase">Children</label>
                      <input
                        type="number"
                        min="0"
                        className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal/20"
                        value={formData.children}
                        onChange={(e) => setFormData({ ...formData, children: parseInt(e.target.value) })}
                      />
                    </div>
                  </div>
                </div>
                <button onClick={handleNext} className="btn-primary w-full py-5 flex items-center justify-center gap-2">
                  Continue <ArrowRight size={20} />
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <h2 className="text-3xl font-serif font-bold text-ocean">Personal Details</h2>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-500 uppercase">Full Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal/20"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-500 uppercase">Email</label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal/20"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-500 uppercase">Phone</label>
                      <input
                        type="tel"
                        placeholder="+1 234 567 890"
                        className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal/20"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button onClick={handleBack} className="flex-1 py-5 rounded-full font-bold border border-gray-200 hover:bg-gray-50 transition-colors">
                    Back
                  </button>
                  <button onClick={handleNext} className="btn-primary flex-[2] py-5">
                    Review & Pay
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6 text-center">
                <div className="w-20 h-20 bg-teal/10 text-teal rounded-full flex items-center justify-center mx-auto">
                  <CreditCard size={40} />
                </div>
                <h2 className="text-3xl font-serif font-bold text-ocean">Confirm Booking</h2>
                <p className="text-gray-500">You are about to book "{tour.title}" for {formData.adults} adults and {formData.children} children on {formData.date}.</p>
                
                <div className="bg-gray-50 p-6 rounded-3xl text-left space-y-3">
                   <div className="flex justify-between text-sm">
                     <span className="text-gray-500">Subtotal</span>
                     <span className="font-bold">${tour.price * (formData.adults + formData.children * 0.5)}</span>
                   </div>
                   <div className="flex justify-between text-sm">
                     <span className="text-gray-500">Service Fee</span>
                     <span className="font-bold text-teal">FREE</span>
                   </div>
                   <hr />
                   <div className="flex justify-between text-lg font-bold">
                     <span>Total</span>
                     <span className="text-ocean">${tour.price * (formData.adults + formData.children * 0.5)}</span>
                   </div>
                </div>

                <div className="flex gap-4">
                  <button onClick={handleBack} className="flex-1 py-5 rounded-full font-bold border border-gray-200 hover:bg-gray-50 transition-colors">
                    Back
                  </button>
                  <button onClick={() => alert('Booking Successful!')} className="btn-primary flex-[2] py-5">
                    Complete Booking
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default BookingModal;
