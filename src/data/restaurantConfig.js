/**
 * Centralized configuration for Zarvera Restaurant (Tarkeshwar, West Bengal).
 * Edit business details, brand palette, promo banner, ambience cards,
 * Google Reviews, and menu dishes here for effortless customization.
 */

// Compressed external image URLs (Firebase / Vercel bandwidth safe)
const CATEGORY_IMAGES = {
  'Starters & Tandoor':
    'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=60&w=600',
  'Main Course':
    'https://images.unsplash.com/photo-1728910156510-77488f19b152?auto=format&fit=crop&q=60&w=600',
  'Biryani & Rice':
    'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=60&w=600',
  'Indian Breads':
    'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=60&w=600',
  'Chinese & Noodles':
    'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=60&w=600',
  'Desserts & Mocktails':
    'https://images.unsplash.com/photo-1583192396700-1b69002b6eb4?auto=format&fit=crop&q=60&w=600',
}

export function getDefaultDishImage(category) {
  return CATEGORY_IMAGES[category] || CATEGORY_IMAGES['Main Course']
}

const withBase = (path) => {
  const prefix =
    typeof window !== 'undefined' &&
    window.location.hostname.endsWith('github.io')
      ? '/D2/'
      : '/'
  return `${prefix}${String(path).replace(/^\//, '')}`
}

