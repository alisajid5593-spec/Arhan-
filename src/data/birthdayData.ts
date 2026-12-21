export const PERSONAL = {
  name: 'Simran Khatoon',
  firstName: 'Simran',
  age: 15,
  gender: 'Girl',
  createdBy: 'Arhan',
  heroFinaleMessage:
    'May your life be filled with love, good health, exciting adventure, beautiful memories, confidence, and a bright future.',
} as const;

export const ASSETS = {
  twilightHero: '/src/assets/images/enchanted_twilight_hero_1797854728776.jpg',
  nightSky: '/src/assets/images/magical_night_sky_1797854729373.jpg',
  treasureChest: '/src/assets/images/golden_treasure_chest_1797854729106.jpg',
  birthdayCake: '/src/assets/images/enchanted_birthday_cake_1797854730318.jpg',
} as const;

export interface LevelMeta {
  id: number;
  label: string;
  shortTitle: string;
  fullTitle: string;
}

export const LEVELS: LevelMeta[] = [
  { id: 1, label: 'Level 1', shortTitle: 'Welcome', fullTitle: 'Level 1 – Magical Welcome' },
  { id: 2, label: 'Level 2', shortTitle: 'Lanterns', fullTitle: 'Level 2 – Sky Lantern Wishes' },
  { id: 3, label: 'Level 3', shortTitle: 'Cake', fullTitle: 'Level 3 – Fifteen Candles' },
  { id: 4, label: 'Level 4', shortTitle: 'Butterflies', fullTitle: 'Level 4 – Butterfly Challenge' },
  { id: 5, label: 'Level 5', shortTitle: 'Stars', fullTitle: 'Level 5 – Star Constellation' },
  { id: 6, label: 'Level 6', shortTitle: 'Garden', fullTitle: 'Level 6 – Garden of Blooms' },
  { id: 7, label: 'Level 7', shortTitle: 'Treasure', fullTitle: 'Level 7 – Treasure Chest' },
];

export interface GiftWish {
  id: number;
  title: string;
  theme: string;
  message: string;
  boxGradient: string;
  ribbonColor: string;
  glowColor: string;
  floatDelay: string;
  altFloat: boolean;
}

