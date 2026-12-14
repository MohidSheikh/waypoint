// Curated local datasets for WAYPOINT Companion Modules

export const CURATED_DESTINATIONS = [
  {
    id: 'dest-hunza',
    name: 'Hunza Valley',
    region: 'Gilgit-Baltistan',
    climate: 'Mountain',
    budgetTier: 'Moderate',
    estimatedBudget: 34000,
    idealDays: 5,
    companionsFit: ['Couple', 'Friends', 'Solo', 'Family'],
    personalities: ['The Alpine Nomad', 'The Cultural Storyteller', 'The Thrill Seeker'],
    interests: ['Nature & Outdoors', 'Culture & Heritage', 'Thrill & Adventure', 'Food Exploration'],
    image: '/images/hunza.jpg',
    tagline: 'Apricot terraces, Attabad turquoise waters, and 7,000m Karakoram amphitheaters.',
    whyMatch:
      'Balances panoramic mountain drama with warm stone-village heritage, cliffside viewpoints, and authentic Hunzai walnut & apricot cuisine.',
    activities: [
      'Baltit & Altit Fort Heritage Walk',
      'Attabad Lake Boat & Suspension Bridge',
      'Eagle’s Nest Duikar Sunset Ridge',
      'Passu Cones & Hussaini Bridge Crossing',
      'Cafe de Hunza Walnut Cake Tasting',
    ],
  },
  {
    id: 'dest-skardu',
    name: 'Skardu & Kachura',
    region: 'Baltistan',
    climate: 'Mountain',
    budgetTier: 'Moderate',
    estimatedBudget: 38000,
    idealDays: 5,
    companionsFit: ['Friends', 'Couple', 'Solo'],
    personalities: ['The Thrill Seeker', 'The Alpine Nomad'],
    interests: ['Nature & Outdoors', 'Thrill & Adventure', 'Relax & Unwind'],
    image: '/images/skardu.jpg',
    tagline: 'Cold desert dunes meeting glacial alpine lakes beneath the Karakoram sky.',
    whyMatch:
      'Ideal for travellers craving dramatic contrast—calm mirror lakes, high-altitude cold deserts, and rugged fort trails in one cohesive loop.',
    activities: [
      'Upper Kachura Lake Kayaking & Pine Trail',
      'Sarfaranga Cold Desert Sunset Drive',
      'Kharpocho Fort Overlook Hike',
      'Manthoka Waterfall Canyon Picnic',
      'Deosai Plains Wildlife & Plateau Excursion',
    ],
  },
  {
    id: 'dest-naran',
    name: 'Naran & Kaghan',
    region: 'Khyber Pakhtunkhwa',
    climate: 'Mountain',
    budgetTier: 'Budget Friendly',
    estimatedBudget: 24500,
    idealDays: 4,
    companionsFit: ['Family', 'Friends', 'Couple'],
    personalities: ['The Thrill Seeker', 'The Mindful Explorer', 'The Alpine Nomad'],
    interests: ['Nature & Outdoors', 'Thrill & Adventure', 'Food Exploration', 'Relax & Unwind'],
    image: '/images/solang-valley.jpg',
    tagline: 'Emerald river valleys, alpine lake bowls, and high mountain meadow passes.',
    whyMatch:
      'High-value mountain escape with accessible scenic lakes, riverside trout kitchens, and thrilling jeep tracks to Babusar Top.',
    activities: [
      'Lake Saif-ul-Mulook Jeep & Shoreline Walk',
      'Lulusar Lake & Babusar Pass Ascent',
      'Kunhar Riverbank Trout Dinner',
      'Siri Paye Meadow Pony & Ridge Walk',
      'Batakundi Pine Forest Morning Stroll',
    ],
  },
  {
    id: 'dest-manali',
    name: 'Manali Valley',
    region: 'Himachal Pradesh',
    climate: 'Mountain',
    budgetTier: 'Moderate',
    estimatedBudget: 28500,
    idealDays: 5,
    companionsFit: ['Couple', 'Friends', 'Solo', 'Family'],
    personalities: ['The Thrill Seeker', 'The Culinary Wanderer', 'The Cultural Storyteller'],
    interests: ['Thrill & Adventure', 'Nature & Outdoors', 'Culture & Heritage', 'Food Exploration'],
    image: '/images/manali-hero.jpg',
    tagline: 'Cedar temple groves, Solang ridge paragliding, and cozy Old Manali cafe terraces.',
    whyMatch:
      'Seamlessly pairs adrenaline sports with slow forest walks, thermal springs, and vibrant Himalayan cafe culture.',
    activities: [
      'Solang Valley Paragliding & Snow',
      'Atal Tunnel & Sissu Waterfall Loop',
      'Old Manali Heritage & Cafe Trail',
      'Hidimba Devi Cedar Temple Walk',
      'Jogini Waterfall Pine Trek',
    ],
  },
  {
    id: 'dest-swat',
    name: 'Swat & Malam Jabba',
    region: 'Swat Valley',
    climate: 'Mountain',
    budgetTier: 'Budget Friendly',
    estimatedBudget: 22000,
    idealDays: 4,
    companionsFit: ['Family', 'Couple', 'Friends'],
    personalities: ['The Mindful Explorer', 'The Cultural Storyteller'],
    interests: ['Nature & Outdoors', 'Culture & Heritage', 'Relax & Unwind', 'Food Exploration'],
    image: '/images/hidimba-temple.jpg',
    tagline: 'Misty cedar ridges, ancient Buddhist stupas, and orchard-lined river bends.',
    whyMatch:
      'Gentle mountain pacing with rich Gandhara heritage, pine chairlifts, and family-friendly resort valleys.',
    activities: [
      'Malam Jabba Pine Ridge & Zipline',
      'Kalam & Mahodand Lake Valley Drive',
      'Udegram & Butkara Heritage Ruins',
      'Fizagat Riverside Chai & Chapli Kabab',
    ],
  },
  {
    id: 'dest-kyoto',
    name: 'Kyoto Cultural Trail',
    region: 'Kansai, Japan',
    climate: 'Temperate',
    budgetTier: 'Premium',
    estimatedBudget: 72000,
    idealDays: 5,
    companionsFit: ['Couple', 'Solo', 'Cultural'],
    personalities: ['The Cultural Storyteller', 'The Culinary Wanderer', 'The Mindful Explorer'],
    interests: ['Culture & Heritage', 'Food Exploration', 'Relax & Unwind'],
    image: '/images/old-manali.jpg',
    tagline: 'Lantern-lit wooden alleys, bamboo dawn groves, and centuries-old tea houses.',
    whyMatch:
      'Curated for deep cultural immersion, artisan dining, and meditative mornings among temple gardens.',
    activities: [
      'Fushimi Inari Dawn Torii Ascent',
      'Arashiyama Bamboo & River Walk',
      'Nishiki Market Culinary Crawl',
      'Gion Traditional Tea Ceremony',
    ],
  },
];

