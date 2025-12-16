'use client';

import { createContext, useContext, useState, useCallback } from 'react';

/**
 * BookingFormContext - Optional context for global booking form state
 * Useful when form state needs to be shared across multiple pages/components
 */
const BookingFormContext = createContext(null);

export function BookingFormProvider({ children }) {
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    service: '',
  });

  const [currentStep, setCurrentStep] = useState(1);

  const updateBookingData = useCallback((data) => {
    setBookingData((prev) => ({
      ...prev,
      ...data,
    }));
  }, []);

  const updateField = useCallback((fieldName, value) => {
    setBookingData((prev) => ({
      ...prev,
      [fieldName]: value,
    }));
  }, []);

  const resetBookingData = useCallback(() => {
    setBookingData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      service: '',
    });
    setCurrentStep(1);
  }, []);

  const value = {
    bookingData,
    currentStep,
    setCurrentStep,
    updateBookingData,
    updateField,
    resetBookingData,
  };

  return (
    <BookingFormContext.Provider value={value}>
      {children}
    </BookingFormContext.Provider>
  );
}

/**
 * Hook to use BookingFormContext
 */
export function useBookingFormContext() {
  const context = useContext(BookingFormContext);
  if (!context) {
    throw new Error(
      'useBookingFormContext must be used within BookingFormProvider'
    );
  }
  return context;
}
