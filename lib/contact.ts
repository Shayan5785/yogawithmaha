// lib/contact.ts

export const CONTACT = {
  email: 'contact@yogawithmaha.pk',
  location: 'Block F, North Nazimabad, Karachi, Pakistan',
  locationShort: 'Block F, North Nazimabad',
  instagramUrl: 'https://www.instagram.com/yogawithmaha',
  linkedinUrl: 'https://www.linkedin.com/company/yoga-with-maha',
  // TODO: Replace with Maha's YouTube channel URL when available
  youtubeUrl: 'https://www.youtube.com/@yogawithmaha',
} as const;

export const INTERESTED_IN_LABELS: Record<string, string> = {
  group: 'Group Classes',
  personal: 'Personal 1-on-1 Coaching',
  corporate: 'Corporate Wellness',
  workshops: 'Workshops & Retreats',
  general: 'General Inquiry',
};

export const HEAR_ABOUT_LABELS: Record<string, string> = {
  instagram: 'Instagram',
  friend: 'Word of Mouth / Friend',
  linkedin: 'LinkedIn',
  google: 'Google Search',
  event: 'Event / Workshop',
  other: 'Other',
};

export const GENDER_LABELS: Record<string, string> = {
  female: 'Female',
  male: 'Male',
  prefer_not: 'Prefer not to say',
};
