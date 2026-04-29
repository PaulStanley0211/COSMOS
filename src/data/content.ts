export const navLinks = [
  { label: 'MISSION', href: '#mission' },
  { label: 'FLEET', href: '#fleet' },
  { label: 'DESTINATIONS', href: '#destinations' },
  { label: 'EXPERIENCE', href: '#experience' },
] as const;

export const footerLinks = ['MISSION', 'FLEET', 'DESTINATIONS', 'SAFETY', 'PRIVACY'] as const;

export const heroImage =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCgsNOfKqeuT9a2fj8Ys6wP5xTO9gr1R6r6lZgM66MWQrbbWzTKuYEooD9TonBahq3eFcmK2VcZMqd2ZE6JAX7-LwZiplVV1op1oZ4kYZW74EoWdB6tpoI3K__R7FsgGXnj8zN1z3f4hk1DWRiYEg1phKofrouFFkH47kXsfY2_RQG1iibnHRJrpOSCIj5BqUfR_b4X5h91u0oA0KgkyyZeKmv00glCXvTYaFdQyH7_IEn1ZoMPPB8HScT1GxZKrbSMaoJxkOpw7otU';

export const missionImage =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDgKm6-qCSd0TB2Mt5ipSL8HCEu9BkcqPZMIv3t8WW7wpXlt_b25wAMWywZo9KJh0ijHfmlHKsqva11IJjIlNA7SL_bsQs2mnpyrSyO8PgVGmH8aNBtmMApm45nmPVmFka3aApkKZ95W2xsICoeIq6roZEvrpUcrEqxYn3m0zP6h3OvtBrFdjswUgTlnBYCCh20YfiWUuIPNQx7F7aw9Hy3yY2Vl13r6UtDhan4ZFHRr9PRh6-pDsIBONhS2l671WQtYWTRnZLObE9U';

export const missionStats = [
  { value: 1240, suffix: '+', label: 'Successful Orbits' },
  { value: 0, suffix: '%', label: 'Incident Rate', decimals: 1 },
] as const;

export type FleetShip = {
  id: string;
  icon: string;
  name: string;
  description: string;
  specs: string[];
  highlight?: boolean;
};

export const fleetShips: FleetShip[] = [
  {
    id: 'odyssey',
    icon: 'auto_awesome',
    name: 'ODYSSEY',
    description:
      'The pioneer of orbital tourism. Compact, agile, and offering 360-degree panoramic views of Earth.',
    specs: ['6 PASSENGERS', 'LEO DURATION: 4 DAYS'],
  },
  {
    id: 'aurora',
    icon: 'brightness_high',
    name: 'AURORA',
    description:
      'Our luxury liner designed for lunar expeditions. Features gravity-simulated suites and fine dining.',
    specs: ['12 PASSENGERS', 'LUNAR DURATION: 14 DAYS'],
    highlight: true,
  },
  {
    id: 'zenith',
    icon: 'rocket',
    name: 'ZENITH',
    description:
      'The heavy-lift explorer for deep space reaching Kepler and beyond. Cryo-pod equipped.',
    specs: ['24 PASSENGERS', 'INTERSTELLAR CAPABLE'],
  },
];

export type Destination = {
  id: string;
  name: string;
  tagline: string;
  image: string;
  alt: string;
  span?: 'wide' | 'normal';
};

