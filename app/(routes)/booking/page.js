'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import useBookingForm from '@/src/hooks/useBookingForm';
import DatePicker from '@/src/components/booking/DatePicker';
import TimeSlotSelection from '@/src/components/booking/TimeSlotSelection';
import ServiceSelection from '@/src/components/booking/ServiceSelection';
import FormStep from '@/src/components/booking/FormStep';
import BookingSummary from '@/src/components/booking/BookingSummary';

export default function BookingPage() {
  const [submitError, setSubmitError] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);

  // Use custom form hook for state management
  const {
    formData,
    errors,
    touched,
    isDirty,
    isSubmitting,
    submitStatus,
    handleChange,
    handleBlur,
    handleServiceChange,
    handleDateChange,
    handleTimeChange,
    validateForm,
    resetForm,
    isFormValid,
    setSubmitting,
    setStatus,
  } = useBookingForm();

  // Check if specific steps are valid
  const isStep1Valid = formData.name && formData.email && formData.phone && !errors.name && !errors.email && !errors.phone;
  const isStep2Valid = formData.service && formData.date && formData.time && !errors.service && !errors.date && !errors.time;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);

    // Validate entire form
    if (!validateForm()) {
      setStatus('error');
      setSubmitError('Please check all required fields and correct any errors.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus('success');
        setSubmitError(null);
        
        // Build success URL with appointment details
        const successUrl = new URL('/booking/success', window.location.origin);
        const appointmentId = result?.appointment?.id || result.id || '';
        successUrl.searchParams.append('id', appointmentId);
        successUrl.searchParams.append('date', formData.date);
        successUrl.searchParams.append('time', formData.time);
        successUrl.searchParams.append('service', formData.service);
        successUrl.searchParams.append('email', formData.email);
        successUrl.searchParams.append('name', formData.name);
        
        // Redirect to success page after 1 second
        setTimeout(() => {
          window.location.href = successUrl.toString();
        }, 1000);
        
        resetForm();
        setCurrentStep(1);
      } else {
        setStatus('error');
        // Handle specific error messages from API
        if (result.details) {
          if (Array.isArray(result.details)) {
            setSubmitError(result.details.join('. '));
          } else {
            setSubmitError(result.details);
          }
        } else if (result.error === 'Booking conflict') {
          setSubmitError('You already have a booking for this date and time. Please choose a different date or time.');
        } else if (result.error === 'Time slot unavailable') {
          setSubmitError('This time slot has been booked by another user. Please select a different time.');
        } else {
          setSubmitError('Failed to book appointment. Please try again.');
        }
      }
    } catch (error) {
      console.error('Error booking appointment:', error);
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-bold">Book an Appointment</h1>
            <p className="text-blue-100 mt-2">Easy scheduling in just a few steps</p>
          </motion.div>
        </div>
      </div>

      {/* Success Message */}
      {submitStatus === 'success' && (
        <motion.div
          className="bg-green-50 border-l-4 border-green-600 p-4 mx-4 mt-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <p className="text-green-800 font-semibold">
            ✓ Appointment booked successfully! Redirecting to home page...
          </p>
        </motion.div>
      )}

      {/* Error Message */}
      {submitStatus === 'error' && (
        <motion.div
          className="bg-red-50 border-l-4 border-red-600 p-4 mx-4 mt-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="flex items-start space-x-3">
            <span className="text-red-600 font-bold mt-0.5">✗</span>
            <div>
              <p className="text-red-800 font-semibold">Failed to book appointment</p>
              {submitError && (
                <p className="text-red-700 text-sm mt-1">{submitError}</p>
              )}
              {!submitError && (
                <p className="text-red-700 text-sm mt-1">Please check your information and try again.</p>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Dirty form indicator */}
      {isDirty && submitStatus !== 'success' && (
        <motion.div
          className="bg-yellow-50 border-l-4 border-yellow-600 p-3 mx-4 mt-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          <p className="text-yellow-800 text-sm font-medium">
            You have unsaved changes
          </p>
        </motion.div>
      )}

      {/* Main Content */}
      <div className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Progress Indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center">
                  <motion.button
                    onClick={() => step < currentStep && setCurrentStep(step)}
                    className={`w-10 h-10 rounded-full font-bold flex items-center justify-center transition-all ${
                      step <= currentStep
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                    disabled={step > currentStep}
                    whileHover={step < currentStep ? { scale: 1.1 } : {}}
                    whileTap={step < currentStep ? { scale: 0.95 } : {}}
                  >
                    {step}
                  </motion.button>
                  {step < 3 && (
                    <motion.div
                      className={`h-1 w-12 md:w-20 mx-2 ${
                        step < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                      }`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: step < currentStep ? 1 : 0 }}
                      transition={{ duration: 0.5 }}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-sm font-medium text-gray-600">
              <span>Your Details</span>
              <span>Appointment</span>
              <span>Review</span>
            </div>
          </div>

          {/* Form Container */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1: User Details */}
            {currentStep >= 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <FormStep
                  stepNumber={1}
                  title="Your Details"
                  description="Please provide your contact information"
                >
                  <div className="space-y-4">
                    {/* Name Field */}
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <motion.input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="John Doe"
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${
                          touched.name && errors.name
                            ? 'border-red-500'
                            : 'border-gray-300'
                        }`}
                        whileFocus={{ scale: 1.02 }}
                      />
                      {touched.name && errors.name && (
                        <motion.p
                          className="text-red-500 text-sm mt-1"
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          {errors.name}
                        </motion.p>
                      )}
                    </div>

                    {/* Email Field */}
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <motion.input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="john@example.com"
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${
                          touched.email && errors.email
                            ? 'border-red-500'
                            : 'border-gray-300'
                        }`}
                        whileFocus={{ scale: 1.02 }}
                      />
                      {touched.email && errors.email && (
                        <motion.p
                          className="text-red-500 text-sm mt-1"
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          {errors.email}
                        </motion.p>
                      )}
                    </div>

                    {/* Phone Field */}
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <motion.input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="(555) 123-4567"
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${
                          touched.phone && errors.phone
                            ? 'border-red-500'
                            : 'border-gray-300'
                        }`}
                        whileFocus={{ scale: 1.02 }}
                      />
                      {touched.phone && errors.phone && (
                        <motion.p
                          className="text-red-500 text-sm mt-1"
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          {errors.phone}
                        </motion.p>
                      )}
                    </div>
                  </div>
                </FormStep>

                {/* Step 1 Button */}
                <div className="flex justify-between mt-6">
                  <button type="button" disabled className="px-6 py-2 rounded-lg text-gray-400 cursor-not-allowed">
                    Previous
                  </button>
                  <motion.button
                    type="button"
                    onClick={() => isStep1Valid && setCurrentStep(2)}
                    disabled={!isStep1Valid}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                    whileHover={isStep1Valid ? { scale: 1.05 } : {}}
                    whileTap={isStep1Valid ? { scale: 0.95 } : {}}
                  >
                    Next
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Appointment Details */}
            {currentStep >= 2 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <FormStep
                  stepNumber={2}
                  title="Choose Your Appointment"
                  description="Select the service, date, and time that works best for you"
                >
                  <ServiceSelection selected={formData.service} onChange={handleServiceChange} />
                  <DatePicker selected={formData.date} onChange={handleDateChange} />
                  <TimeSlotSelection selected={formData.time} onChange={handleTimeChange} date={formData.date} />
                </FormStep>

                {/* Step 2 Buttons */}
                <div className="flex justify-between mt-6">
                  <motion.button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="px-6 py-2 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Previous
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={() => isStep2Valid && setCurrentStep(3)}
                    disabled={!isStep2Valid}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                    whileHover={isStep2Valid ? { scale: 1.05 } : {}}
                    whileTap={isStep2Valid ? { scale: 0.95 } : {}}
                  >
                    Review
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Review */}
            {currentStep >= 3 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <FormStep
                  stepNumber={3}
                  title="Review Your Appointment"
                  description="Please verify all details before booking"
                >
                  <BookingSummary formData={formData} />
                </FormStep>

                {/* Step 3 Buttons */}
                <div className="flex justify-between mt-6">
                  <motion.button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="px-6 py-2 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Back
                  </motion.button>
                  <motion.button
                    type="submit"
                    disabled={!isStep1Valid || !isStep2Valid || isSubmitting}
                    className="px-8 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                    whileHover={isStep1Valid && isStep2Valid && !isSubmitting ? { scale: 1.05 } : {}}
                    whileTap={isStep1Valid && isStep2Valid && !isSubmitting ? { scale: 0.95 } : {}}
                  >
                    {isSubmitting ? 'Booking...' : 'Confirm Booking'}
                  </motion.button>
                </div>
              </motion.div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
