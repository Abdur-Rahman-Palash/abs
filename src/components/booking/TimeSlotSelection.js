'use client';

import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useState, useEffect } from 'react';

const allTimeSlots = [
  '09:00', '10:00', '11:00', '12:00',
  '13:00', '14:00', '15:00', '16:00', '17:00',
];

export default function TimeSlotSelection({ selected, onChange, date = null }) {
  const [bookedSlots, setBookedSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hoveredSlot, setHoveredSlot] = useState(null);

  // Fetch booked slots when date changes
  useEffect(() => {
    if (!date) {
      setBookedSlots([]);
      return;
    }

    const fetchAvailability = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`/api/appointments/available?date=${date}`);
        const result = await response.json();

        if (result.success) {
          setBookedSlots(result.bookedSlots || []);
        } else {
          setError('Failed to load available slots');
        }
      } catch (err) {
        console.error('Error fetching availability:', err);
        setError('Could not check availability. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchAvailability();
  }, [date]);

  const formatTime = (time) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const isSlotBooked = (slot) => bookedSlots.includes(slot);
  const isSlotSelected = (slot) => selected === slot;

  const reduceMotion = useReducedMotion();

  const containerVariants = reduceMotion
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: 0.05,
            delayChildren: 0.1,
          },
        },
      };

  const itemVariants = reduceMotion
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, scale: 0.8, y: 10 },
        visible: {
          opacity: 1,
          scale: 1,
          y: 0,
          transition: {
            type: 'spring',
            stiffness: 200,
            damping: 20,
          },
        },
      };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="block text-lg font-semibold text-gray-900">
          Select Time
        </label>
        {selected && (
          <motion.span
            className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            ✓ {formatTime(selected)} selected
          </motion.span>
        )}
      </div>

      {/* Loading State */}
      {loading && date && (
        <motion.div
          className="p-4 bg-blue-50 border border-blue-200 rounded-lg text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p className="text-blue-700 font-medium">Loading available slots...</p>
        </motion.div>
      )}

      {/* Error State */}
      {error && date && (
        <motion.div
          className="p-4 bg-red-50 border border-red-200 rounded-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p className="text-red-700 font-medium">{error}</p>
        </motion.div>
      )}

      {/* Time Slots Grid */}
      {!loading && date && (
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <AnimatePresence mode="wait">
            {allTimeSlots.map((time, index) => {
              const isBooked = isSlotBooked(time);
              const isSelected = isSlotSelected(time);
              const isHovered = hoveredSlot === time;

              return (
                <motion.button
                  key={time}
                  onClick={() => !isBooked && onChange(time)}
                  disabled={isBooked}
                  className={`relative p-3 rounded-lg border-2 font-semibold transition-all duration-200 ${
                    isSelected
                      ? 'border-blue-600 bg-blue-600 text-white shadow-lg'
                      : isBooked
                      ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-blue-300'
                  }`}
                  variants={itemVariants}
                  whileHover={!isBooked ? { scale: 1.08, y: -4 } : {}}
                  whileTap={!isBooked ? { scale: 0.95 } : {}}
                  onMouseEnter={() => !isBooked && setHoveredSlot(time)}
                  onMouseLeave={() => setHoveredSlot(null)}
                  title={isBooked ? 'This slot is already booked' : `Select ${formatTime(time)}`}
                >
                  {/* Slot Content */}
                  <div className="flex flex-col items-center space-y-1">
                    <span className="text-base">{formatTime(time)}</span>
                    
                    {/* Booked Badge */}
                    {isBooked && (
                      <motion.span
                        className="text-xs font-bold text-gray-400"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        BOOKED
                      </motion.span>
                    )}

                    {/* Selected Checkmark */}
                    {isSelected && (
                      <motion.svg
                        className="w-4 h-4 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 200 }}
                      >
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </motion.svg>
                    )}
                  </div>

                  {/* Hover Glow Effect */}
                  {isHovered && !isBooked && (
                    <motion.div
                      className="absolute inset-0 rounded-lg bg-blue-500 opacity-0"
                      animate={{ opacity: [0, 0.1, 0] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                  )}

                  {/* Selection Ring */}
                  {isSelected && (
                    <motion.div
                      className="absolute inset-0 rounded-lg border-2 border-white"
                      initial={{ scale: 1.1, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Info Messages */}
      {date && !loading && (
        <motion.div
          className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded border-2 border-blue-600 bg-blue-600" />
              <span className="text-gray-700">Selected</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded border-2 border-gray-300 bg-white" />
              <span className="text-gray-700">Available</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded border-2 border-gray-200 bg-gray-100" />
              <span className="text-gray-500">Booked ({bookedSlots.length})</span>
            </div>
          </div>
          <p className="text-xs text-gray-600 mt-3">
            Available slots: {allTimeSlots.length - bookedSlots.length} of {allTimeSlots.length}
          </p>
        </motion.div>
      )}

      {/* Select Date First */}
      {!date && (
        <motion.div
          className="p-6 bg-gray-50 border border-gray-200 rounded-lg text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p className="text-gray-600 font-medium">
            Please select a date first to see available time slots.
          </p>
        </motion.div>
      )}

      {/* Empty State - No Available Slots */}
      {date && !loading && allTimeSlots.length > 0 && bookedSlots.length === allTimeSlots.length && (
        <motion.div
          className="p-6 bg-yellow-50 border border-yellow-200 rounded-lg text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p className="text-yellow-800 font-semibold">
            No available slots for this date. Please select another date.
          </p>
        </motion.div>
      )}
    </div>
  );
}
