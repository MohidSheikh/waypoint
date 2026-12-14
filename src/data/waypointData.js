export const DNA_QUESTIONS = [
  {
    id: 'excitement',
    step: 1,
    question: 'What excites you most?',
    subtitle: 'Pick the spark that turns a regular weekend into a story.',
    options: [
      {
        value: 'Thrill & Adventure',
        tag: 'Adrenaline',
        hint: 'Paragliding, alpine ridges, and high-altitude passes',
      },
      {
        value: 'Nature & Outdoors',
        tag: 'Wilderness',
        hint: 'Cedar forests, waterfalls, and mountain trails',
      },
      {
        value: 'Culture & Heritage',
        tag: 'Storyteller',
        hint: 'Ancient temples, local crafts, and living history',
      },
      {
        value: 'Food Exploration',
        tag: 'Culinary',
        hint: 'Street stalls, mountain cafes, and regional kitchens',
      },
      {
        value: 'Relax & Unwind',
        tag: 'Slow Living',
        hint: 'Hot springs, sunlit decks, and unhurried mornings',
      },
    ],
  },
  {
    id: 'pace',
    step: 2,
    question: "What's your travel pace?",
    subtitle: 'How full do you want your days to feel from sunrise to dusk?',
    options: [
      {
        value: 'Slow and Relaxed',
        tag: '1–2 Anchors/Day',
        hint: 'Plenty of breathing room, long coffee breaks, zero rush',
      },
      {
        value: 'Balanced',
        tag: '2–3 Anchors/Day',
        hint: 'Structured highlights paired with unscheduled afternoons',
      },
      {
        value: 'Packed with Experiences',
        tag: '4+ Anchors/Day',
        hint: 'Early starts, scenic loops, and maximizing every hour',
      },
    ],
  },
  {
    id: 'budget',
    step: 3,
    question: "What's your budget?",
    subtitle: 'Helps WAYPOINT calibrate stays, transit, and experiences.',
    options: [
      {
        value: 'Budget Friendly',
        tag: 'Smart Value',
        hint: 'Hostels, shared cabs, local eateries, high ROI stops',
      },
      {
        value: 'Moderate',
        tag: 'Sweet Spot',
        hint: 'Boutique stays, curated thrills, and comfort transit',
      },
      {
        value: 'Premium',
        tag: 'Elevated',
        hint: 'Mountain cabins, private transfers, signature experiences',
      },
    ],
  },
  {
    id: 'companions',
    step: 4,
    question: 'Who are you travelling with?',
    subtitle: 'Group dynamics shape transit tolerance, pacing, and shared picks.',
    options: [
      {
        value: 'Solo',
        tag: 'Independent',
        hint: 'Flexible detours, social cafes, spontaneous shifts',
      },
      {
        value: 'Couple',
        tag: 'Two Travellers',
        hint: 'Scenic overlooks, cozy dinners, balanced adventure',
      },
      {
        value: 'Friends',
        tag: 'Crew Mode',
        hint: 'High energy, shared thrills, group voting',
      },
      {
        value: 'Family',
        tag: 'All Ages',
        hint: 'Comfortable transitions, low-friction rest buffers',
      },
    ],
  },
  {
    id: 'dream',
    step: 5,
    question: "What's your dream experience?",
    subtitle: 'Your north star when choosing between competing itinerary stops.',
    options: [
      {
        value: 'Hidden Gems',
        tag: 'Off-Beat',
        hint: 'Quiet forest trails and lesser-known valley corners',
      },
      {
        value: 'Famous Landmarks',
        tag: 'Iconic',
        hint: 'Must-see passes, historic shrines, signature viewpoints',
      },
      {
        value: 'Local Experiences',
        tag: 'Authentic',
        hint: 'Village walks, artisan workshops, family kitchens',
      },
      {
        value: 'Outdoor Adventures',
        tag: 'Open Sky',
        hint: 'Snow ridges, river crossings, summit vistas',
      },
    ],
  },
];

