import emailjs from '@emailjs/browser';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';

const isPlaceholder = (val) =>
  !val ||
  val.includes('xxxxxxx') ||
  val.includes('your_');

export const isEmailJSConfigured =
  !isPlaceholder(SERVICE_ID) &&
  !isPlaceholder(TEMPLATE_ID) &&
  !isPlaceholder(PUBLIC_KEY);

if (isEmailJSConfigured) {
  emailjs.init(PUBLIC_KEY);
}

export const sendEmail = async (templateParams) => {
  if (!isEmailJSConfigured) {
    // Interactive demo mode when EmailJS env vars are not configured
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { success: true, demo: true };
  }

  try {
    const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams);
    return { success: true, data: response };
  } catch (error) {
    return { success: false, error: error?.text || error?.message || 'Failed to send email' };
  }
};

export const sendReservationEmail = (data) => {
  return sendEmail({
    to_email: data.email,
    to_name: data.name,
    subject: 'Reservation Confirmation',
    message: `Your table reservation for ${data.guests} guests on ${data.date} at ${data.time} has been confirmed.`,
  });
};

export const sendAppointmentEmail = (data) => {
  return sendEmail({
    to_email: data.email,
    to_name: data.name,
    subject: 'Appointment Confirmation',
    message: `Your appointment with ${data.doctor} on ${data.date} at ${data.time} has been confirmed.`,
  });
};

export const sendOrderEmail = (data) => {
  return sendEmail({
    to_email: data.email,
    to_name: data.name,
    subject: 'Order Confirmation',
    message: `Your order #${data.orderId} has been confirmed. Total: ₹${data.total}`,
  });
};
