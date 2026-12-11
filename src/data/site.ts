// Single source of truth for ChefPro Guyana facts used in the demo.
// Only facts from the brief / ChefPro Guyana's own public channels. No invented prices, stats or reviews.

export const site = {
  name: 'ChefPro Guyana',
  tagline: 'Making Comfortable Living Affordable',
  phoneDisplay: '741-4663',
  phoneMnemonic: '741-HOME',
  phoneHref: 'tel:+5927414663',
  whatsapp: '5927414663',
  showroom: {
    name: 'Diamond Showroom',
    address: '3rd Avenue, Diamond, East Bank Demerara',
    billing: 'Billed as the largest prefab showroom in Guyana',
    mapsQuery: '3rd Avenue, Diamond, East Bank Demerara, Guyana',
    hours: null as string | null, // placeholder until confirmed
  },
  linden: {
    // From ChefPro Guyana's Facebook post of 8 Dec 2026 ("Visit our Diamond & Linden showrooms")
    phoneDisplay: '768-4663',
    phoneHref: 'tel:+5927684663',
  },
  launch: {
    date: 'March 2026',
    director: 'Manisha Lakhan',
    minister: 'Housing Minister Collin Croal',
  },
  rebate: {
    amount: 100_000,
    groups: ['Farmers', 'Healthcare workers', 'Service professionals'],
  },
  social: {
    facebook: 'https://www.facebook.com/p/Chefpro-Guyana-61578188532137/',
    tiktok: 'https://www.tiktok.com/@chefpro.guyana',
    instagram: 'https://www.instagram.com/chefproguyana/',
    facebookFollowers: '23K',
    tiktokFollowers: '12.6K',
    tiktokLikes: '55.2K',
  },
  press: [
    { outlet: 'News Room Guyana', title: 'Showroom launch coverage', href: 'https://www.youtube.com/watch?v=Um4-RPEy__g' },
    { outlet: 'iNews Guyana', title: 'Berbice expo coverage', href: 'https://inewsguyana.com/labour-shortage-pushes-farmers-towards-agricultural-drones/' },
    { outlet: 'Guyana Times', title: 'Berbice expo coverage', href: 'https://guyanatimesgy.com/labour-shortage-pushes-farmers-towards-agricultural-drones/' },
  ],
};

export const HERO_PRICE = 9_300_000;

export const threeBedSpecs = [
  '3 bedrooms',
  '1 toilet & bath',
  '1 AC unit',
  '10 windows',
  'Main door + emergency exit',
  'Insulated, soundproof walls',
  'Fireproof panels',
  'SPC flooring',
  'Gable roof with guttering',
  'Electrical & plumbing',
  'Warranty & replacement parts',
  'Customisable floor plan',
];

export const standardInclusions = [
  { key: 'electrical', title: 'Electrical', body: 'Wired and ready, so you are not hiring a second crew.' },
  { key: 'plumbing', title: 'Plumbing', body: 'Kitchen and bathroom lines run before handover.' },
  { key: 'grills', title: 'Security grills', body: 'Peace of mind on every opening.' },
  { key: 'heater', title: 'Tankless water heater', body: 'Hot water on demand, no tank taking up space.' },
  { key: 'sink', title: 'Smart sink', body: 'A modern kitchen touch, included as standard.' },
  { key: 'camera', title: 'Camera system', body: 'Keep an eye on home from your phone.' },
  { key: 'alarm', title: 'Alarm', body: 'Built-in security from day one.' },
  { key: 'fire', title: 'Fire system', body: 'Fire safety designed in, alongside fireproof panels.' },
  { key: 'support', title: 'Lifetime after-sales support', body: 'Replacement parts and a team that picks up the phone, for life.' },
] as const;

export type ModelId = 'three-bed' | 'four-bed' | 'two-storey' | 'deluxe' | 'business';

export interface ModelInfo {
  id: ModelId;
  name: string;
  kicker: string;
  price: number | null;
  summary: string;
  facts: { label: string; value: string }[];
  specs: string[];
  images: string[]; // photo keys in src/assets/photos
}

