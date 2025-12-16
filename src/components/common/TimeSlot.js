'use client';

import { motion } from 'framer-motion';

/**
 * Reusable TimeSlot Component
 * 
 * @param {string} time - Time in HH:MM format (e.g., "09:00")
 * @param {boolean} isSelected - Whether this slot is selected
 * @param {boolean} isBooked - Whether this slot is booked/unavailable
 * @param {function} onClick - Callback when slot is clicked
 * @param {number} delay - Animation delay for staggered entrance
 */
export default function TimeSlot({
  time,
  isSelected = false,
  isBooked = false,
  onClick,
  delay = 0,
}) {
  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const handleClick = () => {
    if (!isBooked && onClick) {
      onClick(time);
    }
  };

  const itemVariants = {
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
    <motion.button
      onClick={handleClick}
      disabled={isBooked}
      className={`relative p-3 rounded-lg border-2 font-semibold transition-all duration-200 overflow-hidden ${
        isSelected
          ? 'border-blue-600 bg-blue-600 text-white shadow-lg ring-2 ring-blue-300'
          : isBooked
          ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
          : 'border-gray-200 bg-white text-gray-700 hover:border-blue-300 hover:shadow-md'
      }`}
      variants={itemVariants}
      initial="hidden"
      animate="visible"
      transition={{
        ...itemVariants.visible.transition,
        delay,
      }}
      whileHover={!isBooked ? { scale: 1.08, y: -4 } : {}}
      whileTap={!isBooked ? { scale: 0.95 } : {}}
    >
      {/* Background Glow on Hover */}
      {!isBooked && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0"
          animate={{
            opacity: [0, 0.3, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatDelay: 1,
          }}
        />
      )}

      {/* Slot Content */}
      <div className="relative flex flex-col items-center space-y-1">
        <span className="text-sm md:text-base font-semibold">{formatTime(time)}</span>

        {/* Booked Badge */}
        {isBooked && (
          <motion.span
            className="text-xs font-bold text-gray-400 uppercase tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay + 0.2 }}
          >
            Booked
          </motion.span>
        )}

        {/* Selected Checkmark */}
        {isSelected && (
          <motion.svg
            className="w-4 h-4 text-white"
            fill="currentColor"
            viewBox="0 0 20 20"
            initial={{ opacity: 0, scale: 0, rotate: -180 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{
              type: 'spring',
              stiffness: 200,
              damping: 15,
              delay: delay + 0.1,
            }}
          >
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </motion.svg>
        )}
      </div>

      {/* Selection Ring Animation */}
      {isSelected && (
        <>
          <motion.div
            className="absolute inset-0 rounded-lg border-2 border-white"
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
          <motion.div
            className="absolute inset-0 rounded-lg border-2 border-blue-400"
            initial={{ scale: 0.8, opacity: 1 }}
            animate={{ scale: 1.15, opacity: 0 }}
            transition={{ duration: 0.6, repeat: Infinity }}
          />
        </>
      )}
    </motion.button>
  );
}
