'use client';

import { useSearchParams } from 'next/navigation';
import BookingSuccess from '@/src/components/booking/BookingSuccess';

export default function SuccessPage() {
  const searchParams = useSearchParams();

  // Get appointment data from URL params
  const appointment = {
    id: searchParams.get('id'),
    date: searchParams.get('date'),
    time: searchParams.get('time'),
    service: searchParams.get('service'),
    email: searchParams.get('email'),
    name: searchParams.get('name'),
  };

  // If no appointment data, show error state
  if (!appointment.date || !appointment.time) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md">
          <p className="text-gray-600 mb-6">No appointment data found.</p>
          <a href="/booking" className="text-blue-600 hover:underline font-semibold">
            Return to booking form
          </a>
        </div>
      </div>
    );
  }

  return <BookingSuccess appointment={appointment} />;
}