/** 10 completely unique gift wishes for Level 1 */
export const GIFT_WISHES: GiftWish[] = [
  {
    id: 1,
    title: 'A Spark of Endless Joy',
    theme: 'Happiness',
    message:
      'Happy 15th Birthday, Simran Khatoon. May every morning of this brand-new year greet you with easy laughter, gentle peace, and moments that make your eyes light up.',
    boxGradient: 'linear-gradient(145deg, #f472b6 0%, #be185d 100%)',
    ribbonColor: '#fde68a',
    glowColor: 'rgba(244, 114, 182, 0.45)',
    floatDelay: '0s',
    altFloat: false,
  },
  {
    id: 2,
    title: 'Unstoppable Confidence',
    theme: 'Self-Belief',
    message:
      'At fifteen, remember how extraordinary your voice already is. Walk into every room knowing you belong there, with your head high and your heart fearless, Simran.',
    boxGradient: 'linear-gradient(145deg, #c084fc 0%, #7e22ce 100%)',
    ribbonColor: '#fbcfe8',
    glowColor: 'rgba(192, 132, 252, 0.45)',
    floatDelay: '0.4s',
    altFloat: true,
  },
  {
    id: 3,
    title: 'Gentle Morning Peace',
    theme: 'Serenity',
    message:
      'Whenever life feels hurried, may you always find a quiet window full of warm sunlight, soft music, and space to breathe and smile just because.',
    boxGradient: 'linear-gradient(145deg, #fb7185 0%, #e11d48 100%)',
    ribbonColor: '#fef08a',
    glowColor: 'rgba(251, 113, 133, 0.45)',
    floatDelay: '0.8s',
    altFloat: false,
  },
  {
    id: 4,
    title: 'Golden Friendships',
    theme: 'Connection',
    message:
      'May you stay surrounded by loyal friends who celebrate your wins loudly, listen gently when you need to talk, and make ordinary afternoons unforgettable.',
    boxGradient: 'linear-gradient(145deg, #fdba74 0%, #ea580c 100%)',
    ribbonColor: '#fff7ed',
    glowColor: 'rgba(253, 186, 116, 0.42)',
    floatDelay: '1.2s',
    altFloat: true,
  },
  {
    id: 5,
    title: 'Wings for Your Dreams',
    theme: 'Ambition',
    message:
      'Every wish you quietly keep in your notebook deserves room to grow. May fifteen be the year your boldest goals start turning into exciting real plans.',
    boxGradient: 'linear-gradient(145deg, #818cf8 0%, #4338ca 100%)',
    ribbonColor: '#fde68a',
    glowColor: 'rgba(129, 140, 248, 0.45)',
    floatDelay: '0.2s',
    altFloat: true,
  },
  {
    id: 6,
    title: 'A Heart Full of Kindness',
    theme: 'Grace',
    message:
      'Your warmth has a way of softening the people around you. May that same kindness return to you tenfold everywhere your footsteps lead this year.',
    boxGradient: 'linear-gradient(145deg, #f9a8d4 0%, #db2777 100%)',
    ribbonColor: '#fef9c3',
    glowColor: 'rgba(249, 168, 212, 0.46)',
    floatDelay: '0.6s',
    altFloat: false,
  },
  {
    id: 7,
    title: 'Radiant Good Health',
    theme: 'Wellbeing',
    message:
      'Here is to bright energy, restful nights, strong steps, and feeling genuinely well in mind, body, and spirit throughout your fifteenth year and beyond.',
    boxGradient: 'linear-gradient(145deg, #5eead4 0%, #0f766e 100%)',
    ribbonColor: '#fef3c7',
    glowColor: 'rgba(94, 234, 212, 0.4)',
    floatDelay: '1.0s',
    altFloat: true,
  },
  {
    id: 8,
    title: 'Sweet Little Surprises',
    theme: 'Delight',
    message:
      'May this year spoil you with good news on random Tuesdays, favorite songs on repeat, warm desserts, and happy plot twists you never even saw coming.',
    boxGradient: 'linear-gradient(145deg, #fcd34d 0%, #b45309 100%)',
    ribbonColor: '#fdf2f8',
    glowColor: 'rgba(252, 211, 77, 0.44)',
    floatDelay: '1.4s',
    altFloat: false,
  },
  {
    id: 9,
    title: 'Stories Worth Keeping',
    theme: 'Memories',
    message:
      'May you collect laughter-filled evenings, golden sunset photos, spontaneous adventures, and memories so warm you will smile remembering them years from now.',
    boxGradient: 'linear-gradient(145deg, #d8b4fe 0%, #9333ea 100%)',
    ribbonColor: '#fde68a',
    glowColor: 'rgba(216, 180, 254, 0.45)',
    floatDelay: '0.3s',
    altFloat: false,
  },
  {
    id: 10,
    title: 'A Note from Arhan',
    theme: 'Heartfelt Wish',
    message:
      'Simran, putting this adventure together was my small way of reminding you how deeply you are appreciated. May fifteen be your brightest, happiest chapter yet — Arhan.',
    boxGradient: 'linear-gradient(145deg, #fda4af 0%, #9f1239 100%)',
    ribbonColor: '#fde68a',
    glowColor: 'rgba(253, 164, 175, 0.5)',
    floatDelay: '0.9s',
    altFloat: true,
  },
];

export interface LanternWish {
  id: number;
  label: string;
  wish: string;
  tint: string;
}

export const LANTERN_WISHES: LanternWish[] = [
  {
    id: 1,
    label: 'Warmth',
    wish: 'May your home and heart always stay filled with comfort, affection, and gentle light.',
    tint: '#fbbf24',
  },
  {
    id: 2,
    label: 'Laughter',
    wish: 'May every season hand you unforgettable jokes, bright smiles, and joyful afternoons.',
    tint: '#fb7185',
  },
  {
    id: 3,
    label: 'Courage',
    wish: 'May you step boldly toward new experiences, trusting the strength already inside you.',
    tint: '#f472b6',
  },
  {
    id: 4,
    label: 'Wonder',
    wish: 'May you never lose the curiosity that turns ordinary days into magical discoveries.',
    tint: '#c084fc',
  },
  {
    id: 5,
    label: 'Horizon',
    wish: 'May every dream you whisper into tonight glow brightly and find its way to you.',
    tint: '#fcd34d',
  },
];

