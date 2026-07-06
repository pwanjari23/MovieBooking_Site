// EmailJS REST API Client for client-side email dispatching

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const isConfigured = !!(
  SERVICE_ID && SERVICE_ID !== 'your_emailjs_service_id' &&
  TEMPLATE_ID && TEMPLATE_ID !== 'your_emailjs_template_id' &&
  PUBLIC_KEY && PUBLIC_KEY !== 'your_emailjs_public_key'
);

export const emailService = {
  isMock: !isConfigured,

  async sendBookingConfirmation({ userName, userEmail, userPhone, movieName, showtime, bookingId }) {
    const formattedShowtime = new Date(showtime).toLocaleString(undefined, {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    const templateParams = {
      to_name: userName,
      to_email: userEmail,
      email: userEmail,
      user_phone: userPhone,
      movie_name: movieName,
      showtime_info: formattedShowtime,
      booking_id: bookingId
    };

    if (!isConfigured) {
      console.log('✉️ Email Simulation:', templateParams);
      return { mock: true, message: 'Simulation success. Credentials missing.' };
    }

    const payload = {
      service_id: SERVICE_ID,
      template_id: TEMPLATE_ID,
      user_id: PUBLIC_KEY,
      template_params: templateParams
    };

    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Email dispatch failed: ${errorText || response.statusText}`);
    }

    return { mock: false };
  }
};
