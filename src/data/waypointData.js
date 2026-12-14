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
        hint: 'Ancient forts, local crafts, and living history',
      },
      {
        value: 'Food Exploration',
        tag: 'Culinary',
        hint: 'Street stalls, mountain cafes, and regional kitchens',
      },
      {
        value: 'Relax & Unwind',
        tag: 'Slow Living',
        hint: 'Riverside lawns, sunlit decks, and unhurried mornings',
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
        hint: 'Must-see passes, historic forts, signature viewpoints',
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
      'You travel to decode local lore, carved wooden mosques, and living traditions behind every landmark.';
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

export const INITIAL_DEMO_TRIP = {
  id: 'swat-adventure',
  title: 'Swat Valley Adventure',
  destination: 'Swat Valley, Khyber Pakhtunkhwa',
  dates: '10–14 March 2027',
  travellersLabel: '2 Adults',
  travellersCount: 2,
  days: 5,
  budgetLimit: 30000,
  baseStayCost: 11200,
  baseTransportCost: 4800,
  heroImage: '/images/swat-valley.jpg',
  activePlanBId: null,
  activities: [
    {
      id: 'act-1',
      day: 1,
      title: 'Mingora Old Bazaar Heritage Walk',
      zone: 'Mingora',
      startTime: '09:30',
      durationMins: 120,
      transitFromPrevMins: 15,
      cost: 600,
      category: 'Culture',
      energy: 'Low',
      indoor: false,
      image: '/images/mountain-cafe.jpg',
      notes: 'Carved timber balconies, gemstone stalls, and fresh naan from tandoor bakeries.',
    },
    {
      id: 'act-2',
      day: 1,
      title: 'Swat Museum & Butkara Stupa',
      zone: 'Saidu Sharif',
      startTime: '14:00',
      durationMins: 120,
      transitFromPrevMins: 30,
      cost: 400,
      category: 'Culture',
      energy: 'Low',
      indoor: false,
      image: '/images/hunza.jpg',
      notes: 'Gandhara-era sculpture galleries and ancient Buddhist stupa ruins.',
    },
    {
      id: 'act-3',
      day: 2,
      title: 'Malam Jabba Chairlift, Zipline & Snow',
      zone: 'Malam Jabba',
      startTime: '09:00',
      durationMins: 180,
      transitFromPrevMins: 40,
      cost: 3800,
      category: 'Thrill',
      energy: 'High',
      indoor: false,
      image: '/images/malam-jabba.jpg',
      notes: 'Chairlift ridge ride, zipline and snow slopes (illustrative estimate).',
    },
    {
      id: 'act-4',
      day: 2,
      title: 'Riverside Trout & Chai Trail',
      zone: 'Fizagat',
      startTime: '15:30',
      durationMins: 120,
      transitFromPrevMins: 40,
      cost: 1200,
      category: 'Food',
      energy: 'Low',
      indoor: true,
      image: '/images/mountain-cafe.jpg',
      notes: 'Swat River trout lunch and green kahwa on the riverbank.',
    },
    {
      id: 'act-5',
      day: 3,
      title: 'Bahrain to Kalam Scenic Drive',
      zone: 'Kalam',
      startTime: '07:30',
      durationMins: 120,
      transitFromPrevMins: 45,
      cost: 1800,
      category: 'Nature',
      energy: 'Medium',
      indoor: false,
      image: '/images/swat-valley.jpg',
      notes: 'Early departure up the Swat River gorge before valley traffic builds.',
    },
    {
      id: 'act-6',
      day: 3,
      title: 'Ushu Forest & Matiltan Viewpoint',
      zone: 'Ushu Forest',
      startTime: '10:05',
      durationMins: 90,
      transitFromPrevMins: 30,
      cost: 700,
      category: 'Nature',
      energy: 'Medium',
      indoor: false,
      image: '/images/swat-valley.jpg',
      notes: 'Towering pine forest and Falaksar peak views above Kalam.',
    },
    {
      id: 'act-7',
      day: 3,
      title: 'Mahodand Lake Jeep Safari',
      zone: 'Ushu Forest',
      startTime: '12:10',
      durationMins: 80,
      transitFromPrevMins: 35,
      cost: 1400,
      category: 'Thrill',
      energy: 'Medium',
      indoor: false,
      image: '/images/skardu.jpg',
      notes: 'Rough jeep track to the "Lake of Fishes" with a short boat ride.',
    },
    {
      id: 'act-8',
      day: 3,
      title: 'Mountain Photography Ridge Stop',
      zone: 'Kalam',
      startTime: '14:05',
      durationMins: 75,
      transitFromPrevMins: 30,
      cost: 500,
      category: 'Nature',
      energy: 'Low',
      indoor: false,
      image: '/images/swat-valley.jpg',
      notes: 'Wide-angle Hindu Kush ridges and pine mist framing.',
    },
    {
      id: 'act-9',
      day: 3,
      title: 'Madyan Riverside Food Exploration',
      zone: 'Madyan',
      startTime: '15:50',
      durationMins: 90,
      transitFromPrevMins: 30,
      cost: 1100,
      category: 'Food',
      energy: 'Low',
      indoor: true,
      image: '/images/mountain-cafe.jpg',
      notes: 'Chapli kabab, pakoras, and fresh Swat peaches by the river.',
    },
    {
      id: 'act-10',
      day: 4,
      title: 'Marghazar Pine Forest Trek',
      zone: 'Marghazar',
      startTime: '10:30',
      durationMins: 150,
      transitFromPrevMins: 25,
      cost: 400,
      category: 'Nature',
      energy: 'Medium',
      indoor: false,
      image: '/images/malam-jabba.jpg',
      notes: 'Scenic 3 km pine trail below Mount Elum overlooking the valley floor.',
    },
    {
      id: 'act-11',
      day: 5,
      title: 'Fizagat Riverside Park & Picnic',
      zone: 'Fizagat',
      startTime: '09:30',
      durationMins: 90,
      transitFromPrevMins: 20,
      cost: 300,
      category: 'Relax',
      energy: 'Low',
      indoor: false,
      image: '/images/swat-valley.jpg',
      notes: 'Shaded riverside lawns, chai stalls, and a slow morning by the Swat River.',
    },
    {
      id: 'act-12',
      day: 5,
      title: 'Swati Craft & Kahwa Farewell',
      zone: 'Mingora',
      startTime: '12:30',
      durationMins: 90,
      transitFromPrevMins: 25,
      cost: 300,
      category: 'Food',
      energy: 'Low',
      indoor: true,
      image: '/images/mountain-cafe.jpg',
      notes: 'Hand-embroidered Swati shawls, carved walnut souvenirs, and a final cup of kahwa.',
    },
  ],
  checklist: [
    { id: 'chk-1', text: 'Pack thermal base layers & windproof shell', done: true },
    { id: 'chk-2', text: 'Confirm Malam Jabba chairlift morning slot', done: true },
    { id: 'chk-3', text: 'Download offline Swat valley maps', done: false },
    { id: 'chk-4', text: 'Carry sunglasses & SPF 50 for snow glare', done: false },
    { id: 'chk-5', text: 'Keep Rs. 3,500 cash for local stalls & cabs', done: true },
    { id: 'chk-6', text: 'Charge camera batteries before Kalam drive', done: false },
  ],
};

export const RECOMMENDED_POOL = [
  {
    id: 'rec-1',
    title: 'White Palace Marghazar & Gardens',
    zone: 'Marghazar',
    durationMins: 150,
    cost: 900,
    category: 'Culture',
    energy: 'Low',
    indoor: true,
    image: '/images/hunza.jpg',
    notes: 'White marble summer palace of the Wali of Swat, framed by pine slopes.',
  },
  {
    id: 'rec-2',
    title: 'Swat River Rafting Stretch',
    zone: 'Bahrain',
    durationMins: 120,
    cost: 1600,
    category: 'Thrill',
    energy: 'High',
    indoor: false,
    image: '/images/malam-jabba.jpg',
    notes: 'Grade II–III rapids on cold snowmelt waters.',
  },
  {
    id: 'rec-3',
    title: 'Orchard Sunset Walk',
    zone: 'Miandam',
    durationMins: 90,
    cost: 350,
    category: 'Relax',
    energy: 'Low',
    indoor: false,
    image: '/images/swat-valley.jpg',
    notes: 'Quiet terraced paths lined with orchards and stone walls.',
  },
  {
    id: 'rec-4',
    title: 'Swati Woodcarving & Bakery Studio',
    zone: 'Mingora',
    durationMins: 110,
    cost: 750,
    category: 'Food',
    energy: 'Low',
    indoor: true,
    image: '/images/mountain-cafe.jpg',
    notes: 'Cozy indoor craft session with fresh bakery bites & green kahwa.',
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
    heroImage: '/images/hunza.jpg',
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
        image: '/images/hunza.jpg',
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
        image: '/images/mountain-cafe.jpg',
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
        image: '/images/swat-valley.jpg',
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
        image: '/images/mountain-cafe.jpg',
        notes: 'Traditional machiya teahouse experience.',
      },
    ],
    checklist: [
      { id: 'kchk-1', text: 'Load ICOCA transit card', done: true },
      { id: 'kchk-2', text: 'Reserve tea ceremony slot', done: false },
    ],
  },
  {
    id: 'starter-skardu',
    title: 'Skardu & Deosai Starlight Pass',
    destination: 'Skardu, Gilgit-Baltistan',
    dates: '04–08 June 2027',
    travellersLabel: '4 Friends',
    travellersCount: 4,
    days: 5,
    budgetLimit: 45000,
    baseStayCost: 16000,
    baseTransportCost: 12500,
    heroImage: '/images/skardu.jpg',
    tagline: 'Historic forts, cold desert dunes, and turquoise alpine lakes.',
    activities: [
      {
        id: 'sk-1',
        day: 1,
        title: 'Skardu Bazaar Acclimatization & Cafe',
        zone: 'Skardu Town',
        startTime: '14:00',
        durationMins: 120,
        transitFromPrevMins: 15,
        cost: 900,
        category: 'Relax',
        energy: 'Low',
        indoor: true,
        image: '/images/mountain-cafe.jpg',
        notes: 'Hydrate slowly and enjoy apricot ginger tea.',
      },
      {
        id: 'sk-2',
        day: 2,
        title: 'Shigar Fort Morning Heritage Walk',
        zone: 'Shigar Valley',
        startTime: '08:00',
        durationMins: 120,
        transitFromPrevMins: 35,
        cost: 600,
        category: 'Culture',
        energy: 'Low',
        indoor: false,
        image: '/images/hunza.jpg',
        notes: 'Restored 17th-century Amacha palace-fort beside an orchard village.',
      },
      {
        id: 'sk-3',
        day: 3,
        title: 'Deosai Plains & Sheosar Lake Jeep Safari',
        zone: 'Deosai Plateau',
        startTime: '08:00',
        durationMins: 240,
        transitFromPrevMins: 45,
        cost: 4200,
        category: 'Thrill',
        energy: 'High',
        indoor: false,
        image: '/images/skardu.jpg',
        notes: 'High-altitude plateau crossing through wildflower meadows.',
      },
    ],
    checklist: [
      { id: 'schk-1', text: 'Schedule Day 1 altitude rest buffer', done: true },
      { id: 'schk-2', text: 'Check Skardu flight / Karakoram Highway road status', done: false },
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
      'Replaces exposed chairlift rides and open jeep tracks with cozy bazaar cafes, indoor craft workshops, and covered cultural landmarks.',
    originalHighlight: 'Sunny Day: Malam Jabba Chairlift, Mahodand Jeep Safari & Ridge Photography',
    alternativeHighlight: 'Rainy Day: Local Cafe, Indoor Craft Studio & Cultural Exploration',
    swaps: [
      {
        targetDay: 2,
        replacesTitle: 'Malam Jabba Chairlift, Zipline & Snow',
        replacement: {
          title: 'Mingora Artisan Cafe & Woodcraft Workshop',
          zone: 'Mingora',
          startTime: '10:00',
          durationMins: 150,
          transitFromPrevMins: 20,
          cost: 1650,
          category: 'Culture',
          energy: 'Low',
          indoor: true,
          image: '/images/mountain-cafe.jpg',
          notes: 'Covered timber terrace with green kahwa, Swati embroidery demo, and board games.',
        },
      },
      {
        targetDay: 3,
        replacesTitle: 'Mahodand Lake Jeep Safari',
        replacement: {
          title: 'Kalam Wooden Mosque & Covered Bazaar',
          zone: 'Kalam',
          startTime: '12:00',
          durationMins: 100,
          transitFromPrevMins: 25,
          cost: 450,
          category: 'Culture',
          energy: 'Low',
          indoor: true,
          image: '/images/hunza.jpg',
          notes: 'Historic carved-wood mosque and sheltered shawl & walnut stalls.',
        },
      },
      {
        targetDay: 3,
        replacesTitle: 'Mountain Photography Ridge Stop',
        replacement: {
          title: 'Riverside Kahwa & Trout Tasting',
          zone: 'Kalam',
          startTime: '14:20',
          durationMins: 90,
          transitFromPrevMins: 25,
          cost: 850,
          category: 'Food',
          energy: 'Low',
          indoor: true,
          image: '/images/mountain-cafe.jpg',
          notes: 'Warm covered eatery overlooking misty pines.',
        },
      },
    ],
  },
  {
    id: 'road-closure',
    name: 'Kalam Road / Landslide Closure',
    badge: 'Access Shift',
    triggerLabel: 'Scenario: Landslide Clearance or Snow Hold on the Kalam Road',
    summary:
      'Pivots Day 3 upper-valley excursions to scenic lower-valley treasures along the Saidu–Marghazar heritage corridor.',
    originalHighlight: 'Upper Swat: Kalam Drive & Ushu Forest Excursion',
    alternativeHighlight: 'Lower Valley: White Palace Heritage & Butkara Stupa Loop',
    swaps: [
      {
        targetDay: 3,
        replacesTitle: 'Bahrain to Kalam Scenic Drive',
        replacement: {
          title: 'White Palace Marghazar & Gardens',
          zone: 'Marghazar',
          startTime: '09:30',
          durationMins: 140,
          transitFromPrevMins: 35,
          cost: 900,
          category: 'Culture',
          energy: 'Low',
          indoor: true,
          image: '/images/hunza.jpg',
          notes: 'White marble summer palace with a panoramic valley terrace.',
        },
      },
      {
        targetDay: 3,
        replacesTitle: 'Ushu Forest & Matiltan Viewpoint',
        replacement: {
          title: 'Butkara Stupa & Village Kitchen Lunch',
          zone: 'Saidu Sharif',
          startTime: '12:30',
          durationMins: 110,
          transitFromPrevMins: 30,
          cost: 750,
          category: 'Food',
          energy: 'Medium',
          indoor: false,
          image: '/images/swat-valley.jpg',
          notes: 'Ancient stupa ruins, then chapli kabab and Kabuli pulao nearby.',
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
      'Trims steep climbs and high-adrenaline blocks into gentle orchard strolls, riverside rest, and restorative mountain views.',
    originalHighlight: 'Active Trek: Marghazar Pine Trail & Malam Jabba Snow Slopes',
    alternativeHighlight: 'Restorative: Riverside Orchard Walk & Slow Breakfast',
    swaps: [
      {
        targetDay: 4,
        replacesTitle: 'Marghazar Pine Forest Trek',
        replacement: {
          title: 'Fizagat Riverside Walk & Orchard Tea',
          zone: 'Fizagat',
          startTime: '11:00',
          durationMins: 110,
          transitFromPrevMins: 20,
          cost: 350,
          category: 'Relax',
          energy: 'Low',
          indoor: false,
          image: '/images/swat-valley.jpg',
          notes: 'Flat shaded riverside path with zero steep elevation gain.',
        },
      },
      {
        targetDay: 2,
        replacesTitle: 'Malam Jabba Chairlift, Zipline & Snow',
        replacement: {
          title: 'Riverside Hammock Lounge & Slow Breakfast',
          zone: 'Fizagat',
          startTime: '10:30',
          durationMins: 140,
          transitFromPrevMins: 25,
          cost: 1900,
          category: 'Relax',
          energy: 'Low',
          indoor: true,
          image: '/images/mountain-cafe.jpg',
          notes: 'Deep restorative morning with paratha, doodh patti, and valley views.',
        },
      },
    ],
  },
];

export const INITIAL_GROUP_STATE = {
  travellers: [
    { id: 't1', name: 'Ali', role: 'Thrill Seeker', color: '#175A96' },
    { id: 't2', name: 'Ayesha', role: 'Food Explorer', color: '#F47759' },
    { id: 't3', name: 'Hamza', role: 'Photographer', color: '#2D6A3E' },
    { id: 't4', name: 'Zara', role: 'Slow Traveller', color: '#D99B26' },
  ],
  activeVoterId: 't1',
  suggestions: [
    {
      id: 'gs-1',
      title: 'Malam Jabba Chairlift & Zipline',
      zone: 'Malam Jabba',
      cost: 3800,
      durationMins: 180,
      category: 'Thrill',
      proposedBy: 'Ali',
      votes: { t1: 'love', t2: 'maybe', t3: 'love', t4: 'skip' },
    },
    {
      id: 'gs-2',
      title: 'Mingora Cafe & Bakery Crawl',
      zone: 'Mingora',
      cost: 1200,
      durationMins: 120,
      category: 'Food',
      proposedBy: 'Ayesha',
      votes: { t1: 'love', t2: 'love', t3: 'love', t4: 'love' },
    },
    {
      id: 'gs-3',
      title: 'Kalam & Ushu Forest Sunrise',
      zone: 'Ushu Forest',
      cost: 1800,
      durationMins: 150,
      category: 'Nature',
      proposedBy: 'Hamza',
      votes: { t1: 'love', t2: 'maybe', t3: 'love', t4: 'maybe' },
    },
    {
      id: 'gs-4',
      title: 'Butkara Stupa & Swat Museum Walk',
      zone: 'Saidu Sharif',
      cost: 400,
      durationMins: 120,
      category: 'Culture',
      proposedBy: 'Zara',
      votes: { t1: 'maybe', t2: 'love', t3: 'love', t4: 'love' },
    },
    {
      id: 'gs-5',
      title: 'Fizagat Riverside Chai & Sunset',
      zone: 'Fizagat',
      cost: 300,
      durationMins: 90,
      category: 'Relax',
      proposedBy: 'Zara',
      votes: { t1: 'maybe', t2: 'love', t3: 'maybe', t4: 'love' },
    },
    {
      id: 'gs-6',
      title: 'Extreme 14 km Kandol Lake Ridge Climb',
      zone: 'Utror Valley',
      cost: 4500,
      durationMins: 360,
      category: 'Thrill',
      proposedBy: 'Ali',
      votes: { t1: 'love', t2: 'skip', t3: 'maybe', t4: 'skip' },
    },
  ],
};

export const INITIAL_MEMORIES = {
  coverNote:
    'Five crisp Hindu Kush days — fresh naan in Mingora, snow glare over Malam Jabba, and learning when to leave an afternoon unscheduled.',
  highlights: [
    'Morning doodh patti on a sunlit timber deck in Mingora',
    'Seeing the Kalam peaks open up after the Bahrain gorge',
    'Slowing down in the Marghazar pines instead of rushing five stops',
  ],
  stamps: [
    { id: 'st-1', label: 'SWAT • 980M', sub: '10 MAR 2027', color: '#175A96', unlocked: true },
    { id: 'st-2', label: 'MALAM JABBA', sub: 'SNOW & SKY', color: '#F47759', unlocked: true },
    { id: 'st-3', label: 'KALAM VALLEY', sub: 'UPPER SWAT', color: '#2D6A3E', unlocked: true },
    { id: 'st-4', label: 'MINGORA', sub: 'BAZAAR ARCHIVE', color: '#29334D', unlocked: true },
  ],
  journalEntries: [
    {
      id: 'je-1',
      day: 'Day 1',
      title: 'First Breath of Pine Air',
      text: 'Dropped our packs in Mingora and wandered through the old bazaar. The pace immediately slowed down over kahwa and fresh naan.',
    },
    {
      id: 'je-2',
      day: 'Day 2',
      title: 'Above the Valley Floor',
      text: 'Clear blue sky at Malam Jabba! Balancing the high-adrenaline morning with Swat River trout at Fizagat felt effortless.',
    },
  ],
  photos: [
    {
      id: 'ph-1',
      url: '/images/swat-valley.jpg',
      caption: 'Golden hour over the Swat River bend & Hindu Kush peaks',
      date: '10 March 2027',
    },
    {
      id: 'ph-2',
      url: '/images/malam-jabba.jpg',
      caption: 'Green ridges and snowy peaks above Malam Jabba',
      date: '11 March 2027',
    },
    {
      id: 'ph-3',
      url: '/images/mountain-cafe.jpg',
      caption: 'Morning doodh patti & route notes on the wooden terrace',
      date: '12 March 2027',
    },
    {
      id: 'ph-4',
      url: '/images/swat-valley.jpg',
      caption: 'Quiet sunlight filtering through the Marghazar pines',
      date: '13 March 2027',
    },
  ],
};