export function computeAdventureDNA(answers) {
  const safe = {
    excitement: answers?.excitement || 'Thrill & Adventure',
    pace: answers?.pace || 'Balanced',
    budget: answers?.budget || 'Moderate',
    companions: answers?.companions || 'Couple',
    dream: answers?.dream || 'Outdoor Adventures',
  };

  let archetype = 'The Thrill Seeker';
  let summary =
    'You love exploring new places, chasing exciting experiences and making every moment count.';
  let accent = '#F47759';

  if (safe.excitement === 'Thrill & Adventure' || safe.dream === 'Outdoor Adventures') {
    archetype = 'The Thrill Seeker';
    summary =
      'You love exploring new places, chasing exciting experiences and making every moment count.';
    accent = '#F47759';
  } else if (safe.excitement === 'Nature & Outdoors') {
    archetype = 'The Alpine Nomad';
    summary =
      'You come alive on quiet forest ridges, glacier valleys, and trails that reward curiosity with stillness.';
    accent = '#2D6A3E';
  } else if (safe.excitement === 'Culture & Heritage') {
    archetype = 'The Cultural Storyteller';
    summary =
      'You travel to decode local lore, timber temples, and living traditions behind every landmark.';
    accent = '#175A96';
  } else if (safe.excitement === 'Food Exploration') {
    archetype = 'The Culinary Wanderer';
    summary =
      'You map every destination by morning chai stops, tucked-away kitchens, and regional flavors.';
    accent = '#F47759';
  } else if (safe.excitement === 'Relax & Unwind' || safe.pace === 'Slow and Relaxed') {
    archetype = 'The Mindful Explorer';
    summary =
      'You believe great travel breathes—balancing scenic beauty with unhurried mornings and warmth.';
    accent = '#175A96';
  }

  const base = {
    Thrill: 58,
    Nature: 64,
    Culture: 52,
    Culinary: 55,
    Rest: 48,
  };

  if (safe.excitement === 'Thrill & Adventure') {
    base.Thrill += 32;
    base.Nature += 16;
  } else if (safe.excitement === 'Nature & Outdoors') {
    base.Nature += 30;
    base.Rest += 14;
  } else if (safe.excitement === 'Culture & Heritage') {
    base.Culture += 34;
    base.Culinary += 12;
  } else if (safe.excitement === 'Food Exploration') {
    base.Culinary += 35;
    base.Culture += 15;
  } else if (safe.excitement === 'Relax & Unwind') {
    base.Rest += 36;
    base.Nature += 12;
  }

  if (safe.pace === 'Slow and Relaxed') {
    base.Rest += 22;
    base.Thrill -= 10;
  } else if (safe.pace === 'Packed with Experiences') {
    base.Thrill += 12;
    base.Rest -= 14;
  } else {
    base.Rest += 10;
    base.Nature += 8;
  }

  if (safe.dream === 'Hidden Gems') {
    base.Nature += 10;
    base.Culture += 10;
  } else if (safe.dream === 'Famous Landmarks') {
    base.Culture += 12;
    base.Thrill += 6;
  } else if (safe.dream === 'Local Experiences') {
    base.Culinary += 14;
    base.Culture += 12;
  } else if (safe.dream === 'Outdoor Adventures') {
    base.Thrill += 14;
    base.Nature += 12;
  }

  const clamp = (v) => Math.max(25, Math.min(98, v));
  const breakdown = [
    { trait: 'Adventure', score: clamp(base.Thrill) },
    { trait: 'Nature', score: clamp(base.Nature) },
    { trait: 'Culture', score: clamp(base.Culture) },
    { trait: 'Food', score: clamp(base.Culinary) },
    { trait: 'Rest Balance', score: clamp(base.Rest) },
  ];

  const recommendedStyles = [
    {
      title: `${safe.pace} Pacing`,
      detail:
        safe.pace === 'Slow and Relaxed'
          ? 'Keep 90+ min cafe & scenic breaks between stops.'
          : safe.pace === 'Packed with Experiences'
          ? 'Group nearby valley zones together to save transit time.'
          : 'Pair 1 signature morning anchor with 1 flexible afternoon stop.',
    },
    {
      title: `${safe.budget} Comfort Tier`,
      detail:
        safe.budget === 'Budget Friendly'
          ? 'Prioritize trail walks, local dhabas, and shared valley cabs.'
          : safe.budget === 'Premium'
          ? 'Reserve private mountain transfers and guided aerial thrills.'
          : 'Mix flagship paid adventures with free forest & village loops.',
    },
    {
      title: `${safe.companions} Synergy`,
      detail:
        safe.companions === 'Friends'
          ? 'Use Group Decision Arena to lock consensus before booking.'
          : safe.companions === 'Family'
          ? 'Keep travel gaps realistic and protect midday rest blocks.'
          : 'Leave room for spontaneous golden-hour photo detours.',
    },
  ];

  return {
    archetype,
    summary,
    accent,
    answers: safe,
    traits: [safe.excitement, safe.pace, safe.dream],
    breakdown,
    recommendedStyles,
  };
}

