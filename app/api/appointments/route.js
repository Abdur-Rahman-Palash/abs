import { getBookings, setBookings, addBooking, getBookingsByDate } from './store.js';

/**
 * Validation helper functions
 */
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validatePhone(phone) {
  // Remove non-numeric characters and count digits
  const digitsOnly = phone.replace(/\D/g, '');
  return digitsOnly.length >= 10;
}

function validateName(name) {
  return /^[a-zA-Z\s]+$/.test(name) && name.length >= 2 && name.length <= 50;
}

function isValidDate(dateString) {
  const date = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  // Check if date is valid and in the future (within 30 days)
  if (date < today) return false;
  
  const thirtyDaysFromNow = new Date(today);
  thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);
  
  return date <= thirtyDaysFromNow;
}

function isValidTime(time) {
  // Valid times: 09:00, 10:00, 11:00, 12:00, 13:00, 14:00, 15:00, 16:00, 17:00
  const validTimes = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];
  return validTimes.includes(time);
}

function isValidService(service) {
  const validServices = ['consultation', 'checkup', 'followup'];
  return validServices.includes(service?.toLowerCase());
}

/**
 * POST /api/appointments
 * Create a new appointment booking
 */
export async function POST(request) {
  try {
    const data = await request.json();

    // Validate all required fields exist
    const requiredFields = ['name', 'email', 'phone', 'date', 'time', 'service'];
    const missingFields = requiredFields.filter(field => !data[field]);

    if (missingFields.length > 0) {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'Validation failed',
          details: `Missing required fields: ${missingFields.join(', ')}`,
        }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Validate field formats
    const validationErrors = [];

    if (!validateName(data.name)) {
      validationErrors.push('Name must be 2-50 characters and contain only letters');
    }

    if (!validateEmail(data.email)) {
      validationErrors.push('Invalid email format');
    }

    if (!validatePhone(data.phone)) {
      validationErrors.push('Phone number must contain at least 10 digits');
    }

    if (!isValidDate(data.date)) {
      validationErrors.push('Date must be within the next 30 days');
    }

    if (!isValidTime(data.time)) {
      validationErrors.push('Invalid time slot selected');
    }

    if (!isValidService(data.service)) {
      validationErrors.push('Invalid service selected');
    }

    if (validationErrors.length > 0) {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'Validation failed',
          details: validationErrors,
        }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Check for duplicate booking (same date, time, and email)
    const isDuplicate = getBookings().some(
      booking =>
        booking.date === data.date &&
        booking.time === data.time &&
        booking.email === data.email
    );

    if (isDuplicate) {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'Booking conflict',
          details: 'You already have a booking for this date and time',
        }),
        { status: 409, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Check if time slot is already booked by another user
    const timeSlotBooked = getBookings().some(
      booking =>
        booking.date === data.date &&
        booking.time === data.time
    );

    if (timeSlotBooked) {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'Time slot unavailable',
          details: 'This time slot has already been booked',
        }),
        { status: 409, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Create appointment object
    const appointment = {
      id: `APT-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      name: data.name.trim(),
      email: data.email.toLowerCase().trim(),
      phone: data.phone.trim(),
      date: data.date,
      time: data.time,
      service: data.service.toLowerCase(),
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      notes: data.notes || '',
    };

    // Store in in-memory array
    addBooking(appointment);

    console.log(`✓ Appointment booked: ${appointment.id}`, {
      name: appointment.name,
      email: appointment.email,
      date: appointment.date,
      time: appointment.time,
    });

    // Attempt to send notifications (email / WhatsApp) if configured via env
    let emailResult = { sent: false, reason: 'not-configured' };
    let whatsappResult = { sent: false, reason: 'not-configured' };

    try {
      emailResult = await sendEmailNotification(appointment);
    } catch (e) {
      console.error('Email notification error:', e);
      emailResult = { sent: false, error: String(e) };
    }

    try {
      whatsappResult = await sendWhatsAppNotification(appointment);
    } catch (e) {
      console.error('WhatsApp notification error:', e);
      whatsappResult = { sent: false, error: String(e) };
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Appointment booked successfully!',
        appointment: {
          id: appointment.id,
          date: appointment.date,
          time: appointment.time,
          service: appointment.service,
          status: appointment.status,
          createdAt: appointment.createdAt,
        },
        notifications: {
          email: emailResult,
          whatsapp: whatsappResult,
        },
      }),
      { status: 201, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('❌ Appointment booking error:', error);

    return new Response(
      JSON.stringify({
        success: false,
        error: 'Failed to process booking',
        details: 'An unexpected error occurred. Please try again.',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

/**
 * Send an email notification using SendGrid HTTP API when configured.
 * Expects environment variables: SENDGRID_API_KEY, NOTIFY_EMAIL_FROM, NOTIFY_EMAIL_TO
 */
async function sendEmailNotification(appointment) {
  const apiKey = process.env.SENDGRID_API_KEY;
  const to = process.env.NOTIFY_EMAIL_TO;
  const from = process.env.NOTIFY_EMAIL_FROM || process.env.NOTIFY_EMAIL_TO;
  if (!apiKey || !to) return { sent: false, reason: 'missing-sendgrid-config' };

  const subject = `Appointment Confirmation — ${appointment.date} ${appointment.time}`;
  const plain = `Hello ${appointment.name},\n\nYour appointment for ${appointment.service} is confirmed on ${appointment.date} at ${appointment.time}.\n\nID: ${appointment.id}\n\nThank you.`;
  const html = `<p>Hello ${appointment.name},</p><p>Your appointment for <strong>${appointment.service}</strong> is confirmed on <strong>${appointment.date}</strong> at <strong>${appointment.time}</strong>.</p><p>ID: <code>${appointment.id}</code></p><p>Thank you.</p>`;

  const payload = {
    personalizations: [{ to: [{ email: to }] }],
    from: { email: from },
    subject,
    content: [
      { type: 'text/plain', value: plain },
      { type: 'text/html', value: html },
    ],
  };

  const res = await fetch('https://api.sendgrid.com/v3/mail/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (res.ok) return { sent: true };
  const text = await res.text();
  return { sent: false, status: res.status, body: text };
}

/**
 * Send a WhatsApp message via Twilio REST API when configured.
 * Expects: TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_WHATSAPP_FROM
 */
async function sendWhatsAppNotification(appointment) {
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_WHATSAPP_FROM; // e.g., 'whatsapp:+1415xxxxxxx'
  const toPhone = appointment.phone;
  if (!sid || !token || !from || !toPhone) return { sent: false, reason: 'missing-twilio-config' };

  // Basic normalization: keep digits and plus if present
  const normalized = (toPhone || '').replace(/[^+0-9]/g, '');
  const to = normalized.startsWith('+') ? `whatsapp:${normalized}` : `whatsapp:+${normalized}`;

  const body = `Your appointment is confirmed: ${appointment.service} on ${appointment.date} at ${appointment.time}. ID: ${appointment.id}`;

  const params = new URLSearchParams();
  params.append('From', from);
  params.append('To', to);
  params.append('Body', body);

  const auth = Buffer.from(`${sid}:${token}`).toString('base64');
  const url = `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`;

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: params.toString(),
  });

  const json = await res.json().catch(() => null);
  if (res.ok) return { sent: true, sid: json?.sid };
  return { sent: false, status: res.status, body: json };
}

/**
 * GET /api/appointments
 * Retrieve all bookings or filter by date
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get('date');

    let filteredBookings = getBookings();

    // Filter by date if provided
    if (date) {
      filteredBookings = getBookings().filter(booking => booking.date === date);
    }

    // Return bookings with sanitized data (no sensitive info)
    const sanitizedBookings = filteredBookings.map(booking => ({
      id: booking.id,
      date: booking.date,
      time: booking.time,
      service: booking.service,
      status: booking.status,
      createdAt: booking.createdAt,
    }));

    return new Response(
      JSON.stringify({
        success: true,
        total: sanitizedBookings.length,
        bookings: sanitizedBookings,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('❌ Error fetching bookings:', error);

    return new Response(
      JSON.stringify({
        success: false,
        error: 'Failed to retrieve bookings',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
