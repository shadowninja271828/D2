/**
 * Centralized configuration for Zarvera Restaurant (@zarverarestaurant, Tarkeshwar).
 * Edit business details, dark-luxe palette, promo offer, ambience cards,
 * Google Reviews, and multi-cuisine menu items here.
 */

// Compressed warm-lit food photography URLs (Firebase / Vercel bandwidth safe)
const CATEGORY_IMAGES = {
  Indian:
    'https://images.unsplash.com/photo-1728910156510-77488f19b152?auto=format&fit=crop&q=60&w=600',
  Tandoor:
    'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=60&w=600',
  Biriyani:
    'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=60&w=600',
  Chinese:
    'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=60&w=600',
  'Special Event & Combos':
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=60&w=600',
  'Beverages & Desserts':
    'https://images.unsplash.com/photo-1583192396700-1b69002b6eb4?auto=format&fit=crop&q=60&w=600',
}

export function getDefaultDishImage(category) {
  return CATEGORY_IMAGES[category] || CATEGORY_IMAGES.Indian
}

export const restaurantConfig = {
  business: {
    name: 'Zarvera Restaurant',
    subtitle: 'Indian • Tandoor • Biriyani • Chinese',
    tagline: 'Indian • Tandoor • Biriyani • Chinese',
    city: 'Tarkeshwar',
    address: '1st Floor, New Bus Stand, Saradapally, Tarkeshwar, West Bengal 712410',
    fullAddress:
      '1st Floor, New Bus Stand, Saradapally, Tarkeshwar, West Bengal 712410',
    landmark: '1st Floor, New Bus Stand, Saradapally',
    phoneDisplay: '093399 54211',
    phoneFormatted: '+91 93399 54211',
    whatsappNumber: '919339954211',
    whatsappDefaultMessage:
      "Hi Zarvera Restaurant! 🍽️ I'd like to place an order or reserve a table.",
    hours: 'Daily: 11:00 AM – 11:00 PM',
    shortAddress: '1st Floor, New Bus Stand, Saradapally, Tarkeshwar 712410',
    priceRangeNote: '₹200–1,000 per person • Dine-In, Delivery & Special Events',
    instagramHandle: '@zarverarestaurant',
    instagramUrl: 'https://instagram.com/zarverarestaurant',
    facebookUrl: 'https://www.facebook.com/zarverarestaurant',
    mapsQuery:
      'Zarvera Restaurant, 1st Floor, New Bus Stand, Saradapally, Tarkeshwar, West Bengal 712410',
    mapsExternalUrl:
      'https://www.google.com/maps/search/?api=1&query=Zarvera+Restaurant+New+Bus+Stand+Saradapally+Tarkeshwar+West+Bengal',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Zarvera%20Restaurant%2C%20Saradapally%2C%20Tarkeshwar%2C%20West%20Bengal&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },

  brandColors: {
    obsidian: '#12100E',
    walnut: '#1D1815',
    champagne: '#F5EFE6',
    taupe: '#B8AFA6',
    gold: '#D4AF37',
    crimson: '#8E1E1E',
    crimsonHover: '#A62626',
    vegGreen: '#2F855A',
    nonVegRed: '#C53030',
  },

  specialOffer: {
    enabled: true,
    badge: 'Royal Feast',
    text: 'Complimentary Hot Gulab Jamun on family orders above ₹999 — Dine-In & Delivery!',
    itemName: 'Royal Feast (Complimentary Hot Gulab Jamun)',
    price: 0,
  },

  hero: {
    trustBadge: '4.6 ★ on Google (235+ Reviews) • Open Daily till 11 PM',
    headline: 'Tarkeshwar’s Finest Family Dining & Multi-Cuisine Kitchen.',
    subheadline:
      'Authentic Indian curries, smoky tandoor, aromatic biriyani & sizzling Chinese—crafted for dine-in, home delivery & special events.',
    floatingBadge: 'Indian • Tandoor • Biriyani',
    floatingBadgeSub: 'Backlit evening dining & delivery',
    image:
      'https://images.unsplash.com/photo-1728910156510-77488f19b152?auto=format&fit=crop&q=60&w=600',
    imageAlt:
      'Warm evening Indian feast at Zarvera Restaurant with rich curries, tandoor platters, and biriyani',
    quickPerks: [
      'Indian • Tandoor • Biriyani • Chinese',
      'Dine-In & Home Delivery',
      'Special Events & Family Dining',
    ],
    slides: [
      {
        id: 'slide-authentic',
        eyebrow: 'TRADITIONAL & HYGIENE',
        headline: 'For the Love of Authentic Flavors',
        subtitle:
          'Come with family and savor Tarkeshwar’s finest Indian curries, slow-roasted tandoor, aromatic biriyani & sizzling Chinese.',
        image:
          'https://images.unsplash.com/photo-1728910156510-77488f19b152?auto=format&fit=crop&q=65&w=1200',
        alt: 'Rich Indian curries and royal dining spread at Zarvera Restaurant',
      },
      {
        id: 'slide-tandoor-biriyani',
        eyebrow: 'INDIAN • TANDOOR • BIRIYANI • CHINESE',
        headline: 'Smoky Tandoor & Royal Biriyani',
        subtitle:
          'Hand-marinated clay-oven kebabs and saffron-kissed Kolkata dum biriyani, prepared fresh to order every evening.',
        image:
          'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=65&w=1200',
        alt: 'Fragrant saffron dum biriyani and smoky tandoor specialties',
      },
      {
        id: 'slide-family-dining',
        eyebrow: 'FINE FAMILY DINING • TARKESHWAR',
        headline: 'Tarkeshwar’s Warmest Family Dining',
        subtitle:
          'Backlit walnut interiors, velvet comfort, and bespoke banquet hospitality for birthdays, anniversaries & family feasts.',
        image:
          'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=65&w=1200',
        alt: 'Warm evening dining ambiance inside Zarvera Restaurant in Tarkeshwar',
      },
    ],
  },

  story: {
    eyebrow: 'OUR STORY & AMBIENCE',
    headline: 'Every Flavor Tells a Story',
    lead:
      'Tucked on the 1st Floor of New Bus Stand, Saradapally, Zarvera Restaurant brings together warm backlit walnut interiors, crimson velvet seating, and the rich aromas of four dedicated kitchens.',
    body:
      'Whether it is a quiet weeknight dinner with parents, a weekend biriyani feast with friends, or a grand birthday, anniversary, or family banquet—our chefs craft every curry, kebab, and wok-tossed dish with uncompromising hygiene and warmth.',
    cateringNote:
      'Private family seating, custom celebration menus & group banquet catering available on request.',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=60&w=800',
    imageAlt: 'Warm dark-luxe dining room with backlit amber lighting at Zarvera Restaurant',
    insetImage:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=60&w=500',
    insetAlt: 'Special events and celebratory table spread at Zarvera Restaurant',
  },

  menuCategories: [
    'Indian',
    'Tandoor',
    'Biriyani',
    'Chinese',
    'Special Event & Combos',
    'Beverages & Desserts',
  ],

  menuItems: [
    // Indian
    {
      id: 'ind-paneer-butter-masala',
      category: 'Indian',
      name: 'Paneer Butter Masala',
      description:
        'Soft cottage cheese cubes simmered in a velvety tomato-cashew gravy finished with butter and kasuri methi.',
      price: 240,
      isVeg: true,
      isTrending: true,
      tag: 'Family Fav',
      image: CATEGORY_IMAGES.Indian,
    },
    {
      id: 'ind-chicken-kosha',
      category: 'Indian',
      name: 'Chicken Kosha',
      description:
        'Slow-braised Bengali-style spiced chicken cooked in caramelized onions, ginger, and rich dark masala.',
      price: 270,
      isVeg: false,
      isTrending: true,
      tag: 'Signature',
      image: CATEGORY_IMAGES.Indian,
    },
    {
      id: 'ind-mutton-rogan-josh',
      category: 'Indian',
      name: 'Mutton Rogan Josh',
      description:
        'Succulent mutton cuts slow-cooked with Kashmiri spices, saffron warmth, and fragrant whole aromatics.',
      price: 360,
      isVeg: false,
      isTrending: false,
      tag: 'Royal Curry',
      image: CATEGORY_IMAGES.Indian,
    },
    {
      id: 'ind-dal-makhani',
      category: 'Indian',
      name: 'Dal Makhani',
      description:
        'Whole black lentils simmered slow with vine-ripened tomatoes, butter, and a swirl of fresh cream.',
      price: 190,
      isVeg: true,
      isTrending: false,
      image: CATEGORY_IMAGES.Indian,
    },

    // Tandoor
    {
      id: 'tan-paneer-tikka',
      category: 'Tandoor',
      name: 'Paneer Tikka',
      description:
        'Char-grilled cottage cheese cubes marinated in hung curd, Kashmiri chili, and aromatic tandoori spices.',
      price: 220,
      isVeg: true,
      isTrending: true,
      tag: "Chef's Pick",
      image: CATEGORY_IMAGES.Tandoor,
    },
    {
      id: 'tan-chicken-reshmi-kebab',
      category: 'Tandoor',
      name: 'Chicken Reshmi Kebab',
      description:
        'Silky tender boneless chicken skewers marinated with cashew paste, fresh cream, and roasted spices.',
      price: 280,
      isVeg: false,
      isTrending: true,
      tag: 'Bestseller',
      image: CATEGORY_IMAGES.Tandoor,
    },
    {
      id: 'tan-tandoori-chicken-half',
      category: 'Tandoor',
      name: 'Tandoori Chicken (Half)',
      description:
        'Classic bone-in chicken slow-roasted in our clay tandoor, brushed with butter and served with mint dip.',
      price: 260,
      isVeg: false,
      isTrending: false,
      tag: 'Smoky',
      image: CATEGORY_IMAGES.Tandoor,
    },
    {
      id: 'tan-butter-naan',
      category: 'Tandoor',
      name: 'Butter Naan',
      description:
        'Pillow-soft leavened flatbread baked crisp in our clay oven and brushed generously with melted butter.',
      price: 55,
      isVeg: true,
      isTrending: false,
      image:
        'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=60&w=600',
    },
    {
      id: 'tan-garlic-naan',
      category: 'Tandoor',
      name: 'Garlic Naan',
      description:
        'Tandoor-baked naan finished with roasted minced garlic, fresh coriander leaves, and butter glaze.',
      price: 70,
      isVeg: true,
      isTrending: false,
      image:
        'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=60&w=600',
    },

    // Biriyani
    {
      id: 'bir-chicken-dum',
      category: 'Biriyani',
      name: 'Chicken Dum Biriyani',
      description:
        'Fragrant long-grain basmati rice layered with spiced chicken, golden potato, saffron milk & kewra aroma.',
      price: 240,
      isVeg: false,
      isTrending: true,
      tag: 'Bestseller',
      image: CATEGORY_IMAGES.Biriyani,
    },
    {
      id: 'bir-mutton-dum',
      category: 'Biriyani',
      name: 'Mutton Dum Biriyani',
      description:
        'Melt-in-the-mouth mutton sealed and slow-steamed with aromatic Kolkata-style basmati rice & spices.',
      price: 320,
      isVeg: false,
      isTrending: true,
      tag: 'Must Try',
      image: CATEGORY_IMAGES.Biriyani,
    },
    {
      id: 'bir-egg-biriyani',
      category: 'Biriyani',
      name: 'Egg Biriyani',
      description:
        'Aromatic saffron-kissed dum biriyani served with spiced boiled eggs, golden potato & raita.',
      price: 170,
      isVeg: false,
      isTrending: false,
      image: CATEGORY_IMAGES.Biriyani,
    },
    {
      id: 'bir-veg-pulao',
      category: 'Biriyani',
      name: 'Veg Pulao',
      description:
        'Fragrant ghee-tossed basmati rice studded with seasonal vegetables, toasted cashews, and whole spices.',
      price: 160,
      isVeg: true,
      isTrending: false,
      image: CATEGORY_IMAGES.Biriyani,
    },

    // Chinese
    {
      id: 'chi-chilli-chicken-dry',
      category: 'Chinese',
      name: 'Chilli Chicken Dry',
      description:
        'Crispy chicken morsels wok-tossed on high flame with green chilies, capsicum, dark soy, and garlic.',
      price: 240,
      isVeg: false,
      isTrending: false,
      tag: 'Sizzling',
      image: CATEGORY_IMAGES.Chinese,
    },
    {
      id: 'chi-mixed-hakka-noodles',
      category: 'Chinese',
      name: 'Mixed Hakka Noodles',
      description:
        'Smoky Kolkata-style wok-tossed noodles loaded with shredded chicken, egg, prawns, and crisp veggies.',
      price: 210,
      isVeg: false,
      isTrending: false,
      image: CATEGORY_IMAGES.Chinese,
    },
    {
      id: 'chi-crispy-baby-corn',
      category: 'Chinese',
      name: 'Crispy Chilli Baby Corn',
      description:
        'Golden crunchy baby corn tossed in tangy garlic-chili sauce with spring onions and toasted sesame.',
      price: 190,
      isVeg: true,
      isTrending: false,
      image: CATEGORY_IMAGES.Chinese,
    },
    {
      id: 'chi-veg-fried-rice',
      category: 'Chinese',
      name: 'Veg Fried Rice',
      description:
        'Fluffy wok-fried rice tossed with finely diced bell peppers, carrots, beans, and subtle soy-pepper notes.',
      price: 180,
      isVeg: true,
      isTrending: false,
      image: CATEGORY_IMAGES.Chinese,
    },

    // Special Event & Combos
    {
      id: 'ev-family-platter',
      category: 'Special Event & Combos',
      name: 'Family Tandoor & Biriyani Platter',
      description:
        'Serves 3–4: Chicken Reshmi Kebab, Paneer Tikka, 2 Chicken Dum Biriyani, 2 Butter Naan & raita.',
      price: 799,
      isVeg: false,
      isTrending: false,
      tag: 'Combo Feast',
      image: CATEGORY_IMAGES['Special Event & Combos'],
    },
    {
      id: 'ev-party-catering-inquiry',
      category: 'Special Event & Combos',
      name: 'Party & Banquet Catering Inquiry',
      description:
        'Hosting a birthday, anniversary, rice ceremony, or family gathering? Tap below for custom menus & group seating.',
      price: 0,
      isVeg: true,
      isTrending: false,
      isInquiry: true,
      tag: 'Special Event',
      image: CATEGORY_IMAGES['Special Event & Combos'],
    },

    // Beverages & Desserts
    {
      id: 'bd-virgin-mint-mojito',
      category: 'Beverages & Desserts',
      name: 'Virgin Mint Mojito',
      description:
        'Chilled sparkling cooler muddled with fresh garden mint leaves, zesty lime, and crushed ice.',
      price: 120,
      isVeg: true,
      isTrending: false,
      image: CATEGORY_IMAGES['Beverages & Desserts'],
    },
    {
      id: 'bd-blue-lagoon',
      category: 'Beverages & Desserts',
      name: 'Blue Lagoon',
      description:
        'Vibrant citrus curacao mocktail topped with chilled fizz, lemon twist, and crushed ice.',
      price: 130,
      isVeg: true,
      isTrending: false,
      tag: 'Cooler',
      image: CATEGORY_IMAGES['Beverages & Desserts'],
    },
    {
      id: 'bd-hot-gulab-jamun',
      category: 'Beverages & Desserts',
      name: 'Hot Gulab Jamun',
      description:
        'Soft, warm khoya dumplings steeped in fragrant cardamom-saffron rose syrup.',
      price: 90,
      isVeg: true,
      isTrending: false,
      tag: 'Sweet Finale',
      image: CATEGORY_IMAGES['Beverages & Desserts'],
    },
  ],

  vibeCards: [
    {
      id: 'vibe-interiors',
      tag: 'Evening Ambience',
      title: 'Walnut Wood & Backlit Gold',
      description:
        'Warm backlit timber accents, crimson velvet seating, and soft amber lighting designed for memorable dinners.',
      image:
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=60&w=600',
    },
    {
      id: 'vibe-hangouts',
      tag: 'Multi-Cuisine Kitchen',
      title: 'Indian, Tandoor, Biriyani & Chinese',
      description:
        'Four signature kitchens under one roof—so every generation at the family table gets their favorite dish.',
      image:
        'https://images.unsplash.com/photo-1728910156510-77488f19b152?auto=format&fit=crop&q=60&w=600',
    },
    {
      id: 'vibe-events',
      tag: 'Special Events',
      title: 'Birthdays, Anniversaries & Banquets',
      description:
        'Planning a family celebration or private party in Tarkeshwar? Book decorated seating & custom catering menus.',
      image:
        'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=60&w=600',
    },
    {
      id: 'vibe-sips',
      tag: 'Mocktails & Sweets',
      title: 'Crafted Coolers & Warm Desserts',
      description:
        'Refresh with Blue Lagoon and Virgin Mint Mojito, and finish with hot cardamom Gulab Jamun.',
      image:
        'https://images.unsplash.com/photo-1583192396700-1b69002b6eb4?auto=format&fit=crop&q=60&w=600',
    },
  ],

  googleReviews: {
    rating: '4.6',
    totalReviews: 235,
    pricePerPerson: '₹200–1,000 per person',
    serviceHighlights: ['Dine-in', 'Home Delivery', 'Special Events'],
    reviewUrl:
      'https://www.google.com/maps/search/?api=1&query=Zarvera+Restaurant+New+Bus+Stand+Saradapally+Tarkeshwar+West+Bengal',
    items: [
      {
        id: 'rev-1',
        author: 'Debashis Banerjee',
        initials: 'DB',
        rating: 5,
        timeAgo: '2 weeks ago',
        dishTag: 'Mutton Dum Biriyani & Chicken Reshmi Kebab',
        text: 'Hands down the finest family dining ambiance near Tarkeshwar New Bus Stand. Backlit gold decor, courteous staff, and aromatic biriyani.',
      },
      {
        id: 'rev-2',
        author: 'Rituparna Sen',
        initials: 'RS',
        rating: 5,
        timeAgo: '3 weeks ago',
        dishTag: 'Paneer Butter Masala & Garlic Naan',
        text: 'Hosted our family anniversary dinner here—warm evening lighting, clean dining hall, and outstanding Indian & Chinese starters.',
      },
      {
        id: 'rev-3',
        author: 'Arjun Ghosh',
        initials: 'AG',
        rating: 5,
        timeAgo: '1 month ago',
        dishTag: 'Chicken Kosha & Chilli Chicken Dry',
        text: 'Consistent taste and generous portions. Both dine-in and home delivery around Saradapally arrive hot and well packed.',
      },
    ],
  },

  admin: {
    demoPin: '1234',
    storageKey: 'zarvera_restaurant_config_v2',
  },
}
