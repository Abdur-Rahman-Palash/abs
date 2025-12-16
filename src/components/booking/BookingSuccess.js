"use client";

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Container from '@/src/components/common/Container';

export default function BookingSuccess({ appointment }) {
  const router = useRouter();

  if (!appointment) {
    return (
      <motion.div
        className="min-h-screen flex items-center justify-center bg-gray-50 px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="text-center">
          <p className="text-gray-600 mb-6">No appointment data found.</p>
          <Link href="/booking" className="text-blue-600 hover:underline">
            Return to booking form
          </Link>
        </div>
      </motion.div>
    );
  }

  const handleNewBooking = () => {
    router.push('/booking');
  };

  const handleReturnHome = () => {
    router.push('/');
  };

  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  // Format time for display
  const formatTime = (time) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 === 0 ? 12 : hour % 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  // Format service name
  const formatService = (service) => {
    const serviceMap = {
      consultation: 'Consultation',
      checkup: 'Health Checkup',
      followup: 'Follow-up Visit',
    };
    return serviceMap[service?.toLowerCase()] || service;
  };

  const shouldReduceMotion = useReducedMotion();

  // Container animation
  const containerVariants = shouldReduceMotion
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.6,
            staggerChildren: 0.1,
            delayChildren: 0.2,
          },
        },
      };

  const itemVariants = shouldReduceMotion
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, scale: 0.8 },
        visible: {
          opacity: 1,
          scale: 1,
          transition: { type: 'spring', stiffness: 100 },
        },
      };

  // Checkmark animation
  const checkmarkVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        type: 'spring',
        stiffness: 150,
        damping: 15,
        delay: 0.3,
      },
    },
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center px-4 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
    >
      <Container className="max-w-md">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
        {/* Success Checkmark Circle */}
        <div className="flex justify-center mb-8">
          <motion.div
            className="relative"
            variants={checkmarkVariants}
          >
            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-green-400 to-green-500 flex items-center justify-center shadow-lg">
              <svg
                className="w-12 h-12 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </div>

            {/* Pulse effect */}
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-green-400"
              initial={{ scale: 1, opacity: 1 }}
              animate={{ scale: 1.4, opacity: 0 }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        </div>

        {/* Success Message */}
        <motion.div variants={itemVariants} className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Booking Confirmed!
          </h1>
          <p className="text-lg text-gray-600">
            Your appointment has been successfully scheduled.
          </p>
        </motion.div>

        {/* Appointment Details Card */}
        <motion.div
          variants={itemVariants}
          className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-6">
            Appointment Details
          </h2>

          <div className="space-y-5">
            {/* Date */}
            <motion.div
              className="flex items-start space-x-4"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-100">
                  <svg
                    className="w-6 h-6 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-medium">Date</p>
                <p className="text-base font-semibold text-gray-900">
                  {formatDate(appointment.date)}
                </p>
              </div>
            </motion.div>

            {/* Time */}
            <motion.div
              className="flex items-start space-x-4"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-purple-100">
                  <svg
                    className="w-6 h-6 text-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 2m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-medium">Time</p>
                <p className="text-base font-semibold text-gray-900">
                  {formatTime(appointment.time)}
                </p>
              </div>
            </motion.div>

            {/* Service */}
            <motion.div
              className="flex items-start space-x-4"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-indigo-100">
                  <svg
                    className="w-6 h-6 text-indigo-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-medium">Service</p>
                <p className="text-base font-semibold text-gray-900">
                  {formatService(appointment.service)}
                </p>
              </div>
            </motion.div>

            {/* Confirmation ID */}
            {appointment.id && (
              <motion.div
                className="flex items-start space-x-4 pt-4 border-t border-gray-200"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
              >
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gray-100">
                    <svg
                      className="w-6 h-6 text-gray-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                      />
                    </svg>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">
                    Confirmation ID
                  </p>
                  <p className="text-sm font-mono text-gray-900 break-all">
                    {appointment.id}
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Info Message */}
        <motion.div
          variants={itemVariants}
          className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8"
        >
          <p className="text-sm text-blue-700">
            A confirmation email has been sent to{' '}
            <span className="font-semibold">{appointment.email}</span>. Please
            arrive 10 minutes early.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          variants={itemVariants}
          className="space-y-3"
        >
          {/* Calendar Actions */}
          <div className="space-y-2">
            <a
              href={generateGoogleCalendarUrl(appointment)}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-block text-center px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 active:scale-95"
            >
              Add to Google Calendar
            </a>

            <a
              href={generateIcsDataUri(appointment)}
              download={`appointment-${appointment.id || 'event'}.ics`}
              className="w-full inline-block text-center px-6 py-3 bg-white text-gray-700 font-semibold rounded-lg border-2 border-gray-200 hover:border-gray-300 transition-all duration-200"
            >
              Download .ics
            </a>
          </div>

          <button
            onClick={handleNewBooking}
            className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 active:scale-95"
          >
            Book Another Appointment
          </button>

          <button
            onClick={handleReturnHome}
            className="w-full px-6 py-3 bg-white text-gray-700 font-semibold rounded-lg border-2 border-gray-200 hover:border-gray-300 transition-all duration-200 hover:bg-gray-50"
          >
            Return to Home
          </button>
        </motion.div>

        {/* Footer Note */}
        <motion.p
          variants={itemVariants}
          className="text-center text-sm text-gray-500 mt-6"
        >
          Thank you for choosing our service!
        </motion.p>
        </motion.div>
      </Container>
    </motion.div>
  );
}