export interface StarMessage {
  id: number;
  title: string;
  message: string;
  xPercent: number;
  yPercent: number;
  color: string;
  glow: string;
  delay: string;
}

/** 6 unique surprise birthday messages for Level 4 – Butterfly Challenge */
export const STAR_MESSAGES: StarMessage[] = [
  {
    id: 1,
    title: 'Star of Soft Radiance',
    message:
      'Just like starlight gently guides the night sky, your smile brightens the quietest days for everyone lucky enough to know you, Simran.',
    xPercent: 18,
    yPercent: 28,
    color: '#fde68a',
    glow: 'rgba(253, 230, 138, 0.72)',
    delay: '0s',
  },
  {
    id: 2,
    title: 'Star of Fearless Wings',
    message:
      'Watch the butterflies dance across this sky — never be afraid to grow, change, and chase every shimmering horizon meant for you at fifteen.',
    xPercent: 78,
    yPercent: 22,
    color: '#f9a8d4',
    glow: 'rgba(249, 168, 212, 0.75)',
    delay: '0.5s',
  },
  {
    id: 3,
    title: 'Star of True Magic',
    message:
      'The best kind of magic is not spells or fairy dust — it is the warmth, humor, and sincerity you carry effortlessly wherever you go.',
    xPercent: 48,
    yPercent: 19,
    color: '#d8b4fe',
    glow: 'rgba(216, 180, 254, 0.72)',
    delay: '0.9s',
  },
  {
    id: 4,
    title: 'Star of New Adventures',
    message:
      'May this fifteenth year introduce you to new places to admire, new passions to explore, and stories you will love telling for a lifetime.',
    xPercent: 28,
    yPercent: 62,
    color: '#bae6fd',
    glow: 'rgba(186, 230, 253, 0.7)',
    delay: '1.3s',
  },
  {
    id: 5,
    title: 'Star of Gentle Strength',
    message:
      'Even on cloudy nights, stars are still shining behind the horizon. Never forget how resilient, capable, and deeply valued you truly are.',
    xPercent: 68,
    yPercent: 58,
    color: '#fdba74',
    glow: 'rgba(253, 186, 116, 0.7)',
    delay: '0.3s',
  },
  {
    id: 6,
    title: 'Star of Brightest Tomorrow',
    message:
      'You caught every star in this magical night sky! Arhan wished upon all six of them for your happiness, success, and endless light, Simran Khatoon.',
    xPercent: 50,
    yPercent: 46,
    color: '#fef08a',
    glow: 'rgba(254, 240, 138, 0.8)',
    delay: '0.7s',
  },
];

export interface ConstellationStar {
  id: number;
  label: string;
  x: number;
  y: number;
  line: string;
}

export const CONSTELLATION_STARS: ConstellationStar[] = [
  { id: 1, label: 'Dream', x: 18, y: 66, line: 'Every great journey begins with a quiet wish.' },
  { id: 2, label: 'Bloom', x: 34, y: 34, line: 'Each year you blossom with new grace and wisdom.' },
  { id: 3, label: 'Shine', x: 50, y: 52, line: 'Your laughter lights up every corner of the room.' },
  { id: 4, label: 'Soar', x: 66, y: 30, line: 'May fifteen lift you closer to all you imagine.' },
  { id: 5, label: 'Forever', x: 82, y: 64, line: 'May joy and love always walk right beside you.' },
];

export interface BloomQuality {
  id: number;
  name: string;
  petalColor: string;
  centerColor: string;
  note: string;
}

