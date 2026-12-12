// Public Google reviews, quoted verbatim (spelling and grammar untouched).
// [CONFIRM] the client is happy to feature these before going live.

export interface Review {
  id: string;
  author: string;
  stars: number;
  tag?: string;
  quote: string;
  context?: string;
  ownerReply?: string;
  /** the big pull-quote card */
  pull?: boolean;
}

export const reviews: Review[] = [
  {
    id: 'hannah',
    author: 'Hannah P.',
    stars: 5,
    tag: 'first haircut',
    quote:
      "Mima's Grooming is so amazing at what they're doing and couldn't not recommend enough. This is my pup first haircut. Thanks to Mima's and the team have made it such a wonderful experience for her. She came out looking completely gorgeous",
    ownerReply: "We love having coco, she's a great poser that girl for photos ☺️",
  },
  {
    id: 'deb',
    author: 'Deb G.',
    stars: 5,
    tag: 'Local Guide',
    quote: 'My furbabies always look perfectly pampered after a visit.',
    pull: true,
  },
  {
    id: 'rebecca',
    author: 'Rebecca W.',
    stars: 5,
    tag: 'Cavoodle',
    quote:
      'We took our Cavoodle to Mimas for a full groom. Amazing service and a great team! The cut is exactly what I asked for, she was ready to be picked up exactly when they told me and she smelt amazing.',
    ownerReply: 'we are happy you loved the groom we did on Normi, we are glad you have found us 💕',
  },
  {
    id: 'shilpa',
    author: 'Shilpa K.',
    stars: 5,
    tag: 'Labrador',
    quote: "…the staff at Mima's grooming were very sweet about it…",
    context: 'on turning up a month early',
    ownerReply: "we adore Leo he's always happy and makes everyone smile",
  },
  {
    id: 'helen',
    author: 'Helen H.',
    stars: 5,
    quote: 'Fantastic service. Lovely staff. My pup really enjoys herself! Highly recommended.',
  },
];

// Review topics as Google groups them.
export const topics = [
  { label: 'first haircut', count: 7 },
  { label: 'nail clipping', count: 7 },
  { label: 'dog happiness', count: 6 },
  { label: 'nervous dogs', count: 3 },
];
