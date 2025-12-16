'use client';

import { motion } from 'framer-motion';

export default function FormStep({ title, description, children, stepNumber }) {
  return (
    <motion.div
      className="bg-white rounded-lg p-6 md:p-8 shadow-md border-l-4 border-blue-600"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-start space-x-4 mb-6">
        <motion.div
          className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-full bg-blue-600 text-white font-bold"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {stepNumber}
        </motion.div>
        <div>
          <h3 className="text-xl font-bold text-gray-900">{title}</h3>
          {description && <p className="text-gray-600 mt-1">{description}</p>}
        </div>
      </div>
      <div className="space-y-4">
        {children}
      </div>
    </motion.div>
  );
}