export const BLOOM_QUALITIES: BloomQuality[] = [
  {
    id: 1,
    name: 'Kindness',
    petalColor: '#f472b6',
    centerColor: '#fde68a',
    note: 'A gentle heart that makes people feel instantly welcome and cared for.',
  },
  {
    id: 2,
    name: 'Grace',
    petalColor: '#c084fc',
    centerColor: '#fef08a',
    note: 'Poise and quiet charm that shine naturally in every moment.',
  },
  {
    id: 3,
    name: 'Brilliance',
    petalColor: '#fb7185',
    centerColor: '#fef9c3',
    note: 'A curious, thoughtful mind full of bright ideas and creativity.',
  },
  {
    id: 4,
    name: 'Joyfulness',
    petalColor: '#fdba74',
    centerColor: '#fff7ed',
    note: 'A spark of contagious happiness that turns simple moments golden.',
  },
  {
    id: 5,
    name: 'Courage',
    petalColor: '#93c5fd',
    centerColor: '#fde68a',
    note: 'Steady strength to stay true to yourself and welcome new chapters.',
  },
  {
    id: 6,
    name: 'Wonder',
    petalColor: '#f9a8d4',
    centerColor: '#fef08a',
    note: 'Eyes that still notice sunsets, butterflies, and everyday magic.',
  },
];

export type WishCategory = 'All' | 'Joy & Love' | 'Dreams & Future' | 'Turning 15' | 'From Arhan';

export interface TreasureWish {
  id: number;
  title: string;
  category: Exclude<WishCategory, 'All'>;
  message: string;
  accent: string;
}