export const SURPRISE_ME_POOL = [
  {
    id: 'sm-1',
    destination: 'Manali',
    title: 'Secret Pine Meadow Above Jana Village',
    category: 'Hidden Gems',
    timeMins: 120,
    budgetTier: 'Budget Friendly',
    cost: 350,
    zone: 'Naggar',
    bestTime: 'Late Morning',
    description:
      'Skip the crowded Mall Road strip for a quiet wooden trail behind Jana leading to an orchard overlook with homemade siddu.',
  },
  {
    id: 'sm-2',
    destination: 'Manali',
    title: 'Riverside Trout & Wood-Fired Sourdough',
    category: 'Local Food Experiences',
    timeMins: 90,
    budgetTier: 'Moderate',
    cost: 950,
    zone: 'Old Manali',
    bestTime: 'Lunch / Sunset',
    description:
      'Tucked beside the Manalsu stream—order crisp mountain trout paired with warm ginger-lemon honey tea.',
  },
  {
    id: 'sm-3',
    destination: 'Manali',
    title: 'Kothi Gorge Dawn Photography Bend',
    category: 'Photography Spots',
    timeMins: 60,
    budgetTier: 'Budget Friendly',
    cost: 200,
    zone: 'Solang Valley',
    bestTime: '06:45 AM',
    description:
      'Low valley mist curls right past the limestone cliff bend before highway traffic starts.',
  },
  {
    id: 'sm-4',
    destination: 'Manali',
    title: 'Sethans Igloo & Snow-Shoe Forest Loop',
    category: 'Outdoor Activities',
    timeMins: 180,
    budgetTier: 'Moderate',
    cost: 1500,
    zone: 'Gulaba Ridge',
    bestTime: 'Morning',
    description:
      'Guided soft-snow walk through silent oak and pine glades far from main tourist ropeways.',
  },
  {
    id: 'sm-5',
    destination: 'Manali',
    title: 'Nasogi Cliffside Tea Terrace',
    category: 'Scenic Viewpoints',
    timeMins: 60,
    budgetTier: 'Budget Friendly',
    cost: 250,
    zone: 'Dhungri Forest',
    bestTime: '16:30 PM',
    description:
      'Unobstructed golden-hour light hitting the snow-dusted Pir Panjal wall across the Beas.',
  },
  {
    id: 'sm-6',
    destination: 'Hunza',
    title: 'Ganish Ancient Watchtower & Wooden Mosque',
    category: 'Hidden Gems',
    timeMins: 90,
    budgetTier: 'Budget Friendly',
    cost: 300,
    zone: 'Hunza Center',
    bestTime: 'Morning',
    description:
      'A thousand-year-old Silk Road settlement with carved timber pillars and zero tour buses.',
  },
  {
    id: 'sm-7',
    destination: 'Hunza',
    title: 'Karimabad Chapshuro & Apricot Soup Kitchen',
    category: 'Local Food Experiences',
    timeMins: 75,
    budgetTier: 'Budget Friendly',
    cost: 650,
    zone: 'Karimabad',
    bestTime: 'Afternoon',
    description:
      'Crispy stone-baked Hunzai flatbread stuffed with spiced herbs alongside warm apricot broth.',
  },
  {
    id: 'sm-8',
    destination: 'Hunza',
    title: 'Hopar Glacier Rim Framing Spot',
    category: 'Photography Spots',
    timeMins: 150,
    budgetTier: 'Moderate',
    cost: 1200,
    zone: 'Nagar Valley',
    bestTime: 'Late Afternoon',
    description:
      'Dramatic black-and-white ice seracs towering directly beneath golden-lit Spantik peaks.',
  },
  {
    id: 'sm-9',
    destination: 'Skardu',
    title: 'Organic Village Rock-Pool Trail in Shigar',
    category: 'Hidden Gems',
    timeMins: 120,
    budgetTier: 'Moderate',
    cost: 800,
    zone: 'Shigar Valley',
    bestTime: 'Afternoon',
    description:
      'Walk shaded stone irrigation channels between mud-brick farmsteads and willow groves.',
  },
  {
    id: 'sm-10',
    destination: 'Skardu',
    title: 'Upper Kachura Mirror Dock at First Light',
    category: 'Scenic Viewpoints',
    timeMins: 60,
    budgetTier: 'Budget Friendly',
    cost: 300,
    zone: 'Kachura',
    bestTime: '06:30 AM',
    description:
      'Before boats launch, the emerald water turns completely glass-still reflecting the surrounding peaks.',
  },
  {
    id: 'sm-11',
    destination: 'Naran',
    title: 'Lalazar Alpine Flower Plateau Trail',
    category: 'Outdoor Activities',
    timeMins: 180,
    budgetTier: 'Moderate',
    cost: 1400,
    zone: 'Batakundi',
    bestTime: 'Morning',
    description:
      'High green meadow carpet overlooking the winding Kunhar river valley far below.',
  },
  {
    id: 'sm-12',
    destination: 'Kyoto',
    title: 'Philosopher’s Path Canal Bakery & Shrine',
    category: 'Local Food Experiences',
    timeMins: 90,
    budgetTier: 'Moderate',
    cost: 1100,
    zone: 'Higashiyama',
    bestTime: '08:30 AM',
    description:
      'Stone-lined cherry canal walk with warm matcha melonpan from a family corner bakery.',
  },
];

