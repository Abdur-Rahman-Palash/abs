'use client';

import { motion } from 'framer-motion';

export default function BookingSummary({ formData }) {
  const formatDate = (dateString) => {
    if (!dateString) return 'Not selected';
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const formatTime = (timeString) => {
    if (!timeString) return 'Not selected';
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const getServiceName = () => {
    const services = {
      consultation: 'Consultation',
      checkup: 'Check-up',
      followup: 'Follow-up',
    };
    return services[formData.service] || 'Not selected';
  };

  const summaryItems = [
    { label: 'Name', value: formData.name || 'Not provided' },
    { label: 'Email', value: formData.email || 'Not provided' },
    { label: 'Phone', value: formData.phone || 'Not provided' },
    { label: 'Service', value: getServiceName() },
    { label: 'Date', value: formatDate(formData.date) },
    { label: 'Time', value: formatTime(formData.time) },
  ];

  return (
    <motion.div
      className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 md:p-8 border-2 border-blue-200"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
        <span className="text-2xl mr-3">📋</span>
        Appointment Summary
      </h3>
      <div className="space-y-4">
        {summaryItems.map((item, index) => (
          <motion.div
            key={item.label}
            className="flex justify-between items-start py-2 border-b border-blue-200 last:border-b-0"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <span className="font-medium text-gray-700">{item.label}:</span>
            <span className={`font-semibold ${item.value === 'Not selected' || item.value === 'Not provided' ? 'text-gray-400' : 'text-blue-600'}`}>
              {item.value}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