export const INITIAL_MANALI_TRIP = {
  id: 'manali-adventure',
  title: 'Manali Adventure',
  destination: 'Manali, Himachal Pradesh',
  dates: '10–14 March 2027',
  travellersLabel: '2 Adults',
  travellersCount: 2,
  days: 5,
  budgetLimit: 30000,
  baseStayCost: 11200,
  baseTransportCost: 4800,
  heroImage: '/images/manali-hero.jpg',
  activePlanBId: null,
  activities: [
    {
      id: 'act-1',
      day: 1,
      title: 'Old Manali Heritage Walk',
      zone: 'Old Manali',
      startTime: '09:30',
      durationMins: 120,
      transitFromPrevMins: 15,
      cost: 600,
      category: 'Culture',
      energy: 'Low',
      indoor: false,
      image: '/images/old-manali.jpg',
      notes: 'Timber bridges, Manu Temple lane, and riverside bakeries.',
    },
    {
      id: 'act-2',
      day: 1,
      title: 'Hidimba Devi Cedar Temple',
      zone: 'Dhungri Forest',
      startTime: '14:00',
      durationMins: 120,
      transitFromPrevMins: 30,
      cost: 400,
      category: 'Culture',
      energy: 'Low',
      indoor: false,
      image: '/images/hidimba-temple.jpg',
      notes: '16th-century pagoda shrine surrounded by towering deodars.',
    },
    {
      id: 'act-3',
      day: 2,
      title: 'Solang Valley Paragliding & Snow',
      zone: 'Solang Valley',
      startTime: '09:00',
      durationMins: 180,
      transitFromPrevMins: 40,
      cost: 3800,
      category: 'Thrill',
      energy: 'High',
      indoor: false,
      image: '/images/solang-valley.jpg',
      notes: 'Tandem ridge flight plus snow slopes (illustrative estimate).',
    },
    {
      id: 'act-4',
      day: 2,
      title: 'Riverside Trout & Chai Trail',
      zone: 'Old Manali',
      startTime: '15:30',
      durationMins: 120,
      transitFromPrevMins: 40,
      cost: 1200,
      category: 'Food',
      energy: 'Low',
      indoor: true,
      image: '/images/old-manali.jpg',
      notes: 'Warm Himachali trout lunch and cardamom chai by the Beas.',
    },
    {
      id: 'act-5',
      day: 3,
      title: 'Atal Tunnel North Portal Drive',
      zone: 'Atal Tunnel',
      startTime: '07:30',
      durationMins: 120,
      transitFromPrevMins: 45,
      cost: 1800,
      category: 'Nature',
      energy: 'Medium',
      indoor: false,
      image: '/images/manali-hero.jpg',
      notes: 'Early departure to beat valley traffic through Pir Panjal.',
    },
    {
      id: 'act-6',
      day: 3,
      title: 'Sissu Waterfall & Suspension Bridge',
      zone: 'Lahaul Valley',
      startTime: '10:05',
      durationMins: 90,
      transitFromPrevMins: 30,
      cost: 700,
      category: 'Nature',
      energy: 'Medium',
      indoor: false,
      image: '/images/manali-hero.jpg',
      notes: 'Crisp Lahaul valley panorama and lakeside walk.',
    },
    {
      id: 'act-7',
      day: 3,
      title: 'Solang Ridge Ropeway Ascent',
      zone: 'Solang Valley',
      startTime: '12:10',
      durationMins: 80,
      transitFromPrevMins: 35,
      cost: 1400,
      category: 'Thrill',
      energy: 'Medium',
      indoor: false,
      image: '/images/solang-valley.jpg',
      notes: 'Gondola climb to Mount Phatru summit viewpoint.',
    },
    {
      id: 'act-8',
      day: 3,
      title: 'Mountain Photography Ridge Stop',
      zone: 'Gulaba Ridge',
      startTime: '14:05',
      durationMins: 75,
      transitFromPrevMins: 30,
      cost: 500,
      category: 'Nature',
      energy: 'Low',
      indoor: false,
      image: '/images/manali-hero.jpg',
      notes: 'Wide-angle Himalayan ridges and pine mist framing.',
    },
    {
      id: 'act-9',
      day: 3,
      title: 'Local Food Exploration at Mall Road',
      zone: 'Mall Road',
      startTime: '15:50',
      durationMins: 90,
      transitFromPrevMins: 30,
      cost: 1100,
      category: 'Food',
      energy: 'Low',
      indoor: true,
      image: '/images/old-manali.jpg',
      notes: 'Siddu, momos, and apple-cinnamon pastries.',
    },
    {
      id: 'act-10',
      day: 4,
      title: 'Jogini Waterfall Forest Trek',
      zone: 'Vashisht',
      startTime: '10:30',
      durationMins: 150,
      transitFromPrevMins: 25,
      cost: 400,
      category: 'Nature',
      energy: 'Medium',
      indoor: false,
      image: '/images/hidimba-temple.jpg',
      notes: 'Scenic 3 km pine trail overlooking the valley floor.',
    },
    {
      id: 'act-11',
      day: 5,
      title: 'Vashisht Hot Springs & Village',
      zone: 'Vashisht',
      startTime: '09:30',
      durationMins: 90,
      transitFromPrevMins: 20,
      cost: 300,
      category: 'Relax',
      energy: 'Low',
      indoor: false,
      image: '/images/hidimba-temple.jpg',
      notes: 'Natural sulfur springs and stone courtyard temple.',
    },
    {
      id: 'act-12',
      day: 5,
      title: 'Himachali Craft & Cafe Farewell',
      zone: 'Old Manali',
      startTime: '12:30',
      durationMins: 90,
      transitFromPrevMins: 25,
      cost: 300,
      category: 'Food',
      energy: 'Low',
      indoor: true,
      image: '/images/old-manali.jpg',
      notes: 'Handwoven Kullu shawls, postcards, and final espresso.',
    },
  ],
  checklist: [
    { id: 'chk-1', text: 'Pack thermal base layers & windproof shell', done: true },
    { id: 'chk-2', text: 'Confirm Solang paragliding morning slot', done: true },
    { id: 'chk-3', text: 'Download offline Himachal valley maps', done: false },
    { id: 'chk-4', text: 'Carry sunglasses & SPF 50 for snow glare', done: false },
    { id: 'chk-5', text: 'Keep Rs. 3,500 cash for local stalls & cabs', done: true },
    { id: 'chk-6', text: 'Charge camera batteries before Atal Tunnel drive', done: false },
  ],
};

