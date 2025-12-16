'use client';

import { useState, useCallback, useEffect } from 'react';

/**
 * Custom hook for managing booking form state
 * Handles form data, validation, errors, and state updates
 */
export default function useBookingForm(initialValues = {}) {
  const defaultValues = {
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    service: '',
    ...initialValues,
  };

  // Form data state
  const [formData, setFormData] = useState(defaultValues);

  // Validation errors state
  const [errors, setErrors] = useState({});

  // Form submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  // Track which fields have been touched for validation
  const [touched, setTouched] = useState({});

  // Form changed state (for dirty flag)
  const [isDirty, setIsDirty] = useState(false);

  /**
   * Validation rules for form fields
   */
  const validationRules = {
    name: {
      required: 'Name is required',
      minLength: { value: 2, message: 'Name must be at least 2 characters' },
      maxLength: { value: 50, message: 'Name must not exceed 50 characters' },
      pattern: { value: /^[a-zA-Z\s]*$/, message: 'Name can only contain letters and spaces' },
    },
    email: {
      required: 'Email is required',
      pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Please enter a valid email' },
    },
    phone: {
      required: 'Phone number is required',
      pattern: { value: /^[\d\s\-\(\)]+$/, message: 'Phone number can only contain numbers and symbols' },
      minLength: { value: 10, message: 'Phone number must be at least 10 digits' },
    },
    service: {
      required: 'Please select a service',
    },
    date: {
      required: 'Please select a date',
    },
    time: {
      required: 'Please select a time',
    },
  };

  /**
   * Validate a single field
   */
  const validateField = useCallback((name, value) => {
    const rules = validationRules[name];
    if (!rules) return null;

    // Required validation
    if (rules.required && !value) {
      return rules.required;
    }

    // Pattern validation
    if (rules.pattern && value && !rules.pattern.value.test(value)) {
      return rules.pattern.message;
    }

    // Min length validation
    if (rules.minLength && value && value.length < rules.minLength.value) {
      return rules.minLength.message;
    }

    // Max length validation
    if (rules.maxLength && value && value.length > rules.maxLength.value) {
      return rules.maxLength.message;
    }

    return null;
  }, []);

  /**
   * Validate all form fields
   */
  const validateForm = useCallback(() => {
    const newErrors = {};

    Object.keys(validationRules).forEach((fieldName) => {
      const error = validateField(fieldName, formData[fieldName]);
      if (error) {
        newErrors[fieldName] = error;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData, validateField]);

  /**
   * Handle input change and update state
   */
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setIsDirty(true);

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: null,
      }));
    }
  }, [errors]);

  /**
   * Handle field blur to mark as touched
   */
  const handleBlur = useCallback((e) => {
    const { name } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    // Validate field on blur
    const error = validateField(name, formData[name]);
    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  }, [formData, validateField]);

  /**
   * Handle service selection (from buttons, not input)
   */
  const handleServiceChange = useCallback((service) => {
    setFormData((prev) => ({
      ...prev,
      service,
    }));
    setIsDirty(true);
    if (errors.service) {
      setErrors((prev) => ({
        ...prev,
        service: null,
      }));
    }
  }, [errors]);

  /**
   * Handle date change
   */
  const handleDateChange = useCallback((date) => {
    setFormData((prev) => ({
      ...prev,
      date,
    }));
    setIsDirty(true);
    if (errors.date) {
      setErrors((prev) => ({
        ...prev,
        date: null,
      }));
    }
  }, [errors]);

  /**
   * Handle time selection
   */
  const handleTimeChange = useCallback((time) => {
    setFormData((prev) => ({
      ...prev,
      time,
    }));
    setIsDirty(true);
    if (errors.time) {
      setErrors((prev) => ({
        ...prev,
        time: null,
      }));
    }
  }, [errors]);

  /**
   * Reset form to initial state
   */
  const resetForm = useCallback(() => {
    setFormData(defaultValues);
    setErrors({});
    setTouched({});
    setIsDirty(false);
    setSubmitStatus(null);
  }, [defaultValues]);

  /**
   * Reset form to default values
   */
  const resetToDefaults = useCallback(() => {
    resetForm();
  }, [resetForm]);

  /**
   * Get field state (value, error, touched)
   */
  const getFieldProps = useCallback((fieldName) => {
    return {
      name: fieldName,
      value: formData[fieldName],
      onChange: handleChange,
      onBlur: handleBlur,
      error: touched[fieldName] ? errors[fieldName] : null,
      isTouched: touched[fieldName],
    };
  }, [formData, errors, touched, handleChange, handleBlur]);

  /**
   * Check if a specific field has an error
   */
  const getFieldError = useCallback((fieldName) => {
    return touched[fieldName] ? errors[fieldName] : null;
  }, [errors, touched]);

  /**
   * Check if form is valid
   */
  const isFormValid = useCallback(() => {
    return (
      formData.name &&
      formData.email &&
      formData.phone &&
      formData.service &&
      formData.date &&
      formData.time &&
      Object.keys(errors).filter((key) => errors[key]).length === 0
    );
  }, [formData, errors]);

  /**
   * Set form submission state
   */
  const setSubmitting = useCallback((submitting) => {
    setIsSubmitting(submitting);
  }, []);

  /**
   * Set form submission status (success or error)
   */
  const setStatus = useCallback((status) => {
    setSubmitStatus(status);
  }, []);

  return {
    // Form data
    formData,
    setFormData,

    // State
    errors,
    setErrors,
    touched,
    setTouched,
    isDirty,
    isSubmitting,
    submitStatus,

    // Handlers
    handleChange,
    handleBlur,
    handleServiceChange,
    handleDateChange,
    handleTimeChange,

    // Form methods
    validateField,
    validateForm,
    resetForm,
    resetToDefaults,
    getFieldProps,
    getFieldError,
    isFormValid,
    setSubmitting,
    setStatus,
  };
}
