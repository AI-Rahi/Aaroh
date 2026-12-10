export interface RouteStop {
  id: string;
  label: string;
  caption: string;
  cx: number;
  cy: number;
  color: string;
  delay: string;
}

export interface SignatureExperience {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  soundType?: 'bowl' | 'kamaicha';
  soundLabel?: string;
}

export interface DayTimelineItem {
  time: string;
  title: string;
  description: string;
  isEvening?: boolean;
}

export interface DayTimelineTab {
  id: string;
  tabLabel: string;
  stay: string;
  meals: string;
  chapter: string;
  items: DayTimelineItem[];
}

export interface HeritageSpotlightItem {
  id: string;
  badge: string;
  meta: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  imageFirst: boolean;
}

export const HERO_IMAGE =
  '/src/assets/images/jaisalmer_desert_hero_1796901194640.jpg';

export const ROUTE_SCROLL_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrDqcpCNEX-fspipFh4whsw2OT4cDLRg4xTXUtiTcF3gxHMvXTKDW0itTSxPilrA8c2rfBQqKrauED3mJSEv2xxlZedLvZ6-5eaUel_GspAGKLdrduCbuDAEG_f0-OQge31y2KkJCOzkmwGOznF-xfiyySo3dDfC1yM7w7Oeh2nDtgjDfaotCMvNxH_A2mE1cup5hKTeszVKNrziwlnrrALhJTKnUJV3QNh4-b6h_GyWx8_lNZhXLxGqfS_0FX-eLw';