export const destinations: Destination[] = [
  {
    id: 'mars',
    name: 'MARS',
    tagline: 'NEAREST NEIGHBOR',
    span: 'wide',
    alt: 'Close-up of the rusted red canyons and dusty plains of Mars under a pale pink sky',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDRBT5UI1g_ATfkRbhuhAt6IpShbz_iU6J_Ix9wkPm-3DYI6w27fOOE8t0tJigGRZ0HJsqCLIkSCIRFjE5BA4ownQRcmJ9xqYAVjxmOrIHvoF89w8MLts53whGtXBE4GF-2Mu7IjIbyMinDHGd9WtLdcf0xMqa51JzRibGbQb4IwtpNWWZEgTHVpDQki9dxeeczdTpF_ixckbyb7Ku0lXT8basvmwwKWN02J2sHX3VzRkO57D4ypEkt3_3U4kxwE7dhRlJ1PbIFolza',
  },
  {
    id: 'europa',
    name: 'EUROPA',
    tagline: 'ICEY SANCTUARY',
    alt: "The icy surface of Jupiter's moon Europa with deep blue cracks and Jupiter looming behind",
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC9Of0aWjiEi1w0MmvYFTVcyR9FfhJytz_9_otIfMjR7bvN8xPPk_JdrlFtGjWCbW0edrucschsS1-odGdsWvXdQnBylEA20BM0EQ9pguaWLL8QwahJoa-GMoaJtgnkcW09E7Tnjky4KVDFEYEAwOnzcyX8fVHXXEeD0kBXZ-LqhXbygK3bp8XJsyxksPu8-85pq5RKBpJe0CZMDy7X4VDyevgrLqKptqs-nWkUbpEeYf1n5XEPx7_DQsMttPy4aW4hf8LfVnUHNdcc',
  },
  {
    id: 'kepler',
    name: 'KEPLER-186F',
    tagline: 'THE NEW HOME',
    alt: 'Exoplanet with bioluminescent forests and multiple moons in violet and magenta tones',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCTxz_v1VN8-b9UleYu6M3zHOs8fwuRpsoNOGfpRFoQqcfclzThjC74x3J5qoJsym7X8M6j-jfgHzntu6z5SnDo-DFSaqg6Xdu7LRdSOHh8x-z8WA5mO8M9QmDfgmNmG1AvyKjmoGrpi8jZVKqEOSBxsXTWv1aaEdaotfjO9zHMgsCAR2nIkHwwTFOsISDwYfhvdQR4BvCH20fWM6bNhYASWNtjP1BaNkcWBeGBMWwkOFg-B5LSY2Dg8B022vflcqWzVGkk9VfvK9aN',
  },
];

export type ExperienceRow = {
  index: string;
  category: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  reverse?: boolean;
};

export const experiences: ExperienceRow[] = [
  {
    index: '01',
    category: 'Lifestyle',
    title: 'ZERO-G LUXURY',
    body: 'Experience weightlessness without compromising comfort. Our signature suites use localized magnetic flooring and silk-webbing sleep pods to ensure the most restful sleep in the galaxy.',
    alt: 'Interior of a futuristic luxury space cabin with white minimalist furniture and floating water droplets',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDjvtnd2sLCMp_aZBPuNnMuAZCj2Nrvx0hVdVhTtncbQc9moP5dsEA9Ihl8mNtqs7vvRpw2l_JOBq1VydSA8bXnma6lmVag74dNAmeWltGwUg4XvP8jlsbSTYLCHN7c_wQxkQ66XJyIWAzxKuaaSDJC-fbFRkD92ninuId2CKBeQxaweQZ_oM8MpiFY2kZZ1QzP3deFt-6YtXqjUm26Ebp2KvGNeaDt4lrK9VKVAxer9ci43Nq4LZ40oHgHkCPCpeGwducrI-iOOeeY',
  },
  {
    index: '02',
    category: 'Gastronomy',
    title: 'INTERSTELLAR CUISINE',
    body: 'Molecular gastronomy redefined for orbit. Enjoy five-course meals prepared by Michelin-star chefs, specifically formulated to maintain flavor profiles in pressurized environments.',
    alt: 'Exquisite molecular dish served in a crystal sphere on a sleek dark metallic table',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBdnXhgJmiUckZxLoSO8VzI3yaCENsvGAU1XP74p20SvCNVUX8x4gKuWdAffgdkFJ7zMXPYhZXK9GtlPjZ19MFn0oAbYwyLhIv1XMUII6arz-oBTfyZMODuF4WAKVno__mZITka4U_t9SbycGrArTeiuNT-DJ15UkW6db5Qpe1rqhLDAq-5oPyZIXzVJpEDlf5eUSbJZ05mRV7BqTpTYUIYEBuRn7rKJ5RYIitjC3WZQflnQn7UbQEJmS8qrtmrvrujS16ZjG14MXNp',
    reverse: true,
  },
];