export const RECOMMENDED_POOL = [
  {
    id: 'rec-1',
    title: 'Naggar Castle & Roerich Gallery',
    zone: 'Naggar',
    durationMins: 150,
    cost: 900,
    category: 'Culture',
    energy: 'Low',
    indoor: true,
    image: '/images/hidimba-temple.jpg',
    notes: '15th-century stone & timber castle overlooking Kullu valley.',
  },
  {
    id: 'rec-2',
    title: 'Beas River Rafting Stretch',
    zone: 'Babeli',
    durationMins: 120,
    cost: 1600,
    category: 'Thrill',
    energy: 'High',
    indoor: false,
    image: '/images/solang-valley.jpg',
    notes: 'Grade II–III rapids on crystal snowmelt waters.',
  },
  {
    id: 'rec-3',
    title: 'Apple Orchard Sunset Walk',
    zone: 'Sethans Trail',
    durationMins: 90,
    cost: 350,
    category: 'Relax',
    energy: 'Low',
    indoor: false,
    image: '/images/manali-hero.jpg',
    notes: 'Quiet terrace paths lined with blossoms and stone walls.',
  },
  {
    id: 'rec-4',
    title: 'Himalayan Pottery & Bakery Studio',
    zone: 'Old Manali',
    durationMins: 110,
    cost: 750,
    category: 'Food',
    energy: 'Low',
    indoor: true,
    image: '/images/old-manali.jpg',
    notes: 'Cozy indoor creative session with sourdough & herbal tea.',
  },
];

