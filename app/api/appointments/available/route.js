import { getBookingsByDate } from '../store.js';

/**
 * GET /api/appointments/available?date=YYYY-MM-DD
 * Get available time slots for a specific date
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get('date');

    if (!date) {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'Date parameter is required',
        }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // All available time slots
    const allTimeSlots = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

    // Get booked times for the requested date
    const bookedTimes = getBookingsByDate(date).map(booking => booking.time);

    // Calculate available slots
    const availableSlots = allTimeSlots.filter(time => !bookedTimes.includes(time));

    return new Response(
      JSON.stringify({
        success: true,
        date,
        totalSlots: allTimeSlots.length,
        bookedSlots: bookedTimes,
        availableSlots,
        availableCount: availableSlots.length,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('❌ Error checking available slots:', error);

    return new Response(
      JSON.stringify({
        success: false,
        error: 'Failed to check available slots',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