export const INITIAL_COMPATIBILITY_GROUP = [
  {
    id: 'comp-1',
    name: 'Ali',
    interest: 'Adventure',
    budget: 'Moderate',
    pace: 'Packed',
    food: 'Street & Local',
    experience: 'Outdoor Adventures',
  },
  {
    id: 'comp-2',
    name: 'Sara',
    interest: 'Relaxation',
    budget: 'Moderate',
    pace: 'Slow',
    food: 'Cozy Cafes',
    experience: 'Hidden Gems',
  },
  {
    id: 'comp-3',
    name: 'Ahmed',
    interest: 'Food Exploration',
    budget: 'Moderate',
    pace: 'Balanced',
    food: 'Street & Local',
    experience: 'Local Experiences',
  },
  {
    id: 'comp-4',
    name: 'Zain',
    interest: 'Nature',
    budget: 'Budget Friendly',
    pace: 'Balanced',
    food: 'Cozy Cafes',
    experience: 'Outdoor Adventures',
  },
];

export const PACKING_CATEGORIES = [
  'Clothing',
  'Footwear',
  'Documents',
  'Toiletries',
  'Electronics',
  'Adventure Equipment',
  'Personal Essentials',
];

export function generatePackingListForTrip(trip, dnaAnswers, weatherScenario = 'clear') {
  const dest = (trip?.destination || '').toLowerCase();
  const days = Math.max(2, Number(trip?.days) || 5);
  const acts = trip?.activities || [];
  const hasThrill = acts.some((a) => a.category === 'Thrill' || /trek|hike|paragliding|snow/i.test(a.title));
  const isMountain = /manali|hunza|skardu|naran|ladakh|swat|himachal/i.test(dest);
  const isRainy = weatherScenario === 'rainy-day' || trip?.activePlanBId === 'rainy-day';
  const isFamily = dnaAnswers?.companions === 'Family';

  const items = [
    // Clothing
    { name: `${Math.min(days, 6)}x Breathable quick-dry base tees`, category: 'Clothing', packed: true },
    { name: isMountain ? 'Insulated packable down / fleece jacket' : 'Light evening cardigan or linen overshirt', category: 'Clothing', packed: false },
    { name: `${Math.min(days, 5)}x Comfortable trek / travel trousers`, category: 'Clothing', packed: true },
    ...(isMountain ? [{ name: 'Thermal inner top & bottom layer', category: 'Clothing', packed: false }] : []),
    ...(isRainy ? [{ name: 'Waterproof hooded rain shell / poncho', category: 'Clothing', packed: false }] : []),

    // Footwear
    { name: 'Broken-in trail or walking sneakers with grip', category: 'Footwear', packed: true },
    { name: `${days} pairs cushioned moisture-wicking socks`, category: 'Footwear', packed: false },
    { name: 'Lightweight slip-on sandals for stay evenings', category: 'Footwear', packed: false },

    // Documents
    { name: 'Government photo ID & digital backup copy', category: 'Documents', packed: true },
    { name: 'Stay confirmation & return transit tickets (offline PDF)', category: 'Documents', packed: true },
    { name: 'Emergency contacts & Adventure Passport printout', category: 'Documents', packed: false },

    // Toiletries
    { name: 'Broad-spectrum SPF 50 sunscreen & SPF lip balm', category: 'Toiletries', packed: false },
    { name: 'Travel toothbrush, biodegradable soap & moisturizer', category: 'Toiletries', packed: true },
    { name: 'Hand sanitizer & compact quick-dry microfiber towel', category: 'Toiletries', packed: false },

    // Electronics
    { name: '10,000+ mAh power bank & braided charging cables', category: 'Electronics', packed: true },
    { name: 'Universal travel adapter & phone tripod/grip', category: 'Electronics', packed: false },
    { name: 'Headphones & offline valley maps downloaded', category: 'Electronics', packed: false },

    // Adventure Equipment
    { name: '20–30L weather-resistant daypack with rain cover', category: 'Adventure Equipment', packed: true },
    { name: 'Insulated 1L reusable water bottle / flask', category: 'Adventure Equipment', packed: false },
    ...(hasThrill || isMountain
      ? [
          { name: 'UV-400 polarized sunglasses for snow/ridge glare', category: 'Adventure Equipment', packed: false },
          { name: 'Compact headlamp / flashlight for early departures', category: 'Adventure Equipment', packed: false },
        ]
      : []),

    // Personal Essentials
    { name: 'Compact personal first-aid & blister care kit', category: 'Personal Essentials', packed: false },
    { name: 'Trail snacks (nuts, dates, electrolyte sachets)', category: 'Personal Essentials', packed: false },
    { name: 'Small cash pouch for mountain stalls & local cabs', category: 'Personal Essentials', packed: true },
    ...(isFamily ? [{ name: 'Motion-sickness bands & extra comfort layers', category: 'Personal Essentials', packed: false }] : []),
  ];

  return items.map((item, idx) => ({
    id: `pack-${Date.now()}-${idx}`,
    ...item,
    autoGenerated: true,
  }));
}

