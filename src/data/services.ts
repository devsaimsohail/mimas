// The four real services. Do not add others.
// price / duration: fill these in when the client confirms them.
// While null, the site shows "Call for a quote".

export interface Service {
  id: string;
  numeral: string;
  name: string;
  /** one line, shown on the tag */
  line: string;
  /** drawer copy */
  body: string;
  /** what's included, only facts the salon has stated */
  included: string[];
  /** visible [CONFIRM] note, rendered as an editable placeholder */
  confirm?: string;
  price: string | null;
  duration: string | null;
}

export const services: Service[] = [
  {
    id: 'grooming-styling',
    numeral: '01',
    name: 'Grooming & Styling',
    line: 'Full cuts and styling, first haircuts included.',
    body: "A cut chosen with you, for your dog's coat and lifestyle. First haircuts welcome.",
    included: ['Full cut and styling', "A dog's very first haircut, taken slowly"],
    price: null,
    duration: null,
  },
  {
    id: 'wash-n-dry',
    numeral: '02',
    name: "Wash 'n' Dry",
    line: 'Bath, blow dry, brush, tidy and nails.',
    body: 'Bath, blow dry, brush, a neat trim around the eyes, paws and private areas, and a nail clip. Our most popular tidy-up, and often easier to fit in sooner.',
    included: [
      'Bath',
      'Blow dry',
      'Brush out',
      'Trim around the eyes, paws and private areas',
      'Nail clip',
    ],
    price: null,
    duration: null,
  },
  {
    id: 'skin-treatments',
    numeral: '03',
    name: 'Skin Treatments',
    line: 'Gentle care for itchy, dry or sensitive skin.',
    body: 'Gentle care for itchy, dry or sensitive skin.',
    included: [],
    confirm: 'exact treatments offered',
    price: null,
    duration: null,
  },
  {
    id: 'flea-treatments',
    numeral: '04',
    name: 'Flea Treatments',
    line: 'Treatment and a proper clean-up.',
    body: 'Treatment and a proper clean-up when fleas have moved in.',
    included: [],
    confirm: 'exact treatments offered',
    price: null,
    duration: null,
  },
];

export const serviceOptions = [...services.map((s) => ({ value: s.id, label: s.name })), { value: 'not-sure', label: 'Not sure' }];

/** Other facts still to confirm with the client (listed in the README too). */
export const policies = {
  breedsAndSizes: null as string | null,
  vaccinations: null as string | null,
  cancellation: null as string | null,
};
