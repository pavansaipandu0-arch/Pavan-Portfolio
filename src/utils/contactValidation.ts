export interface ContactFormValues {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(
  values: ContactFormValues,
  requirePhone = false
): ContactValidationErrors {
  const errors: ContactValidationErrors = {};

  const trimmedName = values.name.trim();
  if (!trimmedName) {
    errors.name = 'Please enter your name.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (requirePhone) {
    const trimmedPhone = (values.phone ?? '').trim();
    if (!trimmedPhone) {
      errors.phone = 'Please enter your phone number.';
    } else if (trimmedPhone.replace(/[^\d]/g, '').length < 7) {
      errors.phone = 'Please enter a valid phone number.';
    }
  }

  const trimmedMessage = values.message.trim();
  if (!trimmedMessage) {
    errors.message = 'Please enter your message.';
  } else if (trimmedMessage.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

export function buildFormattedInquiry(values: ContactFormValues, brandName: string): string {
  const lines = [
    `Inquiry for ${brandName}`,
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
  ];

  if (values.phone?.trim()) {
    lines.push(`Phone: ${values.phone.trim()}`);
  }

  lines.push(`Message: ${values.message.trim()}`);
  return lines.join('\n');
}
