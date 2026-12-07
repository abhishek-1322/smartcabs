// Form definitions shared by the React forms (client-side validation) and the
// Express API (server-side validation). Field labels, order, required flags and
// messages are taken verbatim from the live site's widget configuration.

export const FORM_MESSAGES = {
  required: 'Please fill in this required field',
  phone: 'Please enter a valid phone number.',
  email: 'Please enter a valid email address.',
  emailTooLong: 'Your email address is too long',
  sending: 'Sending',
  failure: 'Something went wrong while sending your message, please try again later',
};

// type: text | textarea | phone | email
// group (optional): visual grouping in the booking card (trip | onward | return | contact)
export const FORMS = {
  'one-way': {
    title: 'Get Fare',
    subject: 'One Way Service – Get Fare',
    submitLabel: 'Submit',
    successMessage: 'Thank you for applying! We look forward to getting to know you better.',
    fields: [
      { name: 'from', label: 'From', type: 'text', required: true, column: 1, group: 'trip' },
      { name: 'to', label: 'To', type: 'text', required: true, column: 1, group: 'trip' },
      { name: 'dateTime', label: 'Date & Time', type: 'textarea', required: false, column: 1, group: 'trip' },
      { name: 'name', label: 'Name', type: 'text', required: true, column: 2, group: 'contact' },
      { name: 'phone', label: 'Phone', type: 'phone', required: true, column: 2, group: 'contact' },
      { name: 'email', label: 'Email', type: 'email', required: true, column: 2, replyTo: true, group: 'contact' },
    ],
  },
  'round-trip': {
    title: 'Get Fair',
    subject: 'Round-Trip & Up-Down – Get Fair',
    submitLabel: 'Submit',
    successMessage: 'Thank you for applying! We look forward to getting to know you better.',
    fields: [
      { name: 'from', label: 'From', type: 'text', required: true, group: 'onward' },
      { name: 'to', label: 'To', type: 'text', required: true, group: 'onward' },
      { name: 'dateTiming', label: 'Date & Timing', type: 'textarea', required: false, group: 'onward' },
      { name: 'returnFrom', label: 'From', type: 'text', required: true, group: 'return' },
      { name: 'returnTo', label: 'To', type: 'text', required: true, group: 'return' },
      { name: 'returnDateTime', label: 'Date & Time', type: 'textarea', required: false, group: 'return' },
      { name: 'name', label: 'Name', type: 'text', required: true, group: 'contact' },
      { name: 'phone', label: 'Phone', type: 'phone', required: true, group: 'contact' },
      { name: 'email', label: 'Email', type: 'email', required: true, replyTo: true, group: 'contact' },
    ],
  },
  contact: {
    title: 'Drop us a line!',
    subject: 'Contact Us – Drop us a line!',
    submitLabel: 'Send',
    successMessage: 'Thank you for your inquiry! We will get back to you within 48 hours.',
    fields: [
      { name: 'name', label: 'Name', type: 'text', required: false },
      { name: 'email', label: 'Email', type: 'email', required: true, replyTo: true },
      { name: 'message', label: 'Message', type: 'textarea', required: false },
    ],
  },
  message: {
    title: 'Contact Us',
    subject: 'Website message',
    submitLabel: 'Send',
    successMessage: "Thanks for the message. We'll get back to you as soon as we can.",
    fields: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'phone', label: 'Mobile', type: 'phone', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true, replyTo: true },
      { name: 'message', label: 'How can we help?', type: 'textarea', required: true },
    ],
  },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Accepts international formats: optional +, digits, spaces, dashes, dots, parentheses; 7–15 digits.
const PHONE_RE = /^\+?[\d\s().-]+$/;

export function validateField(field, rawValue) {
  const value = (rawValue ?? '').toString().trim();
  if (!value) return field.required ? FORM_MESSAGES.required : null;
  if (field.type === 'email') {
    if (value.length > 254) return FORM_MESSAGES.emailTooLong;
    if (!EMAIL_RE.test(value)) return FORM_MESSAGES.email;
  }
  if (field.type === 'phone') {
    const digits = value.replace(/\D/g, '');
    if (!PHONE_RE.test(value) || digits.length < 7 || digits.length > 15) return FORM_MESSAGES.phone;
  }
  return null;
}

export function validateForm(formId, values) {
  const form = FORMS[formId];
  const errors = {};
  form.fields.forEach((f) => {
    const err = validateField(f, values[f.name]);
    if (err) errors[f.name] = err;
  });
  return errors;
}