export const IMAGES = {
  rethSnaanCard:
    'https://lh3.googleusercontent.com/aida/ALJJyrBa-XNSpfr3FvQCuLM7EPPWMFjroPqXQ9XsgI6dTSW_P4c240CPJNyudUqOxOFwFREIdBIjRXEA6PtJIezo0rmHXdEPI3H5UDn4h9-gGxzgOA1Bqe0kHx1VQvoBgAbrMcXfdsxAF9seYshjNCCgsJq-4CNXd3_KEel0hz9BFBtIetsDjrnqEMs2IGy8ldoljRRY-Fuz9CLCFAA47sL0Bfjxo4REUnYr9xkCUp6Gp20YysnnqnEu',
  manganiyarInstruments:
    'https://lh3.googleusercontent.com/aida/ALJJyrAsZ4L1FWHhgB6vd9_MTygYI8wak0Ds3gK0dezBiAImJ8Xlb0UYMKuTgFlNOl-Yp4huffz1B3CmBTvIAEyVFBnGAC11mQrxq8xLst_1CmgY-pf7YvABLyhy3vV2559-2ScJrNl8bYLDRCV-mEmotE74zYrcZiH3o9LbZM5e87OjG-Z6vmfMpJt99dQX1bvslhGunStTWwFKFL_DV9nWch9uXP6seozDyLQBk63i_zunQJPbuMKPF2YpRWoAHpaFixF73KPD',
  bhavaiDance:
    'https://lh3.googleusercontent.com/aida/ALJJyrDxEwh9yNTvHEYAmOJlWZ9Cxhwc0-lNSepnX3m1oNv2YlpcWWU-Xrpb-nDKgfBLWXRjffoek44jhpz5DPHaZHKbRAOAkNOA79IJAAiXfOGpA5IAK1foWpc_ri9PsNO36ZXdHw32QUd6i7Oh3LOkou67Dr1E-MjYf6nYjVXFyTCeUyRb4kNr1wT7ZwTXjPKhTaGN796WzFcGKPtZPvI4Mr66yhyPA2F5wd9orkjAWnRpopotvPR4pX4G2woHLw',
  dinnerOnDunes:
    'https://lh3.googleusercontent.com/aida/ALJJyrAD8JYw0nDquHTbaCkcHNpNHycQYdC-OgGlxaBG81NAhvVZLRDZfX0q3X3Vzq3IgHTSobfrGctZoFfSr4qxG2GrmLTAx8R01tAhTK2Aoty9A6W_8ANJpdt79hNmrSajc4qQGHKq1iBkgqTdXiMZCWuMSpG9-Fu-BArf8eAeVS9I9_DchS4gGrdt3N-ixgldckaj674YPT9kWllO0_TpBtKoRVVfz9W5bzJ9YL1nbyHQJUslIdSoJkC1',
  rethSnaanBowls:
    'https://lh3.googleusercontent.com/aida/ALJJyrD0KXzhxVe0YiXqjkTk4DGsiWiZLrDRNftQb_tL9FhGtOwvX02pQMR5g_XXHZMWdjm1umQfKWmR_4YhcgH1IqJRijWKeyp0Z4xJcTGpquj4dPnehLcu6rFnaH2YmrjFLf-VjgczVSfr9KN-T6BppRuMqRzMHllwxhYHAQ4S29B_Tqu7TVEL41W9OXleaiRvgOeumdJerZMguNKcPc_gf4WUHL2N5-azzAS11p6NU2B2IdR6oRxjaM1SUHWk6Q',
  bhavaiStargazing:
    'https://lh3.googleusercontent.com/aida/ALJJyrD9RZ_ya8Q4RIp88Zfk3HoWmvusaaRVLnlIxWbdag4PUr5TanZbBat1vQyppQHpJV7mkQepKPK7RWRZ7_srAv237HdQBN9r7R8t6bNW_gnj3j9PRdomYqmngWssVhT_leQCaAkB74D9bs47mjclNFXjVoNwjSpMo2uIEdtfqgs3h9colbzAkHcbq46wdNsD5Oad0G1_zH_4YCJzv2thozx0VF5ca7vwiAL2vp8CDiu9EgpEMCQjyAoVX1hqkUCe7Q',
  camelSunrise:
    'https://lh3.googleusercontent.com/aida/ALJJyrCsPccWLtVhv85WXb8bI2e3EVJSu5Z2jouZ89XDY3E48kd3F6Mz_6lF2U3ZJ4efcxpnIfKoebR5a8MLlPtVtZI8Vli6e8VxtHJ4IYBSKOqKl0Q6CJ78_ybFNqGoUQ0LSnT_kHurfEC2rC7uu2BT_kgIzCO1Vn4GCBHXi3g1yNEdeLZOH7MxxejN7FhegUAP3rPiB1uOMwX_Qo4eELWP4KPW-aD0al7NTKMqAktGiSMGlHDWPPxC3g2PWcB5',
  jeepSafari:
    'https://lh3.googleusercontent.com/aida/ALJJyrA-KuhhadZTMTwHVAYoUydFqTHxWYo27BmCpDM61T65xg5cz-Cts_2qlhxBLr0Q3tc4Xk2u_ZBu2bxOeTwgx8iKQlSrCroy5SrfhkpLKHD7AR1oUwe-E4pwFTNeDuhjctuj4BRbiI2F4MOd6qLij1tY91BfoJihuKaorL_iV0nhb7br952jxgezZaSyyWh2w0KQ2_gecxcFhzQV6hHfwB9ih9gmurlBmWC9e3dz7r28feocz9lcW5664gY',
  desertCampStargazing:
    'https://lh3.googleusercontent.com/aida/ALJJyrBq-bdNa-Mf1Lx6vaXzC3wEIxukriSxNE9p2DV4ENOMBQljfz_7NOJrJ-MDIOb7r34hBO41Gchh29ablla3Qvl39JUrxw8L_bQrk-FXKQqHMOds2pwWxdZi5jtzQJl0PTcosbvOaLgvv_WqyK4UjvpJrFpDboW0rW5IZmkguSYC72ejQv7saZAG_-gTMvZIkhkWtFVMm3AaAO4KtA19j2Sokv2c47mmRvgfZadOK0gr7s2BeMP_lMpHyFdWJzJ5xg',
  sonarQila:
    'https://lh3.googleusercontent.com/aida/ALJJyrARqtpjzhpOu370kLG2BFO5G3Z5XXuxDqIebkdgSn6AgFQBYLdgGeOE7KmJ-onKek5eIuy-kddY_HYrzHx6LBfQdnlJWYSa6SAXH47ub7ymZ4SF7zoSI7PTteQV_UcRKmOTM1CIvR8YVm1Nt3vRlBnO-wYF2W5nMQRyKccxKzUlrBmL7om1LUYChW33-qj3PZ257o_HSQ-GQTELku0xn1QpmVjS3gFjoBpa6qXFA4IAKuVANYoG2GG3zB_quOY',
  patwonHaveli:
    'https://lh3.googleusercontent.com/aida/ALJJyrCG5GQEYQ9KHTGtLhdPoXrbGSqPyJzUuwoGoCaRJd0b9cET8ryrXFPlynSB5qaEk6w6Vy3SNy4-oPKF9HBRjgrlxFgIW1T5uAUOJ7eWiUyJMrdmxQspPg0-lPQJbBLeVJr-sDN1XX5GaILdKqZwoCSMhlqjTX4oDlI4c4sraRcmMYTcT7kivL9bwS29jB3GM_qGIFnnkzl5rWgx53ijZhrPCLTdDdVPQBux88mkf3Vgrqpo0JbMjiCM2_qRyDaQ',
  kanoiVillage:
    'https://lh3.googleusercontent.com/aida/ALJJyrAiefgTLrKrVS69NPhybKxXdPwF8ZSu25kGsARFtUb7nixAhAoU7V8-z4dYWvDoAyzMuV4hXhDqX8IzV09uNYMJyDQbpvkCqtNe3fuKHHbGP8O0tCRGobRpG5m9RG-ZZRsh9w71kMdt5lp0dtDmGSk1JpAF-uwWjEk2aMSfasATocFdrexUEAF1ZMeJbn03E3JnlZeknh8NbUW9W0tHR0RWiXzsa6HGouXrxk51nFUx1QbIYFvkEvMr4iIfOSDcodA',
  caravanFood:
    'https://lh3.googleusercontent.com/aida/ALJJyrDn0bD2OC3DFQ2UfrU-lfNpRSYDajMifKkYOYE8-yJV-_IjiLzT9QxAapG4KKL6-VSTxKStn4jFDj3Etubwf3r9fWpP9gK8LJu2OrwlTMzm6C6aDK1g2ynNajDHBUNmwNgESBFyf5MDFGPklsT2c5MLdDaN6Aw6XBzt5kWgej5FTEBqmmIPVhq9gfJ9Sx5yHHBtLKrbd5nV8xoKCX4005Y2ltnDrIPxmWXaFDEI-bhaTAER_FyqTgGv7yqbxHpEsA',
};