/** 30 completely unique animated wish cards for Level 7 – Treasure Chest */
export const TREASURE_WISHES: TreasureWish[] = [
  // Joy & Love (8)
  {
    id: 1,
    title: 'Sunlight in Every Room',
    category: 'Joy & Love',
    message: 'May your smile keep turning ordinary afternoons into warm, glowing memories for everyone around you, Simran.',
    accent: '#f472b6',
  },
  {
    id: 2,
    title: 'Softest Peace of Mind',
    category: 'Joy & Love',
    message: 'May you always carry a quiet sense of calm inside, even on the busiest days of school and life.',
    accent: '#c084fc',
  },
  {
    id: 3,
    title: 'Love That Feels Like Home',
    category: 'Joy & Love',
    message: 'May your life overflow with family warmth, thoughtful gestures, and people who genuinely adore the real you.',
    accent: '#fb7185',
  },
  {
    id: 4,
    title: 'Uncontrollable Laughter',
    category: 'Joy & Love',
    message: 'Here is to inside jokes that last for years and happy giggles that make your cheeks hurt.',
    accent: '#fdba74',
  },
  {
    id: 5,
    title: 'Sweet Quiet Evenings',
    category: 'Joy & Love',
    message: 'May you enjoy cozy nights with favorite playlists, starlit skies, and dreams worth waking up for.',
    accent: '#f9a8d4',
  },
  {
    id: 6,
    title: 'Always Cherished',
    category: 'Joy & Love',
    message: 'Never forget how deeply appreciated your kindness, loyalty, and gentle presence truly are.',
    accent: '#fde68a',
  },
  {
    id: 7,
    title: 'Little Everyday Wonders',
    category: 'Joy & Love',
    message: 'May you keep finding delight in blooming flowers, pastel skies, warm tea, and good books.',
    accent: '#d8b4fe',
  },
  {
    id: 8,
    title: 'Golden Energy',
    category: 'Joy & Love',
    message: 'May good health, bright moods, and vibrant energy stay close to you through every season.',
    accent: '#5eead4',
  },

  // Dreams & Future (8)
  {
    id: 9,
    title: 'A Sky Without Limits',
    category: 'Dreams & Future',
    message: 'Dream wildly, Simran Khatoon. The future ahead of you is wide, luminous, and waiting for your signature.',
    accent: '#bae6fd',
  },
  {
    id: 10,
    title: 'Proud Achievements',
    category: 'Dreams & Future',
    message: 'May every hour you put into learning and growing blossom into moments that make your heart swell with pride.',
    accent: '#fde68a',
  },
  {
    id: 11,
    title: 'Adventures Waiting Ahead',
    category: 'Dreams & Future',
    message: 'May you travel to breathtaking places, meet inspiring souls, and discover corners of the world you love.',
    accent: '#c084fc',
  },
  {
    id: 12,
    title: 'Courage to Begin',
    category: 'Dreams & Future',
    message: 'Whenever a new opportunity knocks, may you trust your instincts and step forward with calm bravery.',
    accent: '#fb7185',
  },
  {
    id: 13,
    title: 'Creative Spark Alive',
    category: 'Dreams & Future',
    message: 'May your imagination stay colorful and bold, turning simple ideas into things uniquely yours.',
    accent: '#f472b6',
  },
  {
    id: 14,
    title: 'Doors That Swing Open',
    category: 'Dreams & Future',
    message: 'May the right mentors, chances, and blessings appear right when you need them most.',
    accent: '#fdba74',
  },
  {
    id: 15,
    title: 'Strength Through Every Season',
    category: 'Dreams & Future',
    message: 'Whenever clouds pass by, remember they only make the rainbow afterwards look even brighter.',
    accent: '#a5b4fc',
  },
  {
    id: 16,
    title: 'Writing Your Own Story',
    category: 'Dreams & Future',
    message: 'You hold the pen to an extraordinary life. Fill every chapter with wonder, grace, and authenticity.',
    accent: '#f9a8d4',
  },

  // Turning 15 (7)
  {
    id: 17,
    title: 'Welcome to Fifteen',
    category: 'Turning 15',
    message: 'Fifteen looks luminous on you — a golden bridge between bright youth and thrilling new horizons.',
    accent: '#fde68a',
  },
  {
    id: 18,
    title: 'Your Own Kind of Shine',
    category: 'Turning 15',
    message: 'Never shrink yourself to match anyone else. At fifteen, being wonderfully you is your greatest superpower.',
    accent: '#f472b6',
  },
  {
    id: 19,
    title: 'Unforgettable Teenage Years',
    category: 'Turning 15',
    message: 'May this milestone sparkle with milestone memories, joyous celebrations, and snapshots you treasure forever.',
    accent: '#d8b4fe',
  },
  {
    id: 20,
    title: 'Growing with Grace',
    category: 'Turning 15',
    message: 'Watching the thoughtful young woman you are becoming is truly inspiring — poise, wit, and heart in balance.',
    accent: '#fb7185',
  },
  {
    id: 21,
    title: 'Dancing Through the Year',
    category: 'Turning 15',
    message: 'May your fifteenth year feel like your favorite melody playing under strings of warm fairy lights.',
    accent: '#fdba74',
  },
  {
    id: 22,
    title: 'True Friends by Your Side',
    category: 'Turning 15',
    message: 'May your circle stay filled with laughter, honesty, and companions who cheer for your dreams.',
    accent: '#5eead4',
  },
  {
    id: 23,
    title: 'Fifteen Candles, One Magic Year',
    category: 'Turning 15',
    message: 'May every single wish you made upon your fifteen candles find its gentle way home to you.',
    accent: '#fef08a',
  },

  // From Arhan (7)
  {
    id: 24,
    title: 'Crafted Just for You',
    category: 'From Arhan',
    message: 'I wanted your 15th birthday to feel like opening a secret garden made only for you, Simran — Arhan.',
    accent: '#f472b6',
  },
  {
    id: 25,
    title: 'Thank You for Being You',
    category: 'From Arhan',
    message: 'Thank you for every warm conversation, every bright smile, and the kindness you naturally share — Arhan.',
    accent: '#fde68a',
  },
  {
    id: 26,
    title: 'Keep Your Head High',
    category: 'From Arhan',
    message: 'No matter what challenges arise this year, know that someone is always cheering proudly for your happiness — Arhan.',
    accent: '#c084fc',
  },
  {
    id: 27,
    title: 'May You Always Feel Celebrated',
    category: 'From Arhan',
    message: 'Not only today, on your birthday, but every single day ahead — you deserve moments that make you feel special — Arhan.',
    accent: '#fb7185',
  },
  {
    id: 28,
    title: 'To Many Brighter Years',
    category: 'From Arhan',
    message: 'May every birthday from fifteen onward be even sweeter, kinder, and fuller of blessings than the last — Arhan.',
    accent: '#fdba74',
  },
  {
    id: 29,
    title: 'Always Wishing You Well',
    category: 'From Arhan',
    message: 'If I could wrap up peace, confidence, and starlight inside a single ribbon, I would hand it right to you — Arhan.',
    accent: '#d8b4fe',
  },
  {
    id: 30,
    title: 'Happy 15th, Simran Khatoon',
    category: 'From Arhan',
    message: 'Here is to the magic of turning fifteen and to the radiant future glowing right ahead of you. With love — Arhan.',
    accent: '#fef08a',
  },
];
