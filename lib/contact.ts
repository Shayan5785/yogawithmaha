// lib/contact.ts

export const CONTACT = {
  phone: '+923008288402',
  phoneDisplay: '+92 300 8288402',
  email: 'contact@shanmek.com',
  whatsappNumber: '923008288402',
  whatsappDefaultMessage: "Hi! I'd like to inquire about yoga classes at Yoga with Maha.",
} as const;

// Standard WhatsApp link for general inquiries
export function getWhatsAppUrl(message = CONTACT.whatsappDefaultMessage) {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// New: Dynamic WhatsApp link for specific pricing plans
export function getWhatsAppBookingUrl(planName: string, price: string) {
  const message = `Hi Maha! I'd like to book the ${planName} plan (${price}). `;

  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const SUBJECT_LABELS: Record<string, string> = {
  classes: 'Class Inquiry',
  private: 'Private Session',
  events: 'Events & Workshops',
};