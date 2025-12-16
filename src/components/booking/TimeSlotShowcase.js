'use client';

import { motion } from 'framer-motion';
import TimeSlot from '@/src/components/common/TimeSlot';
import { useState } from 'react';

/**
 * TimeSlotShowcase Component
 * Demonstrates all variations of the TimeSlot component
 * Can be used as documentation or for testing
 */
export default function TimeSlotShowcase() {
  const [selected, setSelected] = useState('10:00');

  const timeSlots = [
    { time: '09:00', booked: false },
    { time: '09:30', booked: true },
    { time: '10:00', booked: false },
    { time: '10:30', booked: false },
    { time: '11:00', booked: true },
    { time: '11:30', booked: false },
    { time: '14:00', booked: false },
    { time: '14:30', booked: false },
    { time: '15:00', booked: true },
    { time: '15:30', booked: false },
    { time: '16:00', booked: false },
    { time: '16:30', booked: false },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Available Time Slots
        </h2>
        <p className="text-gray-600">
          Choose your preferred appointment time from the available slots below
        </p>
      </motion.div>

      {/* Time Slots Grid */}
      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ staggerChildren: 0.05, delayChildren: 0.2 }}
      >
        {timeSlots.map((slot, index) => (
          <TimeSlot
            key={slot.time}
            time={slot.time}
            isSelected={selected === slot.time}
            isBooked={slot.booked}
            onClick={setSelected}
            delay={index * 0.05}
          />
        ))}
      </motion.div>

      {/* Selection Info */}
      <motion.div
        className="p-4 bg-blue-50 border-l-4 border-blue-600 rounded-lg"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
      >
        <p className="text-blue-900 font-semibold">
          {selected ? (
            <>
              ✓ You selected <span className="text-blue-700">{selected}</span>
            </>
          ) : (
            'Please select a time slot'
          )}
        </p>
      </motion.div>

      {/* Legend */}
      <motion.div
        className="p-4 bg-gray-50 border border-gray-200 rounded-lg"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h3 className="font-semibold text-gray-900 mb-3">Legend</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded border-2 border-blue-600 bg-blue-600" />
            <span className="text-gray-700">Selected slot</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded border-2 border-gray-200 bg-white" />
            <span className="text-gray-700">Available slot</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded border-2 border-gray-200 bg-gray-100" />
            <span className="text-gray-500">Booked slot</span>
          </div>
        </div>
      </motion.div>

      {/* Features */}
      <motion.div
        className="p-6 bg-white border border-gray-200 rounded-lg"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <h3 className="font-semibold text-gray-900 mb-4">Features</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-start space-x-2">
            <span className="text-blue-600 font-bold mt-0.5">✓</span>
            <span>Smooth spring animations for slot entrance</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-blue-600 font-bold mt-0.5">✓</span>
            <span>Interactive hover effects that lift and scale slots</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-blue-600 font-bold mt-0.5">✓</span>
            <span>Visual distinction between selected, available, and booked slots</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-blue-600 font-bold mt-0.5">✓</span>
            <span>Animated checkmark and ring on selection</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-blue-600 font-bold mt-0.5">✓</span>
            <span>Disabled state for booked slots</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-blue-600 font-bold mt-0.5">✓</span>
            <span>Responsive grid layout</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-blue-600 font-bold mt-0.5">✓</span>
            <span>Single selection (only one slot can be selected at a time)</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-blue-600 font-bold mt-0.5">✓</span>
            <span>12-hour time format with AM/PM</span>
          </li>
        </ul>
      </motion.div>
    </div>
  );
}