export const ROUTE_STOPS: RouteStop[] = [
  {
    id: 'jaisalmer',
    label: 'Jaisalmer',
    caption: 'Jaisalmer · 11:00 Pickup',
    cx: 108,
    cy: 134,
    color: '#753E0B',
    delay: '0s',
  },
  {
    id: 'sam-dunes',
    label: 'Sam Dunes',
    caption: 'Sam Dunes · Two Nights',
    cx: 198,
    cy: 130,
    color: '#753E0B',
    delay: '0.6s',
  },
  {
    id: 'kanoi',
    label: 'Kanoi',
    caption: 'Kanoi · Village Walk',
    cx: 114,
    cy: 268,
    color: '#134D64',
    delay: '1.2s',
  },
  {
    id: 'sonar-qila',
    label: 'Sonar Qila',
    caption: 'Sonar Qila · 18:30 Drop',
    cx: 212,
    cy: 272,
    color: '#753E0B',
    delay: '1.8s',
  },
];

export interface ShapeJourneyStop {
  id: string;
  label: string;
  timeNote: string;
  detail: string;
  x: number;
  y: number;
  threshold: number;
}

export interface HeldForYouItem {
  numeral: string;
  title: string;
  description: string;
  soundType?: 'bowl' | 'kamaicha';
  soundLabel?: string;
}

export interface EveningBeat {
  id: string;
  time: string;
  verb: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  atmosphereBg: string;
  atmosphereGlow: string;
  isDarkShift?: boolean;
  soundType?: 'bowl' | 'kamaicha';
  soundLabel?: string;
}

