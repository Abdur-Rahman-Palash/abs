'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function DatePicker({ selected, onChange }) {
  const [showCalendar, setShowCalendar] = useState(false);

  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 30);
    return maxDate.toISOString().split('T')[0];
  };

  const formatDisplayDate = (dateString) => {
    if (!dateString) return 'Select a date';
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="space-y-4">
      <label className="block text-lg font-semibold text-gray-900 mb-4">
        Select Date
      </label>
      <div className="relative">
        <motion.button
          onClick={() => setShowCalendar(!showCalendar)}
          className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg text-left font-medium text-gray-700 hover:border-blue-400 transition-all duration-200 flex items-center justify-between bg-white"
          whileHover={{ borderColor: '#3B82F6' }}
        >
          <span className="flex items-center space-x-2">
            <span>📅</span>
            <span>{formatDisplayDate(selected)}</span>
          </span>
          <motion.svg
            className="w-5 h-5"
            animate={{ rotate: showCalendar ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </motion.svg>
        </motion.button>

        {showCalendar && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full mt-2 w-full bg-white border-2 border-gray-300 rounded-lg shadow-lg z-10 p-4"
          >
            <input
              type="date"
              value={selected}
              onChange={(e) => {
                onChange(e.target.value);
                setShowCalendar(false);
              }}
              min={getMinDate()}
              max={getMaxDate()}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-xs text-gray-500 mt-2">
              Choose a date within the next 30 days
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