export const restaurantConfig = {
  business: {
    name: 'Zarvera Restaurant',
    subtitle: 'Fine Family Dining • Tarkeshwar',
    tagline: 'Fine Family Dining • Tarkeshwar',
    city: 'Tarkeshwar',
    logoUrl: withBase('zarvera-mark.svg'),
    address: '1st Floor, New Busstand, Saradapally, Tarkeshwar, West Bengal 712410',
    fullAddress:
      '1st Floor, New Busstand, Saradapally, Tarkeshwar, West Bengal 712410',
    landmark: '1st Floor, New Busstand, Saradapally',
    phoneDisplay: '093399 54211',
    phoneFormatted: '+91 93399 54211',
    whatsappNumber: '919339954211',
    whatsappDefaultMessage:
      "Hi Zarvera Restaurant! 🍽️ I'd like to place an order or reserve a table.",
    hours: 'Open Daily • 11:30 AM – 11:00 PM',
    priceRangeNote: '₹200–1,000 per person • Dine-In & Home Delivery',
    mapsQuery:
      'Zarvera Restaurant, 1st Floor, New Busstand, Saradapally, Tarkeshwar, West Bengal 712410',
    mapsExternalUrl:
      'https://www.google.com/maps/search/?api=1&query=Zarvera+Restaurant+New+Busstand+Saradapally+Tarkeshwar+West+Bengal',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Zarvera%20Restaurant%2C%20Saradapally%2C%20Tarkeshwar%2C%20West%20Bengal&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },

  brandColors: {
    primaryBg: '#FBF8F3', // Warm Ivory
    secondarySurface: '#F3ECE1', // Soft Linen
    primaryText: '#1F1A17', // Deep Espresso
    mutedText: '#5E544E', // Warm Umber
    primaryAccent: '#8E2929', // Rich Burgundy / Terracotta
    secondaryAccent: '#C48B28', // Warm Antique Gold
    vegGreen: '#2F7D4E',
    nonVegRed: '#A62626',
    dark: {
      primaryBg: '#171311',
      secondarySurface: '#221C19',
      primaryText: '#F6EFE6',
      mutedText: '#B8ABA0',
      border: '#352C27',
    },
  },

  specialOffer: {
    enabled: true,
    badge: "Chef's Feast",
    text: 'Complimentary Gulab Jamun on family orders above ₹999 — Dine-In & Delivery!',
    itemName: "Chef's Feast (Complimentary Gulab Jamun)",
    price: 0,
  },

  hero: {
    trustBadge: '4.6 ★ on Google (235+ Reviews) • Open Daily till 11 PM',
    headline: 'Tarkeshwar’s Warmest Family Dining Experience.',
    subheadline:
      'Authentic Indian curries, smoky tandoor platters, aromatic biryani & Indo-Chinese favorites—crafted fresh daily.',
    floatingBadge: 'Tandoor & Royal Curries',
    floatingBadgeSub: 'Freshly prepared for family dining',
    image:
      'https://images.unsplash.com/photo-1728910156510-77488f19b152?auto=format&fit=crop&q=60&w=600',
    imageAlt:
      'Warm Indian family dining feast at Zarvera Restaurant with rich curries, naan, and tandoor dishes',
    quickPerks: [
      '₹200–1,000 per person',
      'Cozy Velvet Booth Seating',
      'Dine-In & Home Delivery',
    ],
  },

  menuCategories: [
    'Starters & Tandoor',
    'Main Course',
    'Biryani & Rice',
    'Indian Breads',
    'Chinese & Noodles',
    'Desserts & Mocktails',
  ],

  menuItems: [
    // Starters & Tandoor
    {
      id: 'st-paneer-tikka',
      category: 'Starters & Tandoor',
      name: 'Paneer Tikka',
      description:
        'Char-grilled cottage cheese cubes marinated in hung curd, Kashmiri chili, and aromatic garam masala.',
      price: 220,
      isVeg: true,
      isTrending: true,
      tag: "Chef's Pick",
      image: CATEGORY_IMAGES['Starters & Tandoor'],
    },
    {
      id: 'st-chicken-reshmi-kebab',
      category: 'Starters & Tandoor',
      name: 'Chicken Reshmi Kebab',
      description:
        'Silky tender boneless chicken skewers marinated with cashew paste, fresh cream, and roasted spices.',
      price: 280,
      isVeg: false,
      isTrending: true,
      tag: 'Bestseller',
      image: CATEGORY_IMAGES['Starters & Tandoor'],
    },
    {
      id: 'st-crispy-chilli-baby-corn',
      category: 'Starters & Tandoor',
      name: 'Crispy Chilli Baby Corn',
      description:
        'Golden batter-fried baby corn wok-tossed with bell peppers, spring onions, and tangy garlic-chili glaze.',
      price: 190,
      isVeg: true,
      isTrending: false,
      image: CATEGORY_IMAGES['Starters & Tandoor'],
    },
    {
      id: 'st-tandoori-chicken',
      category: 'Starters & Tandoor',
      name: 'Smoky Tandoori Chicken (Half)',
      description:
        'Classic bone-in chicken slow-roasted in our clay tandoor, brushed with butter and served with mint chutney.',
      price: 290,
      isVeg: false,
      isTrending: false,
      tag: 'Smoky',
      image: CATEGORY_IMAGES['Starters & Tandoor'],
    },

    // Main Course
    {
      id: 'mc-paneer-butter-masala',
      category: 'Main Course',
      name: 'Paneer Butter Masala',
      description:
        'Soft paneer cubes simmered in a velvety tomato-cashew gravy finished with butter and kasuri methi.',
      price: 240,
      isVeg: true,
      isTrending: true,
      tag: 'Family Fav',
      image: CATEGORY_IMAGES['Main Course'],
    },
    {
      id: 'mc-chicken-kosha',
      category: 'Main Course',
      name: 'Chicken Kosha',
      description:
        'Slow-braised Bengali-style spiced chicken cooked in caramelized onions, ginger, and rich dark masala.',
      price: 270,
      isVeg: false,
      isTrending: true,
      tag: 'Signature',
      image: CATEGORY_IMAGES['Main Course'],
    },
    {
      id: 'mc-mutton-rogan-josh',
      category: 'Main Course',
      name: 'Mutton Rogan Josh',
      description:
        'Succulent mutton cuts slow-cooked with Kashmiri spices, saffron warmth, and fragrant whole aromatics.',
      price: 360,
      isVeg: false,
      isTrending: false,
      tag: 'Royal Curry',
      image: CATEGORY_IMAGES['Main Course'],
    },
    {
      id: 'mc-dal-makhani',
      category: 'Main Course',
      name: 'Slow-Simmered Dal Makhani',
      description:
        'Whole black lentils cooked overnight with vine-ripened tomatoes, ginger juliennes, and velvety cream.',
      price: 190,
      isVeg: true,
      isTrending: false,
      image: CATEGORY_IMAGES['Main Course'],
    },

    // Biryani & Rice
    {
      id: 'br-chicken-dum-biryani',
      category: 'Biryani & Rice',
      name: 'Chicken Dum Biryani',
      description:
        'Fragrant long-grain basmati rice layered with spiced chicken, golden potato, saffron milk, and kewra aroma.',
      price: 240,
      isVeg: false,
      isTrending: true,
      tag: 'Bestseller',
      image: CATEGORY_IMAGES['Biryani & Rice'],
    },
    {
      id: 'br-mutton-dum-biryani',
      category: 'Biryani & Rice',
      name: 'Mutton Dum Biryani',
      description:
        'Melt-in-the-mouth mutton sealed and slow-steamed with aromatic Kolkata-style basmati rice & spices.',
      price: 320,
      isVeg: false,
      isTrending: true,
      tag: 'Must Try',
      image: CATEGORY_IMAGES['Biryani & Rice'],
    },
    {
      id: 'br-veg-pulao',
      category: 'Biryani & Rice',
      name: 'Veg Pulao',
      description:
        'Aromatic ghee-tossed basmati rice studded with garden vegetables, toasted cashews, and mild whole spices.',
      price: 160,
      isVeg: true,
      isTrending: false,
      image: CATEGORY_IMAGES['Biryani & Rice'],
    },

    // Indian Breads
    {
      id: 'ib-butter-naan',
      category: 'Indian Breads',
      name: 'Butter Naan',
      description:
        'Pillow-soft leavened flatbread baked crisp on the clay tandoor walls and brushed generously with butter.',
      price: 55,
      isVeg: true,
      isTrending: false,
      image: CATEGORY_IMAGES['Indian Breads'],
    },
    {
      id: 'ib-garlic-naan',
      category: 'Indian Breads',
      name: 'Garlic Naan',
      description:
        'Tandoor-baked naan topped with roasted minced garlic, fresh coriander leaves, and melted butter.',
      price: 70,
      isVeg: true,
      isTrending: false,
      tag: 'Popular',
      image: CATEGORY_IMAGES['Indian Breads'],
    },
    {
      id: 'ib-tandoori-roti',
      category: 'Indian Breads',
      name: 'Tandoori Roti',
      description:
        'Wholesome whole-wheat flatbread roasted fresh in the tandoor for a light smoky char.',
      price: 30,
      isVeg: true,
      isTrending: false,
      image: CATEGORY_IMAGES['Indian Breads'],
    },

    // Chinese & Noodles
    {
      id: 'cn-chilli-chicken-dry',
      category: 'Chinese & Noodles',
      name: 'Chilli Chicken Dry',
      description:
        'Crispy chicken morsels tossed on high flame with green chilies, crunchy capsicum, soy, and garlic.',
      price: 240,
      isVeg: false,
      isTrending: false,
      tag: 'Indo-Chinese Fav',
      image: CATEGORY_IMAGES['Chinese & Noodles'],
    },
    {
      id: 'cn-mixed-hakka-noodles',
      category: 'Chinese & Noodles',
      name: 'Mixed Hakka Noodles',
      description:
        'Wok-tossed Kolkata-style Hakka noodles loaded with shredded chicken, egg, prawns, and crisp veggies.',
      price: 210,
      isVeg: false,
      isTrending: false,
      image: CATEGORY_IMAGES['Chinese & Noodles'],
    },

    // Desserts & Mocktails
    {
      id: 'dm-virgin-mint-mojito',
      category: 'Desserts & Mocktails',
      name: 'Virgin Mint Mojito',
      description:
        'Chilled sparkling cooler muddled with fresh garden mint leaves, zesty lime, and crushed ice.',
      price: 120,
      isVeg: true,
      isTrending: false,
      image: CATEGORY_IMAGES['Desserts & Mocktails'],
    },
    {
      id: 'dm-gulab-jamun-ice-cream',
      category: 'Desserts & Mocktails',
      name: 'Gulab Jamun with Ice Cream',
      description:
        'Warm cardamom-scented khoya gulab jamuns paired with a creamy scoop of vanilla bean ice cream.',
      price: 110,
      isVeg: true,
      isTrending: false,
      tag: 'Sweet Finale',
      image: CATEGORY_IMAGES['Desserts & Mocktails'],
    },
  ],

  vibeCards: [
    {
      id: 'vibe-interiors',
      tag: 'Warm Dining Hall',
      title: 'Velvet Booths & Brass Lighting',
      description:
        'Plush upholstered booths, rich dark wood tables, and soft warm lighting crafted for relaxed family dinners.',
      image:
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=60&w=600',
    },
    {
      id: 'vibe-hangouts',
      tag: 'Multi-Cuisine Feasts',
      title: 'Tandoor, Curries & Dum Biryani',
      description:
        'From smoky kebabs and Bengali Chicken Kosha to Kolkata-style Dum Biryani and wok-tossed Indo-Chinese classics.',
      image:
        'https://images.unsplash.com/photo-1728910156510-77488f19b152?auto=format&fit=crop&q=60&w=600',
    },
    {
      id: 'vibe-events',
      tag: 'Family Celebrations',
      title: 'Birthdays & Anniversaries',
      description:
        'Hosting a family dinner, anniversary, or group celebration in Tarkeshwar? Reserve cozy group tables with custom spreads.',
      image:
        'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=60&w=600',
    },
    {
      id: 'vibe-sips',
      tag: 'Mocktails & Desserts',
      title: 'Refreshing Coolers & Sweets',
      description:
        'Pair your meal with fresh mint coolers and end on a sweet note with warm Gulab Jamun and ice cream.',
      image:
        'https://images.unsplash.com/photo-1583192396700-1b69002b6eb4?auto=format&fit=crop&q=60&w=600',
    },
  ],

  googleReviews: {
    rating: '4.6',
    totalReviews: 235,
    pricePerPerson: '₹200–1,000 per person',
    serviceHighlights: ['Dine-in', 'Family Seating', 'Home Delivery'],
    reviewUrl:
      'https://www.google.com/maps/search/?api=1&query=Zarvera+Restaurant+New+Busstand+Saradapally+Tarkeshwar+West+Bengal',
    items: [
      {
        id: 'rev-1',
        author: 'Debashis Banerjee',
        initials: 'DB',
        rating: 5,
        timeAgo: '2 weeks ago',
        dishTag: 'Mutton Dum Biryani & Chicken Reshmi Kebab',
        text: 'Easily the finest family dining ambiance near Tarkeshwar New Busstand. Plush seating, courteous staff, and the Dum Biryani was fragrant and generous.',
      },
      {
        id: 'rev-2',
        author: 'Rituparna Sen',
        initials: 'RS',
        rating: 5,
        timeAgo: '3 weeks ago',
        dishTag: 'Paneer Butter Masala & Garlic Naan',
        text: 'Came here for a family birthday dinner—warm lighting, clean dining hall, and genuinely delicious Indian curries and Indo-Chinese starters.',
      },
      {
        id: 'rev-3',
        author: 'Arjun Ghosh',
        initials: 'AG',
        rating: 5,
        timeAgo: '1 month ago',
        dishTag: 'Chicken Kosha & Chilli Chicken Dry',
        text: 'Great taste and very consistent quality. Both dine-in and home delivery around Saradapally have been prompt and piping hot every time.',
      },
    ],
  },

  admin: {
    demoPin: '1234',
    storageKey: 'zarvera_restaurant_config_v1',
  },
}