export const SHAPE_OF_JOURNEY_STOPS: ShapeJourneyStop[] = [
  {
    id: 'pickup',
    label: 'Pickup, Jaisalmer',
    timeNote: 'Day 01 · 11:00',
    detail: 'Meet us in the golden city and leave the fort walls behind before noon.',
    x: 90,
    y: 165,
    threshold: 0.03,
  },
  {
    id: 'camp',
    label: 'Desert camp, the dunes',
    timeNote: 'Days 01–02 · Two Nights',
    detail: 'Unpack once beside the Sam dunes for Reth Snan, camel dawn, and lantern nights.',
    x: 315,
    y: 86,
    threshold: 0.27,
  },
  {
    id: 'kanoi',
    label: 'Kanoi village',
    timeNote: 'Day 03 · 10:00',
    detail: 'Walk through mud-plastered desert courtyards and rainwater catchments with local hosts.',
    x: 560,
    y: 168,
    threshold: 0.52,
  },
  {
    id: 'sonar-qila',
    label: 'Sonar Qila',
    timeNote: 'Day 03 · 12:30',
    detail: 'Enter India’s largest living fort and trace the carved jharokhas of Patwon ki Haveli.',
    x: 795,
    y: 90,
    threshold: 0.77,
  },
  {
    id: 'food-trail',
    label: 'Old city & food trail',
    timeNote: 'Day 03 · 16:00–18:30',
    detail: 'Finish with crisp pyaaz kachoris, saffron lassi, and ghotua laddoos before city drop.',
    x: 1030,
    y: 158,
    threshold: 0.96,
  },
];

export const HELD_FOR_YOU: HeldForYouItem[] = [
  {
    numeral: 'I',
    title: 'Reth Snan & singing bowls at dusk',
    description:
      'lying back in sun-warmed sand before resting on woven mats as brass singing bowls slow the evening down.',
    soundType: 'bowl',
    soundLabel: 'Hear Singing Bowl',
  },
  {
    numeral: 'II',
    title: 'Manganiyar music & the Milky Way',
    description:
      'live Bhavai dance and folk instruments around the fire, then telescopes carried onto a dark ridge far from city glow.',
    soundType: 'kamaicha',
    soundLabel: 'Hear Folk Rhythm',
  },
  {
    numeral: 'III',
    title: 'Kanoi village & living Sonar Qila',
    description:
      'walking through a desert household in Kanoi before entering India’s largest living fort, home to 4,000 residents.',
  },
];

export const EVENING_CARRIES_BEATS: EveningBeat[] = [
  {
    id: 'reth-snan',
    time: '16:30',
    verb: 'Sink',
    title: 'Reth Snan',
    description:
      'Warm sand holds the day’s heat. You lie back for the traditional desert sand bath as the late-afternoon glare softens across quiet ridges.',
    image: IMAGES.rethSnaanCard,
    alt: 'Traveller resting in warm Thar desert sand for the traditional Reth Snan sand bath',
    atmosphereBg: 'bg-[#EFE0C9]',
    atmosphereGlow:
      'radial-gradient(ellipse 75% 55% at 18% 20%, rgba(148, 84, 24, 0.14), transparent 72%)',
  },
  {
    id: 'sound-bathing',
    time: '18:00',
    verb: 'Breathe',
    title: 'Sound Bathing',
    description:
      'Rest on woven mats as singing bowls and warm acoustic strings resonate through twilight, slowing your breath to the rhythm of the Thar.',
    image: IMAGES.manganiyarInstruments,
    alt: 'Traditional carved Rajasthani kamaicha and khartal beside a glowing brass lantern on a woven carpet',
    atmosphereBg: 'bg-[#EBCEAA]',
    atmosphereGlow:
      'radial-gradient(ellipse 75% 55% at 42% 20%, rgba(180, 98, 28, 0.18), transparent 72%)',
    soundType: 'bowl',
    soundLabel: 'Hear Singing Bowl',
  },
  {
    id: 'bhavai-folk',
    time: '19:00',
    verb: 'Listen',
    title: 'Bhavai & Folk Dance',
    description:
      'Live desert instruments and Bhavai dancers balancing brass pots by firelight, followed by dinner under the open sky.',
    image: IMAGES.bhavaiDance,
    alt: 'Rajasthani Bhavai folk dancer balancing brass pots by firelight in Jaisalmer',
    atmosphereBg: 'bg-[#E6C39A]',
    atmosphereGlow:
      'radial-gradient(ellipse 75% 55% at 65% 20%, rgba(148, 66, 18, 0.2), transparent 72%)',
    soundType: 'kamaicha',
    soundLabel: 'Hear Folk Rhythm',
  },
  {
    id: 'milky-way-ridge',
    time: '21:30',
    verb: 'Look Up',
    title: 'Milky Way Ridge',
    description:
      'Telescopes set up on the dark dunes far from town glow to trace planets, constellations, and deep starlight.',
    image: IMAGES.desertCampStargazing,
    alt: 'Lantern-lit desert camp and brass telescope beneath the Thar Milky Way',
    atmosphereBg: 'bg-[#DFCBB0]',
    atmosphereGlow:
      'radial-gradient(ellipse 75% 55% at 85% 20%, rgba(19, 77, 100, 0.2), transparent 72%)',
    isDarkShift: true,
  },
];

