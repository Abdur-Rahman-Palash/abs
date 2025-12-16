// Shared in-memory storage for bookings across API routes
// This persists for the lifetime of the Node.js server process
let bookings = [];

export function getBookings() {
  return bookings;
}

export function setBookings(newBookings) {
  bookings = newBookings;
}

export function addBooking(booking) {
  bookings.push(booking);
  return booking;
}

export function getBookingsByDate(date) {
  return bookings.filter(booking => booking.date === date);
}