// Helpers for calendar links
function toUTCStringForCalendar(date) {
  const yyyy = date.getUTCFullYear();
  const mm = String(date.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(date.getUTCDate()).padStart(2, '0');
  const hh = String(date.getUTCHours()).padStart(2, '0');
  const min = String(date.getUTCMinutes()).padStart(2, '0');
  const ss = String(date.getUTCSeconds()).padStart(2, '0');
  return `${yyyy}${mm}${dd}T${hh}${min}${ss}Z`;
}

function generateGoogleCalendarUrl(appointment) {
  try {
    const start = new Date(`${appointment.date}T${appointment.time}:00`);
    const end = new Date(start.getTime() + 60 * 60 * 1000); // default 1 hour
    const dates = `${toUTCStringForCalendar(start)}/${toUTCStringForCalendar(end)}`;
    const title = `Appointment: ${appointment.service}`;
    const details = `Confirmation ID: ${appointment.id || ''}\nName: ${appointment.name || ''}\nEmail: ${appointment.email || ''}`;
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: title,
      details,
      dates,
      // location: '',
    });
    return `https://www.google.com/calendar/render?${params.toString()}`;
  } catch (e) {
    return '#';
  }
}

function generateIcsDataUri(appointment) {
  try {
    const start = new Date(`${appointment.date}T${appointment.time}:00`);
    const end = new Date(start.getTime() + 60 * 60 * 1000);
    const dtstamp = toUTCStringForCalendar(new Date());
    const dtstart = toUTCStringForCalendar(start);
    const dtend = toUTCStringForCalendar(end);
    const uid = appointment.id || `appt-${Date.now()}`;

    const icsLines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Your Company//Booking//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:${uid}`,
      `DTSTAMP:${dtstamp}`,
      `DTSTART:${dtstart}`,
      `DTEND:${dtend}`,
      `SUMMARY:Appointment - ${appointment.service}`,
      `DESCRIPTION:Confirmation ID: ${appointment.id || ''}\\nName: ${appointment.name || ''}\\nEmail: ${appointment.email || ''}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ];

    const ics = icsLines.join('\r\n');
    return `data:text/calendar;charset=utf8,${encodeURIComponent(ics)}`;
  } catch (e) {
    return '#';
  }
}