export const SIGNATURE_EXPERIENCES: SignatureExperience[] = [
  {
    id: 'reth-snan',
    title: 'Reth Snan',
    subtitle: 'A sand bath like no other',
    image: IMAGES.rethSnaanCard,
    alt: 'Traveller resting in warm Thar desert sand for the traditional Reth Snan sand bath',
  },
  {
    id: 'sound-bathing',
    title: 'Sound Bathing',
    subtitle: 'Find your inner rhythm',
    image: IMAGES.manganiyarInstruments,
    alt: 'Traditional Rajasthani kamaicha and brass singing bowls',
    soundType: 'bowl',
    soundLabel: 'Hear Singing Bowl',
  },
  {
    id: 'bhavai-dance',
    title: 'Bhavai & Folk Dance',
    subtitle: 'A dance of devotion',
    image: IMAGES.bhavaiDance,
    alt: 'Rajasthani Bhavai folk dancer balancing brass pots by firelight in Jaisalmer',
    soundType: 'kamaicha',
    soundLabel: 'Hear Folk Rhythm',
  },
  {
    id: 'dinner-dunes',
    title: 'Dinner on the Dunes',
    subtitle: 'Under a thousand stars',
    image: IMAGES.dinnerOnDunes,
    alt: 'Lantern-lit dinner table on the Thar dunes under the Milky Way',
  },
];

export const DAY_TABS: DayTimelineTab[] = [
  {
    id: 'day-1',
    tabLabel: 'Day 01 · Into the Desert',
    stay: 'Desert Camp',
    meals: 'Lunch · High Tea · Dinner',
    chapter: 'Toward the Desert',
    items: [
      {
        time: '11:00',
        title: 'Pickup from Jaisalmer',
        description: 'We meet you in Jaisalmer and drive out toward the quiet dunes.',
      },
      {
        time: '12:30',
        title: 'Check in, Lunch & Rest',
        description:
          'Settle into your tent, share a Rajasthani vegetarian lunch at 13:30, and rest through the warmest hours.',
      },
      {
        time: '16:30',
        title: 'Sound Bath + Reth Snan',
        description:
          'Lie back in sun-warmed sand for the Reth Snan, then rest on mats while singing bowls and desert instruments play.',
      },
      {
        time: '18:00',
        title: 'High Tea, Bhavai & Dinner',
        description:
          'Chai at sunset, a live Bhavai folk performance at 19:00, and dinner under the open sky at 20:00.',
      },
      {
        time: '21:30',
        title: 'Stargazing on the Dunes',
        description:
          'Telescopes set up on the sand, far from city lights, to look at the stars and the Milky Way before bed.',
        isEvening: true,
      },
    ],
  },
  {
    id: 'day-2',
    tabLabel: 'Day 02 · A Day on the Dunes',
    stay: 'Desert Camp (Night 2)',
    meals: 'All Meals + High Tea',
    chapter: 'A Day on the Dunes',
    items: [
      {
        time: '06:30',
        title: 'Camel Safari + Dune Yoga',
        description:
          'Ride out on camels at first light to a quiet crest for sunrise yoga, returning for breakfast at 08:30.',
      },
      {
        time: '10:00',
        title: 'Family Games, Lunch & Rest',
        description:
          'Dune cricket, tug of war, and traditional games on cool sand, followed by lunch at 13:00 and a slow afternoon rest.',
      },
      {
        time: '16:00',
        title: '4x4 Jeep Safari & High Tea',
        description:
          'A 4x4 drive over the high crests of the Thar, returning for sunset chai and snacks at 17:30.',
      },
      {
        time: '19:30',
        title: 'Dinner on the Dunes',
        description:
          'A table laid out on the sand and lit with lanterns, with Rajasthani dishes served under the stars.',
        isEvening: true,
      },
    ],
  },
  {
    id: 'day-3',
    tabLabel: 'Day 03 · Back to the City',
    stay: 'Ends in Jaisalmer',
    meals: 'Breakfast · Food Trail',
    chapter: 'Toward the Golden City',
    items: [
      {
        time: '08:30',
        title: 'Breakfast & Kanoi Village',
        description:
          'A final breakfast at camp before walking through Kanoi village at 10:00 to see how desert families live and work.',
      },
      {
        time: '12:30',
        title: 'Jaisalmer Fort (Sonar Qila)',
        description:
          'Enter India’s largest living fort, where 4,000 people still reside among yellow sandstone homes and temples.',
      },
      {
        time: '14:30',
        title: 'Patwon ki Haveli',
        description:
          'Explore five merchant havelis renowned for finely carved sandstone facades, jharokhas, and painted interiors.',
      },
      {
        time: '16:00',
        title: 'Old City Food Trail & Drop',
        description:
          'Taste kachoris, makhaniya lassi, and ghotua laddoos through the old lanes before an 18:30 drop in the city centre.',
      },
    ],
  },
];