export const INITIAL_EXPENSE_DATA = {
  participants: ['Aarav', 'Meera', 'Kabir', 'Rhea'],
  expenses: [
    {
      id: 'exp-1',
      title: 'Mountain Timber Stay (Hotel)',
      category: 'Stay',
      amount: 12000,
      paidBy: 'Aarav',
      sharedBy: ['Aarav', 'Meera', 'Kabir', 'Rhea'],
      date: '10 Mar 2027',
    },
    {
      id: 'exp-2',
      title: 'Old Manali Cafes & Trout Dinner (Food)',
      category: 'Food',
      amount: 4000,
      paidBy: 'Meera',
      sharedBy: ['Aarav', 'Meera', 'Kabir', 'Rhea'],
      date: '11 Mar 2027',
    },
    {
      id: 'exp-3',
      title: 'Valley Cab & Atal Tunnel Transfer (Transport)',
      category: 'Transport',
      amount: 6000,
      paidBy: 'Kabir',
      sharedBy: ['Aarav', 'Meera', 'Kabir', 'Rhea'],
      date: '12 Mar 2027',
    },
  ],
};

export const CULTURE_GUIDES = [
  {
    id: 'manali',
    matchKeywords: ['manali', 'himachal', 'solang', 'vashisht'],
    destination: 'Manali & Kullu Valley',
    regionTag: 'Indian Himalayas • Curated Sample Guide',
    overview:
      'Mountain hospitality in Kullu–Manali blends Pahadi village traditions, sacred cedar groves, and slow Tibetan-influenced cafe culture.',
    customs: [
      'Remove shoes before entering wooden temple courtyards such as Hidimba Devi and Manu Temple.',
      'Ask politely before photographing elders, artisans, or inside active shrine sanctums.',
      'Respect "Devta" forest patches—leave cedar branches, offerings, and stones undisturbed.',
    ],
    etiquette: [
      'Dress modestly (covered shoulders/knees) at village shrines and hot spring complexes.',
      'Greet hosts with "Namaste" or "Julley" (common across Lahaul/Atal Tunnel side).',
      'Carry back all snack wrappers—mountain valleys have fragile waste management.',
    ],
    phrases: [
      { phrase: 'Namaste / Julley', meaning: 'Warm greeting & thank you (Lahaul corridor)' },
      { phrase: 'Kullu ki chai milegi?', meaning: 'Could we get local mountain tea?' },
      { phrase: 'Yahan se rasta kaisa hai?', meaning: 'How is the trail/road ahead from here?' },
      { phrase: 'Dhanyavaad', meaning: 'Thank you kindly' },
    ],
    foodPicks: [
      { dish: 'Himachali Siddu', note: 'Steamed wheat bun stuffed with walnut/spiced paste, served with warm ghee.' },
      { dish: 'Fresh River Trout', note: 'Locally pan-seared Kullu trout with herbs along Old Manali streams.' },
      { dish: 'Dham Platter', note: 'Traditional festive meal of rajma, madra, and sweet rice.' },
    ],
    considerations: [
      'General Mountain Guidance: Weather changes rapidly above 2,500m; carry cash as uphill stalls often lack reliable card networks.',
      'Sample Destination Note: Early morning departures (before 08:00) help avoid Solang–Atal Tunnel bottleneck traffic.',
    ],
  },
  {
    id: 'hunza',
    matchKeywords: ['hunza', 'skardu', 'naran', 'swat', 'gilgit', 'pakistan'],
    destination: 'Northern Mountain Valleys (Hunza / Skardu / Naran)',
    regionTag: 'Karakoram & Hindukush • Curated Sample Guide',
    overview:
      'Renowned for extraordinary warmth, high literacy, centuries-old forts, and orchard-based mountain cuisine.',
    customs: [
      'Greet elders first and accept offered tea or dried apricots with your right hand.',
      'Seek permission before photographing residents or entering family orchard plots.',
      'Observe quiet respect around historic mosques, forts, and community spaces.',
    ],
    etiquette: [
      'Wear modest, layered outdoor attire, especially in villages and markets.',
      'Support local cooperative handicraft shops for genuine wool caps and apricot oil.',
      'Pack out all plastic from alpine lakes like Attabad, Kachura, and Saif-ul-Mulook.',
    ],
    phrases: [
      { phrase: 'Assalam-o-Alaikum', meaning: 'Peace be upon you (standard greeting)' },
      { phrase: 'Shukriya / Meherbani', meaning: 'Thank you very much' },
      { phrase: 'Kitne ka hai?', meaning: 'How much does this cost?' },
      { phrase: 'Bohat khoobsurat!', meaning: 'Very beautiful!' },
    ],
    foodPicks: [
      { dish: 'Chapshuro', note: 'Crisp skillet bread stuffed with minced meat, onions, and mountain herbs.' },
      { dish: 'Walnut Cake & Tumoro Tea', note: 'Classic Karimabad bakery cake paired with wild mountain thyme tea.' },
      { dish: 'Kunhar River Trout', note: 'Charcoal-grilled mountain trout popular across Naran and Kaghan.' },
    ],
    considerations: [
      'General Mountain Guidance: Mobile signal drops in deep gorges—save your Offline Adventure Passport and local contacts beforehand.',
      'Sample Destination Note: Carry small bills (Rs. 100–500) for toll bridges, jeeps, and village tea huts.',
    ],
  },
  {
    id: 'kyoto',
    matchKeywords: ['kyoto', 'japan', 'kansai'],
    destination: 'Kyoto & Kansai Heritage',
    regionTag: 'Japan • Curated Sample Guide',
    overview:
      'Quiet mindfulness, seasonal aesthetics, and deep respect for shared public spaces shape daily rhythm in Kyoto.',
    customs: [
      'Take off shoes at temple tatami rooms and traditional wooden machiya inns.',
      'Never eat or drink while walking down narrow shrine lanes—pause beside the stall.',
      'Keep voice volumes low on trains, buses, and inside quiet residential Gion alleys.',
    ],
    etiquette: [
      'Place payments on the small counter tray rather than handing cash directly.',
      'Do not block private machiya entrances or photograph geiko/maiko without clear signage permission.',
      'Carry a small pouch for your own wrappers since public bins are rare.',
    ],
    phrases: [
      { phrase: 'Sumimasen', meaning: 'Excuse me / sorry / thank you for your attention' },
      { phrase: 'Arigatou gozaimasu', meaning: 'Thank you very much' },
      { phrase: 'Oishii desu!', meaning: 'This is delicious!' },
      { phrase: 'Kore o kudasai', meaning: 'This one, please' },
    ],
    foodPicks: [
      { dish: 'Yuba & Tofu Kaiseki', note: 'Delicate Kyoto bean-curd craft served seasonally.' },
      { dish: 'Uji Matcha Sweets', note: 'Stone-milled green tea parfaits and warm mochi.' },
      { dish: 'Nishiki Skewers', note: 'Savory grilled bites along Kyoto’s historic food arcade.' },
    ],
    considerations: [
      'General Travel Guidance: Major shrines are serenest before 07:30 AM.',
      'Sample Destination Note: Keep coins and ICOCA transit cards ready for local buses and temple entry boxes.',
    ],
  },
];

export const DEFAULT_PASSPORT_CONTACTS = {
  manali: [
    { label: 'Local Tourist Helpline (HP)', value: '1364 / +91-1902-252325 (Sample)' },
    { label: 'Mountain Stay Desk', value: 'Pinecone Timber Cottage, Old Manali' },
    { label: 'Medical Aid / Mission Hospital', value: 'Mall Road Clinic, Manali' },
    { label: 'Emergency Universal', value: '112' },
  ],
  general: [
    { label: 'Accommodation Front Desk', value: 'Confirmed Local Homestay / Lodge' },
    { label: 'Local Valley Driver / Transfer', value: 'Pre-booked Shared / Private Cab' },
    { label: 'Emergency Helpline', value: '112 / Local Rescue Desk' },
  ],
};