export const EXPLORE_STARTER_TRIPS = [
  {
    id: 'starter-kyoto',
    title: 'Kyoto Lantern & Bamboo Trail',
    destination: 'Kyoto, Japan',
    dates: '14–18 April 2027',
    travellersLabel: '2 Adults',
    travellersCount: 2,
    days: 5,
    budgetLimit: 72000,
    baseStayCost: 34000,
    baseTransportCost: 11000,
    heroImage: '/images/hidimba-temple.jpg',
    tagline: 'Cedar shrines, matcha tea houses, and misty dawn pathways.',
    activities: [
      {
        id: 'ky-1',
        day: 1,
        title: 'Fushimi Inari Dawn Torii Walk',
        zone: 'Southern Kyoto',
        startTime: '07:00',
        durationMins: 120,
        transitFromPrevMins: 25,
        cost: 500,
        category: 'Culture',
        energy: 'Medium',
        indoor: false,
        image: '/images/hidimba-temple.jpg',
        notes: 'Early morning ascent before crowds arrive.',
      },
      {
        id: 'ky-2',
        day: 1,
        title: 'Nishiki Market Tasting Crawl',
        zone: 'Central Kyoto',
        startTime: '11:30',
        durationMins: 110,
        transitFromPrevMins: 30,
        cost: 2800,
        category: 'Food',
        energy: 'Low',
        indoor: true,
        image: '/images/old-manali.jpg',
        notes: 'Matcha sweets, yuba skewers, and roasted green tea.',
      },
      {
        id: 'ky-3',
        day: 2,
        title: 'Arashiyama Bamboo & River Boat',
        zone: 'West Kyoto',
        startTime: '08:30',
        durationMins: 150,
        transitFromPrevMins: 35,
        cost: 3200,
        category: 'Nature',
        energy: 'Medium',
        indoor: false,
        image: '/images/manali-hero.jpg',
        notes: 'Quiet grove walk followed by Hozu river overlook.',
      },
      {
        id: 'ky-4',
        day: 3,
        title: 'Gion Wooden Alleyways & Tea Ceremony',
        zone: 'Higashiyama',
        startTime: '15:00',
        durationMins: 120,
        transitFromPrevMins: 25,
        cost: 3600,
        category: 'Culture',
        energy: 'Low',
        indoor: true,
        image: '/images/old-manali.jpg',
        notes: 'Traditional machiya teahouse experience.',
      },
    ],
    checklist: [
      { id: 'kchk-1', text: 'Load ICOCA transit card', done: true },
      { id: 'kchk-2', text: 'Reserve tea ceremony slot', done: false },
    ],
  },
  {
    id: 'starter-ladakh',
    title: 'Leh & Nubra Starlight Pass',
    destination: 'Ladakh, India',
    dates: '04–08 June 2027',
    travellersLabel: '4 Friends',
    travellersCount: 4,
    days: 5,
    budgetLimit: 45000,
    baseStayCost: 16000,
    baseTransportCost: 12500,
    heroImage: '/images/manali-hero.jpg',
    tagline: 'High-altitude monasteries, sand dunes, and turquoise lakes.',
    activities: [
      {
        id: 'ld-1',
        day: 1,
        title: 'Leh Market Acclimatization & Cafe',
        zone: 'Leh Town',
        startTime: '14:00',
        durationMins: 120,
        transitFromPrevMins: 15,
        cost: 900,
        category: 'Relax',
        energy: 'Low',
        indoor: true,
        image: '/images/old-manali.jpg',
        notes: 'Hydrate slowly and enjoy apricot ginger tea.',
      },
      {
        id: 'ld-2',
        day: 2,
        title: 'Thiksey Monastery Morning Chants',
        zone: 'Indus Valley',
        startTime: '08:00',
        durationMins: 120,
        transitFromPrevMins: 35,
        cost: 600,
        category: 'Culture',
        energy: 'Low',
        indoor: false,
        image: '/images/hidimba-temple.jpg',
        notes: 'Whitewashed hilltop gompa bathed in morning light.',
      },
      {
        id: 'ld-3',
        day: 3,
        title: 'Khardung La & Hunder Dunes',
        zone: 'Nubra Valley',
        startTime: '08:00',
        durationMins: 240,
        transitFromPrevMins: 45,
        cost: 4200,
        category: 'Thrill',
        energy: 'High',
        indoor: false,
        image: '/images/solang-valley.jpg',
        notes: 'Iconic mountain pass crossing into cold desert valley.',
      },
    ],
    checklist: [
      { id: 'lchk-1', text: 'Schedule Day 1 altitude rest buffer', done: true },
      { id: 'lchk-2', text: 'Download Inner Line Permit copy', done: false },
    ],
  },
];