export const HERITAGE_SPOTLIGHTS: HeritageSpotlightItem[] = [
  {
    id: 'sonar-qila',
    badge: '1156 AD',
    meta: 'Trikuta Hill · Living Fort',
    title: 'Sonar Qila — The Golden Fort',
    description:
      'Rawal Jaisal raised these ramparts from golden Jurassic limestone that catches the late-afternoon sun and glows like honey. Nearly 4,000 residents still call its winding sandstone lanes home, living beside centuries-old carved Jain temples and open-air courtyards.',
    image: IMAGES.sonarQila,
    alt: 'Golden Jurassic limestone ramparts and carved lanes of Sonar Qila in Jaisalmer',
    imageFirst: true,
  },
  {
    id: 'patwon-haveli',
    badge: '1805–1860',
    meta: 'Old City · Sandstone Craft',
    title: 'Patwon ki Haveli & Jharokhas',
    description:
      'Five interconnected merchant mansions built by the Patwa brothers along the Silk Road caravan route. Their overhanging jharokha balconies were carved as stone lace — cooling desert winds as they pass through and softening the fierce Thar glare inside.',
    image: IMAGES.patwonHaveli,
    alt: 'Intricately carved golden sandstone jharokha balconies of Patwon ki Haveli in Jaisalmer',
    imageFirst: false,
  },
  {
    id: 'kanoi-village',
    badge: 'Kanoi',
    meta: 'Sam Dunes · Desert Wisdom',
    title: 'Mud-Plastered Courtyards & Living Thar',
    description:
      'Beside the sweeping dunes, Kanoi preserves quiet desert architecture — cool mud-plastered walls, ingenious rainwater catchments, and slow-simmered millet kitchens that show how families have lived in harmony with arid sands for generations.',
    image: IMAGES.kanoiVillage,
    alt: 'Mud-plastered desert courtyard in Kanoi village with traditional white mandana motifs',
    imageFirst: true,
  },
  {
    id: 'caravan-kitchens',
    badge: 'Ghotua',
    meta: 'Old City · Caravan Kitchens',
    title: 'Laddoo, Kachori & Spice-Route Lanes',
    description:
      'Born from traders who needed rich, sustaining fare after weeks across the dunes: crisp, flaky pyaaz kachoris, saffron-scented makhaniya lassi, and Jaisalmer’s signature slow-roasted ghotua laddoos still made in the same old-city lanes.',
    image: IMAGES.caravanFood,
    alt: 'Traditional Jaisalmer ghotua laddoos, pyaaz kachoris, and saffron makhaniya lassi in an earthen kulhad',
    imageFirst: false,
  },
];
