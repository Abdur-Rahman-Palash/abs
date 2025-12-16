'use client';

import { motion } from 'framer-motion';

const services = [
  { id: 'consultation', name: 'Consultation', icon: '💬', duration: '30-60 min', price: '$50' },
  { id: 'checkup', name: 'Check-up', icon: '✅', duration: '30 min', price: '$40' },
  { id: 'followup', name: 'Follow-up', icon: '📊', duration: '20-30 min', price: '$30' },
];

export default function ServiceSelection({ selected, onChange }) {
  return (
    <div className="space-y-4">
      <label className="block text-lg font-semibold text-gray-900 mb-4">
        Select a Service
      </label>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {services.map((service) => (
          <motion.button
            key={service.id}
            onClick={() => onChange(service.id)}
            className={`p-6 rounded-lg border-2 transition-all duration-200 ${
              selected === service.id
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200 bg-white hover:border-blue-300'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="text-4xl mb-2">{service.icon}</div>
            <h3 className="font-bold text-gray-900 text-lg">{service.name}</h3>
            <p className="text-sm text-gray-600 mt-2">{service.duration}</p>
            <p className="text-blue-600 font-semibold mt-1">{service.price}</p>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