export const PLAN_B_SCENARIOS = [
  {
    id: 'rainy-day',
    name: 'Sudden Mountain Rain',
    badge: 'Weather Shift',
    triggerLabel: 'Scenario: Persistent Valley Rain on Day 2 & Day 3',
    summary:
      'Replaces exposed ridge paragliding and open ropeway stops with cozy heritage cafes, indoor artisan workshops, and covered cultural landmarks.',
    originalHighlight: 'Sunny Day: Solang Paragliding, Ropeway & Mountain Hiking',
    alternativeHighlight: 'Rainy Day: Local Cafe, Indoor Craft Studio & Cultural Exploration',
    swaps: [
      {
        targetDay: 2,
        replacesTitle: 'Solang Valley Paragliding & Snow',
        replacement: {
          title: 'Old Manali Artisan Cafe & Woodcraft Workshop',
          zone: 'Old Manali',
          startTime: '10:00',
          durationMins: 150,
          transitFromPrevMins: 20,
          cost: 1650,
          category: 'Culture',
          energy: 'Low',
          indoor: true,
          image: '/images/old-manali.jpg',
          notes: 'Covered cedar terrace with spiced kahwa, local weaving demo, and board games.',
        },
      },
      {
        targetDay: 3,
        replacesTitle: 'Solang Ridge Ropeway Ascent',
        replacement: {
          title: 'Museum of Himachal Culture & Folk Art',
          zone: 'Dhungri Forest',
          startTime: '12:00',
          durationMins: 100,
          transitFromPrevMins: 25,
          cost: 450,
          category: 'Culture',
          energy: 'Low',
          indoor: true,
          image: '/images/hidimba-temple.jpg',
          notes: 'Indoor timber galleries of Himalayan masks, costumes, and architecture.',
        },
      },
      {
        targetDay: 3,
        replacesTitle: 'Mountain Photography Ridge Stop',
        replacement: {
          title: 'Himalayan Pottery & Sourdough Tasting',
          zone: 'Old Manali',
          startTime: '14:20',
          durationMins: 90,
          transitFromPrevMins: 25,
          cost: 850,
          category: 'Food',
          energy: 'Low',
          indoor: true,
          image: '/images/old-manali.jpg',
          notes: 'Warm studio session overlooking misty pines.',
        },
      },
    ],
  },
  {
    id: 'road-closure',
    name: 'Atal Tunnel / Pass Closure',
    badge: 'Access Shift',
    triggerLabel: 'Scenario: High-Pass Traffic or Snow Clearance Hold',
    summary:
      'Pivots Day 3 north-portal excursions to scenic lower-altitude valley treasures along the Kullu–Naggar heritage corridor.',
    originalHighlight: 'High Pass: Atal Tunnel & Sissu Waterfall Excursion',
    alternativeHighlight: 'Lower Valley: Naggar Castle Heritage & Beas Orchard Loop',
    swaps: [
      {
        targetDay: 3,
        replacesTitle: 'Atal Tunnel North Portal Drive',
        replacement: {
          title: 'Naggar Castle & Nicholas Roerich Gallery',
          zone: 'Naggar',
          startTime: '09:30',
          durationMins: 140,
          transitFromPrevMins: 35,
          cost: 900,
          category: 'Culture',
          energy: 'Low',
          indoor: true,
          image: '/images/hidimba-temple.jpg',
          notes: 'Historic stone-timber fortress with panoramic valley terrace.',
        },
      },
      {
        targetDay: 3,
        replacesTitle: 'Sissu Waterfall & Suspension Bridge',
        replacement: {
          title: 'Jana Waterfall & Village Kitchen Lunch',
          zone: 'Naggar',
          startTime: '12:30',
          durationMins: 110,
          transitFromPrevMins: 30,
          cost: 750,
          category: 'Food',
          energy: 'Medium',
          indoor: false,
          image: '/images/manali-hero.jpg',
          notes: 'Red rice, rajma, and riverside pine glade below snowline.',
        },
      },
    ],
  },
  {
    id: 'low-energy',
    name: 'Slow Recovery Pace',
    badge: 'Wellness Shift',
    triggerLabel: 'Scenario: Mid-Trip Fatigue or Altitude Rest Needed',
    summary:
      'Trims steep climbs and high-adrenaline blocks into gentle orchard strolls, thermal springs, and restorative mountain views.',
    originalHighlight: 'Active Trek: Jogini Waterfall Steep Trail & High Ropeway',
    alternativeHighlight: 'Restorative: Apple Orchard Walk & Warm Thermal Soak',
    swaps: [
      {
        targetDay: 4,
        replacesTitle: 'Jogini Waterfall Forest Trek',
        replacement: {
          title: 'Van Vihar Cedar Walk & Orchard Tea',
          zone: 'Mall Road',
          startTime: '11:00',
          durationMins: 110,
          transitFromPrevMins: 20,
          cost: 350,
          category: 'Relax',
          energy: 'Low',
          indoor: false,
          image: '/images/hidimba-temple.jpg',
          notes: 'Flat shaded cedar path with zero steep elevation gain.',
        },
      },
      {
        targetDay: 2,
        replacesTitle: 'Solang Valley Paragliding & Snow',
        replacement: {
          title: 'Riverside Hammock Lounge & Thermal Spa',
          zone: 'Vashisht',
          startTime: '10:30',
          durationMins: 140,
          transitFromPrevMins: 25,
          cost: 1900,
          category: 'Relax',
          energy: 'Low',
          indoor: true,
          image: '/images/old-manali.jpg',
          notes: 'Deep restorative morning with valley views.',
        },
      },
    ],
  },
];