export const models: ModelInfo[] = [
  {
    id: 'three-bed',
    name: '3-Bedroom House',
    kicker: 'Flagship',
    price: HERO_PRICE,
    summary: 'The home that started the conversation. 800 sq ft of finished, move-in living, with the full package included.',
    facts: [
      { label: 'Size', value: '800 sq ft (20×40)' },
      { label: 'Install', value: '3–4 months' },
      { label: 'Bedrooms', value: '3' },
      { label: 'Bath', value: '1' },
    ],
    specs: threeBedSpecs,
    images: ['exterior-wood-front', 'interior-hallway', 'interior-kitchen', 'interior-room', 'interior-wardrobe', 'interior-hall-glass'],
  },
  {
    id: 'four-bed',
    name: 'Spacious 4-Bedroom',
    kicker: 'For growing families',
    price: null,
    summary: 'One more bedroom, the same full package. Ask the team for current pricing and floor plans.',
    facts: [
      { label: 'Bedrooms', value: '4' },
      { label: 'Floor plan', value: 'Customisable' },
      { label: 'Price', value: 'On request' },
    ],
    specs: ['4 bedrooms', 'Electrical & plumbing', 'Security grills', 'Customisable floor plan', 'Lifetime after-sales support'],
    images: ['interior-hall-glass', 'exterior-wood-angle', 'interior-kitchen', 'interior-room'],
  },
  {
    id: 'two-storey',
    name: '2-Storey Units',
    kicker: 'Build up, not out',
    price: null,
    summary: 'Stacked living for smaller lots, with a real upstairs. See one in person at the Diamond showroom.',
    facts: [
      { label: 'Levels', value: '2' },
      { label: 'Floor plan', value: 'Customisable' },
      { label: 'Price', value: 'On request' },
    ],
    specs: ['Two full floors', 'Electrical & plumbing', 'Security grills', 'Customisable layout', 'Lifetime after-sales support'],
    images: ['two-storey-showroom-front', 'two-storey-showroom-angle', 'two-storey-balcony', 'compound-pool-dusk', 'two-storey-showroom-wide'],
  },
  {
    id: 'deluxe',
    name: 'ChefPro Deluxe',
    kicker: 'Premium line',
    price: null,
    summary: '“Why buy a box… when you can own a ChefPro?” Better design, fire-resistant panels and premium insulation.',
    facts: [
      { label: 'Design', value: 'Upgraded' },
      { label: 'Panels', value: 'Fire-resistant' },
      { label: 'Insulation', value: 'Premium' },
    ],
    specs: ['Upgraded design', 'Fire-resistant panels', 'Premium insulation', 'Electrical & plumbing', 'Lifetime after-sales support'],
    images: ['aframe-bedroom', 'interior-hall-glass', 'interior-kitchen'],
  },
  {
    id: 'business',
    name: 'Business Units',
    kicker: '20ft · 40ft · Offices · Chef Units',
    price: null,
    summary: 'Your dream business starts here. Shops, offices and mobile restaurant “Chef Units”, delivered and installed.',
    facts: [
      { label: 'Sizes', value: '20ft & 40ft' },
      { label: 'Uses', value: 'Retail, office, food' },
      { label: 'Price', value: 'On request' },
    ],
    specs: ['20ft and 40ft units', 'Offices', 'Mobile restaurant “Chef Units”', 'Barber shops & salons', 'Mini supermarkets & clothing stores'],
    images: ['glass-unit-install', 'blue-unit-lift', 'blue-unit-aerial', 'yard-aerial'],
  },
];

export const businessTypes = [
  { key: 'barber', title: 'Barber shop' },
  { key: 'salon', title: 'Beauty salon' },
  { key: 'mart', title: 'Mini supermarket' },
  { key: 'clothing', title: 'Clothing store' },
  { key: 'office', title: 'Office' },
  { key: 'chef', title: 'Chef Unit restaurant' },
] as const;

export const processSteps = [
  { title: 'Visit', body: 'Walk through finished homes at the Diamond showroom. Touch the panels, open the doors, picture your life in it.' },
  { title: 'Customise', body: 'Pick your model and tailor the floor plan with the team. Bring your ideas, we bring the drawings.' },
  { title: 'Confirm', body: 'Lock in your build and timeline. Ask about the rebate if you qualify.' },
  { title: 'Delivery & install', body: 'Your home is delivered and installed in about 3–4 months for the 3-bed, with lifetime after-sales support.' },
];

export const faqs: { q: string; a: string; tbd?: boolean }[] = [
  {
    q: 'Is land included in the $9.3M?',
    a: 'No. The $9.3M is for the 3-bedroom house package. You provide the land; ChefPro’s own posts ask “Got the land?” for exactly this reason.',
  },
  {
    q: 'What about the foundation?',
    a: 'Foundation and site preparation depend on your lot. Exact requirements and who handles them are still to be confirmed with the team, so ask for this in writing with your quote.',
    tbd: true,
  },
  {
    q: 'So what will I pay in total?',
    a: 'Plan for three parts: the house ($9.3M for the 3-bed), your land, and the foundation and site work for your lot. The last two vary, so ask the team for an itemised quote before you commit.',
  },
  {
    q: 'How long does it take?',
    a: 'Installation for the 3-bedroom house takes about 3–4 months.',
  },
  {
    q: 'What warranty do I get?',
    a: 'Every home includes a warranty, replacement parts and lifetime after-sales support. The exact warranty term is to be confirmed.',
    tbd: true,
  },
  {
    q: 'How does it hold up to storms and flooding?',
    a: 'Walls are insulated and soundproof with fireproof panels, and the 3-bed has a gable roof with guttering. Wind and flood ratings are to be confirmed; ask the team about raising the home for flood-prone lots.',
    tbd: true,
  },
  {
    q: 'Can I change the layout?',
    a: 'Yes. Floor plans are customisable. Start with the configurator below, then finish the details with the team.',
  },
];

export interface SocialItem {
  platform: 'TikTok' | 'Facebook';
  title: string;
  href: string;
  thumb: string; // key in src/assets/social
  views?: string;
}

export const socialItems: SocialItem[] = [
  { platform: 'TikTok', title: 'The clean finish after install', href: 'https://www.tiktok.com/@chefpro.guyana/video/7698775501091147009', thumb: 'tt-7698775501091147009', views: '36.7K' },
  { platform: 'Facebook', title: 'Inside the $9.3M 3-bedroom', href: 'https://www.facebook.com/61578188532137/videos/1816176536235424/', thumb: 'fb-3bed' },
  { platform: 'TikTok', title: 'Our three-bedroom just got better', href: 'https://www.tiktok.com/@chefpro.guyana/video/7701369517439470869', thumb: 'tt-7701369517439470869', views: '16.4K' },
  { platform: 'Facebook', title: 'The full package, walked through', href: 'https://www.facebook.com/61578188532137/posts/122173119254939617/', thumb: 'fb-fullpackage' },
  { platform: 'TikTok', title: 'Two-storey 20×40ft house', href: 'https://www.tiktok.com/@chefpro.guyana/video/7707270849585319186', thumb: 'tt-7707270849585319186', views: '5.6K' },
];
