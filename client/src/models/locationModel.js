/**
 * Store metadata and scroll-choreographed hero feature beats.
 * Consumed by HomeHeroSection, StoreLocationSection, and Footer.
 */
export const locationData = {
  brandName: 'Four Laban',
  tagline: 'Layered Egyptian Milk Desserts',
  landmark: 'Opp. Mandi Manzil',
  town: 'Karunagappally',
  fullAddress: 'Opp. Mandi Manzil, NH 66, Karunagappally, Kollam, Kerala 690518',
  hours: 'Daily · 12:00 PM – 12:00 AM',
  hoursNote: 'Walk-in & takeaway available late into the evening',
  phoneDisplay: '+91 98470 00000',
  phoneHref: 'tel:+919847000000',
  instagramHandle: '@fourlaban.karunagappally',
  instagramUrl: 'https://instagram.com',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Opp+Mandi+Manzil+Karunagappally+Kerala',
  embedUrl:
    'https://maps.google.com/maps?q=Mandi%20Manzil%20Karunagappally%20Kerala&t=&z=15&ie=UTF8&iwloc=&output=embed',
};

/**
 * Scroll-driven feature beats synchronized to the 96-frame hero assembly
 * sequence (`public/images/herosection-webp/frame-001.webp` -> `frame-096.webp`).
 *
 * Beat timings follow the exact visual progression of the bowl:
 *  - 0.00–0.18: Floating exploded stack opening
 *  - 0.16–0.36: Feature 01 — Milk-Soaked Qashtouta sponge base
 *  - 0.34–0.54: Feature 02 — Fresh Ashta Cream layer
 *  - 0.52–0.72: Feature 03 — Golden Toasted Kunafa crunch
 *  - 0.70–0.88: Feature 04 — Tri-Flavor Topping crown converging into view
 *  - 0.86–1.00: Fully assembled Four Laban ceramic bowl finale
 */
export const heroStages = [
  {
    id: 'opening',
    kind: 'hero',
    step: '00',
    eyebrow: 'Four Laban · Karunagappally',
    title: 'Four Layers. Zero Compromise.',
    detail:
      'Scroll to assemble our signature Egyptian Qashtouta — chilled layer by golden layer.',
    tags: ['Crafted Fresh Daily', 'Served Chilled'],
    range: [0.0, 0.17],
    align: 'left',
  },
  {
    id: 'milk-soaked-qashtouta',
    kind: 'feature',
    step: '01',
    percentLabel: 'Base Layer',
    title: 'Milk-Soaked Qashtouta',
    detail:
      'Airy golden sponge steeped in chilled whole milk for a tender, melt-on-the-spoon foundation.',
    tags: ['Whole Milk Soak', 'Ultra Tender'],
    range: [0.16, 0.36],
    align: 'left',
  },
  {
    id: 'fresh-ashta-cream',
    kind: 'feature',
    step: '02',
    percentLabel: 'Cream Layer',
    title: 'Fresh Ashta Cream',
    detail:
      'Hand-whipped daily for silky, cloud-light clotted cream richness that keeps sweetness restrained.',
    tags: ['Chilled Daily', 'Silky Dairy'],
    range: [0.34, 0.54],
    align: 'right',
  },
  {
    id: 'golden-toasted-kunafa',
    kind: 'feature',
    step: '03',
    percentLabel: 'Crunch Layer',
    title: 'Golden Toasted Kunafa',
    detail:
      'Fine kataifi pastry threads toasted in clarified butter for crisp, enduring amber crunch.',
    tags: ['Clarified Butter', 'Crisp Kataifi'],
    range: [0.52, 0.72],
    align: 'left',
  },
  {
    id: 'tri-flavor-topping',
    kind: 'feature',
    step: '04',
    percentLabel: 'Signature Crown',
    title: 'Tri-Flavor Topping',
    detail:
      'Crushed green pistachio, feathered white chocolate swirl, and roasted hazelnut milk chocolate.',
    tags: ['Pistachio', 'White Chocolate', 'Hazelnut'],
    range: [0.7, 0.88],
    align: 'right',
  },
  {
    id: 'finale',
    kind: 'finale',
    step: '05',
    eyebrow: 'Ready Chilled · Opp. Mandi Manzil',
    title: 'Every Layer, Locked In.',
    detail:
      'Hand-assembled to order inside our signature ceramic bowl — light, crisp, and balanced to the last spoonful.',
    tags: ['Open Daily 12 PM – 12 AM'],
    range: [0.87, 1.0],
    align: 'left',
  },
];