export const safetyMetrics = [
  { label: 'HULL INTEGRITY', display: '99.9%', value: 99.9 },
  { label: 'PROPULSION: ION DRIVE', display: 'STABLE', value: 100 },
  { label: 'OXYGEN RESERVES', display: '100%', value: 100 },
] as const;

export const safetyChips = [
  { value: 'X-100', label: 'ENGINE MODEL' },
  { value: '32k', label: 'NEWTONS THRUST' },
  { value: 'SHIELD', label: 'ALPHA STATUS' },
  { value: 'AI-NAV', label: 'AUTONOMOUS' },
] as const;

export const safetyQuote =
  '"Our triple-layered carbon-nanotube hull is designed to withstand micro-meteoroid impacts up to 30,000 km/h, ensuring your absolute safety during the journey."';

export type PricingTier = {
  id: string;
  name: string;
  price: string;
  unit: string;
  features: string[];
  cta: string;
  popular?: boolean;
};

export const tierOptions = [
  { id: 'orbital', name: 'ORBITAL FLIGHT' },
  { id: 'lunar', name: 'LUNAR EXPEDITION' },
  { id: 'deep', name: 'DEEP SPACE' },
] as const;

export type TierId = (typeof tierOptions)[number]['id'];

export const pricingTiers: PricingTier[] = [
  {
    id: 'orbital',
    name: 'ORBITAL FLIGHT',
    price: '$250k',
    unit: '/ Seat',
    features: ['48-Hour Earth Orbit', '12 Gravity Sessions', 'Standard Cabin'],
    cta: 'SELECT',
  },
  {
    id: 'lunar',
    name: 'LUNAR EXPEDITION',
    price: '$1.5M',
    unit: '/ Seat',
    features: ['Lunar Orbit & Landing', '7 Days at Base Alpha', 'Luxury Suite'],
    cta: 'SELECT',
    popular: true,
  },
  {
    id: 'deep',
    name: 'DEEP SPACE',
    price: '$25M+',
    unit: '/ Package',
    features: ['Custom Mars Itinerary', 'Full Fleet Access', 'Permanent Residence Option'],
    cta: 'ENQUIRE',
  },
];

export const testimonial = {
  quote:
    '"The moment the thrusters went silent and I saw the thin blue line of our atmosphere... I understood what it meant to be home. Cosmos made that moment perfect."',
  name: 'CMDR. MARCUS THORNE',
  title: 'RET. ASTRONAUT, MISSION 042',
  alt: 'Portrait of a middle-aged man with silver hair wearing a sleek gray space-travel uniform',
  image:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDqH2W_8crBHPrfeKlXK0bllAnCcp0WLJ8u2D21-OTnrGAqUh9mnupKMcgmtyRu4stsySnXO8aoXyfdjmvKeJB-ZFcSYd9MG95U1OdW33z8Hmd4Eb1v3JvZh7Am_okTlwG8aOuMm18SW6kuyBMx1iYoDT6U3ugSdmTKIpA8a_VEpz-R4_16h2A94lKxSSWMuk1hYleXI8X6m4OlA6mV4VYLnEJkdQ2mBKxga-dA31GfX79-gNpPSb2Q76-d05XmGPq99xCEjRN4ZtCa',
};

export const heroCopy = {
  eyebrow: 'Departure Imminent',
  line1: 'BEYOND THE',
  line2: 'HORIZON',
  primaryCta: 'Book Now',
  secondaryCta: 'EXPLORE MISSIONS',
};

export const missionCopy = {
  heading: 'THE MISSION',
  body: 'Cosmos was founded on a singular vision: the democratization of the stars. We believe that the awe of seeing Earth from above is a human right, not a privilege. Our mission bridges the gap between scientific exploration and luxury travel, providing safe, regular, and transformative journeys to the final frontier.',
  imageAlt: 'View of curved Earth horizon from a high-tech space station window',
};

export const ctaCopy = {
  heading: 'YOUR JOURNEY',
  heading2: 'BEGINS HERE',
  button: 'INITIATE BOARDING',
};

export const copyright = '© 2024 COSMOS INTERSTELLAR. BEYOND THE HORIZON.';