export const INITIAL_GROUP_STATE = {
  travellers: [
    { id: 't1', name: 'Aarav', role: 'Thrill Seeker', color: '#175A96' },
    { id: 't2', name: 'Meera', role: 'Food Explorer', color: '#F47759' },
    { id: 't3', name: 'Kabir', role: 'Photographer', color: '#2D6A3E' },
    { id: 't4', name: 'Rhea', role: 'Slow Traveller', color: '#D99B26' },
  ],
  activeVoterId: 't1',
  suggestions: [
    {
      id: 'gs-1',
      title: 'Solang Valley Paragliding',
      zone: 'Solang Valley',
      cost: 3800,
      durationMins: 180,
      category: 'Thrill',
      proposedBy: 'Aarav',
      votes: { t1: 'love', t2: 'maybe', t3: 'love', t4: 'skip' },
    },
    {
      id: 'gs-2',
      title: 'Old Manali Cafe & Baking Crawl',
      zone: 'Old Manali',
      cost: 1200,
      durationMins: 120,
      category: 'Food',
      proposedBy: 'Meera',
      votes: { t1: 'love', t2: 'love', t3: 'love', t4: 'love' },
    },
    {
      id: 'gs-3',
      title: 'Atal Tunnel & Sissu Sunrise',
      zone: 'Lahaul Valley',
      cost: 1800,
      durationMins: 150,
      category: 'Nature',
      proposedBy: 'Kabir',
      votes: { t1: 'love', t2: 'maybe', t3: 'love', t4: 'maybe' },
    },
    {
      id: 'gs-4',
      title: 'Hidimba Cedar Forest Walk',
      zone: 'Dhungri Forest',
      cost: 400,
      durationMins: 120,
      category: 'Culture',
      proposedBy: 'Rhea',
      votes: { t1: 'maybe', t2: 'love', t3: 'love', t4: 'love' },
    },
    {
      id: 'gs-5',
      title: 'Vashisht Thermal Springs & Sunset',
      zone: 'Vashisht',
      cost: 300,
      durationMins: 90,
      category: 'Relax',
      proposedBy: 'Rhea',
      votes: { t1: 'maybe', t2: 'love', t3: 'maybe', t4: 'love' },
    },
    {
      id: 'gs-6',
      title: 'Extreme 14 km Hampta Ridge Climb',
      zone: 'Hampta Pass',
      cost: 4500,
      durationMins: 360,
      category: 'Thrill',
      proposedBy: 'Aarav',
      votes: { t1: 'love', t2: 'skip', t3: 'maybe', t4: 'skip' },
    },
  ],
};

