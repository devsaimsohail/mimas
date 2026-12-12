// Every contact fact lives here. Change it once, it changes everywhere.

export const CONFIRM = '[CONFIRM]';

export const site = {
  name: "Mima's Grooming",
  wordmark: "mima's",
  title: "Dog Grooming in Allenby Gardens, Adelaide | Mima's Grooming",
  description:
    "Mima's is a small, friendly dog grooming salon on Port Road, Allenby Gardens. Gentle, patient grooming: first haircuts, wash 'n' dry, full-coat makeovers, skin and flea treatments.",
  ownSummary:
    'a friendly and welcoming professional dog grooming salon, where we are passionate in providing our clients a high standard of service.',
  womenOwned: true,

  address: {
    street: '562 Port Road',
    suburb: 'Allenby Gardens',
    state: 'SA',
    postcode: '5009',
    city: 'Adelaide',
    country: 'AU',
  },
  geo: { lat: -34.8942, lng: 138.5547 },

  phone: {
    display: '(08) 7225 8800',
    tel: '+61872258800',
  },
  email: 'bookings@mimasgrooming.com.au',

  social: {
    instagram: { handle: '@mimasgrooming_', url: 'https://www.instagram.com/mimasgrooming_' },
    facebook: { handle: 'mimasgrooming', url: 'https://www.facebook.com/mimasgrooming' },
  },

  maps: {
    url: 'https://maps.google.com/?cid=9461956810456824168',
    embed:
      "https://www.google.com/maps?q=Mima's+Grooming,+562+Port+Road,+Allenby+Gardens+SA+5009&z=16&output=embed",
  },

  proof: {
    googleRating: 4.7,
    googleReviews: 158,
    facebookRecommend: 98,
    facebookReviews: 288,
  },

  // Only Monday's 8:30am opening is publicly verified.
  // Fill in the rest (use null for closed) and the site updates itself.
  hours: [
    { day: 'Monday', short: 'Mon', text: `Opens 8:30am · close ${CONFIRM}` },
    { day: 'Tuesday', short: 'Tue', text: CONFIRM },
    { day: 'Wednesday', short: 'Wed', text: CONFIRM },
    { day: 'Thursday', short: 'Thu', text: CONFIRM },
    { day: 'Friday', short: 'Fri', text: CONFIRM },
    { day: 'Saturday', short: 'Sat', text: CONFIRM },
    { day: 'Sunday', short: 'Sun', text: CONFIRM },
  ] as { day: string; short: string; text: string | null }[],

  // Add only if the client supplies their own wording.
  acknowledgementOfCountry: null as string | null,
} as const;

export const fullAddress = `${site.address.street}, ${site.address.suburb} ${site.address.state} ${site.address.postcode}`;

export const nav = [
  { href: '#services', label: 'Services' },
  { href: '#visit', label: 'The Visit' },
  { href: '#notes', label: 'Notes' },
  { href: '#find-us', label: 'Find us' },
] as const;