export const INITIAL_MEMORIES = {
  coverNote:
    'Five crisp Himalayan days — pine smoke in Old Manali, snow glare over Solang, and learning when to leave an afternoon unscheduled.',
  highlights: [
    'Morning spiced chai on a sunlit timber deck in Old Manali',
    'Seeing the Pir Panjal peaks open up after exiting Atal Tunnel',
    'Slowing down at Hidimba cedar grove instead of rushing five stops',
  ],
  stamps: [
    { id: 'st-1', label: 'MANALI • 2,050M', sub: '10 MAR 2027', color: '#175A96', unlocked: true },
    { id: 'st-2', label: 'SOLANG RIDGE', sub: 'SNOW & SKY', color: '#F47759', unlocked: true },
    { id: 'st-3', label: 'ATAL TUNNEL', sub: 'NORTH PORTAL', color: '#2D6A3E', unlocked: true },
    { id: 'st-4', label: 'OLD MANALI', sub: 'CAFE ARCHIVE', color: '#29334D', unlocked: true },
  ],
  journalEntries: [
    {
      id: 'je-1',
      day: 'Day 1',
      title: 'First Breath of Cedar Air',
      text: 'Dropped our packs in Old Manali and wandered across the Manalsu bridge. The pace immediately slowed down under the deodars.',
    },
    {
      id: 'je-2',
      day: 'Day 2',
      title: 'Above the Valley Floor',
      text: 'Clear blue sky at Solang! Balancing the high-adrenaline morning with warm Himachali trout by the river felt effortless.',
    },
  ],
  photos: [
    {
      id: 'ph-1',
      url: '/images/manali-hero.jpg',
      caption: 'Golden hour over the Beas river bend & Pir Panjal peaks',
      date: '10 March 2027',
    },
    {
      id: 'ph-2',
      url: '/images/solang-valley.jpg',
      caption: 'Paragliders catching morning thermals above Solang',
      date: '11 March 2027',
    },
    {
      id: 'ph-3',
      url: '/images/old-manali.jpg',
      caption: 'Morning masala chai & route notes on the wooden terrace',
      date: '12 March 2027',
    },
    {
      id: 'ph-4',
      url: '/images/hidimba-temple.jpg',
      caption: 'Quiet sunlight filtering through Dhungri cedar forest',
      date: '13 March 2027',
    },
  ],
};
