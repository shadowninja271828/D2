/**
 * Centralized configuration for Slice N Sip (Tarakeswar).
 * Edit business details, brand palette, special offer banner, gallery cards,
 * and menu items right here for effortless client customization.
 */

const withBase = (path) => {
  const prefix =
    typeof window !== 'undefined' &&
    window.location.hostname.endsWith('github.io')
      ? '/D2/'
      : '/'
  return `${prefix}${String(path).replace(/^\//, '')}`
}

// Compressed external image URLs (Firebase free-tier bandwidth safe)
const CATEGORY_IMAGES = {
  Pizza:
    'https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&q=60&w=600',
  Burger:
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=60&w=600',
  Momo:
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=60&w=600',
  'Sandwiches & Pasta':
    'https://images.unsplash.com/photo-1728910156510-77488f19b152?auto=format&fit=crop&q=60&w=600',
  'Juice & Shakes':
    'https://images.unsplash.com/photo-1583192396700-1b69002b6eb4?auto=format&fit=crop&q=60&w=600',
  'Tea/Coffee':
    'https://images.unsplash.com/photo-1583192396700-1b69002b6eb4?auto=format&fit=crop&q=60&w=600',
  'Ice Cream':
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=60&w=600',
}

export function getDefaultDishImage(category) {
  return CATEGORY_IMAGES[category] || CATEGORY_IMAGES.Pizza
}

export const restaurantConfig = {
  business: {
    name: 'Slice N Sip',
    tagline: 'Good Slice. Good Sip. Good Times.',
    city: 'Tarakeswar',
    logoUrl: withBase('logo.jpg'),
    address: 'Padmapukur, Bhimpur Road, Tarakeswar',
    fullAddress: 'Padmapukur, Bhimpur Road, Tarakeswar, West Bengal 712410',
    landmark: 'Near Padmapukur, Bhimpur Road',
    phoneDisplay: '8972365233',
    phoneFormatted: '+91 89723 65233',
    whatsappNumber: '918972365233',
    whatsappDefaultMessage:
      "Hi Slice N Sip! I'd like to place an order from your menu.",
    hours: 'Open Daily • Closes 10:00 PM',
    instagramHandle: '@slicensip_tarakeswar',
    instagramUrl: 'https://www.instagram.com/',
    mapsQuery: 'Slice n Sip, Padmapukur Road, Bhimpur, Tarkeshwar',
    mapsExternalUrl:
      'https://www.google.com/maps/search/?api=1&query=Slice+n+Sip+Padmapukur+Road+Bhimpur+Tarkeshwar',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Slice%20n%20Sip%2C%20Padmapukur%20Road%2C%20Bhimpur%2C%20Tarkeshwar&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },

  brandColors: {
    primaryBg: '#FDFBF7', // Warm Cream
    secondarySurface: '#F4F1EA', // Soft Paper
    primaryText: '#2D3748', // Deep Charcoal
    primaryAccent: '#D64045', // Soft Tomato (Logo Red)
    secondaryAccent: '#E9B44C', // Warm Mustard (Logo Yellow)
    vegGreen: '#2F855A',
    nonVegRed: '#C53030',
    dark: {
      primaryBg: '#181512', // Warm Espresso
      secondarySurface: '#231F1B', // Roasted Paper
      primaryText: '#F4EFE6', // Soft Warm Cream
      border: '#36302A',
    },
  },

  specialOffer: {
    enabled: true,
    badge: 'Crispy Deal',
    text: 'Free Iced Tea on orders above ₹499 — Dine-in & WhatsApp Pickup!',
    itemName: 'Crispy Deal (Free Iced Tea)',
    price: 0,
  },

  hero: {
    eyebrow: 'Padmapukur, Tarakeswar • Open Daily',
    headline: "Tarakeswar's Aesthetic Café.",
    subheadline:
      'Multi-cuisine comfort food—Pizza, Burger, Momo, Sandwich & Pasta.',
    floatingBadge: 'Crispy Break.',
    floatingBadgeSub: 'Freshly baked & brewed',
    image:
      'https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&q=60&w=600',
    imageAlt:
      'Warm table at Slice N Sip cafe with cheesy pizza, crispy burger, momos, and chilled drinks',
    quickPerks: [
      'Freshly Made to Order',
      'Pocket-Friendly Hangout',
      'Cozy Dine-In & Quick Pickup',
    ],
  },

  menuCategories: [
    'Pizza',
    'Burger',
    'Momo',
    'Sandwiches & Pasta',
    'Juice & Shakes',
    'Tea/Coffee',
    'Ice Cream',
  ],

  menuItems: [
    // Pizza
    {
      id: 'pizza-margherita',
      category: 'Pizza',
      name: 'Classic Cheese Margherita',
      description:
        'Hand-stretched crust layered with tangy herb tomato sauce, melted mozzarella & fresh basil.',
      price: 149,
      isVeg: true,
      isTrending: true,
      tag: 'Bestseller',
      image: CATEGORY_IMAGES.Pizza,
    },
    {
      id: 'pizza-tandoori-paneer',
      category: 'Pizza',
      name: 'Tandoori Paneer Pizza',
      description:
        'Smoky spiced paneer cubes, crunchy capsicum, red onions & creamy tandoori drizzle.',
      price: 219,
      isVeg: true,
      isTrending: true,
      tag: "Chef's Pick",
      image: CATEGORY_IMAGES.Pizza,
    },
    {
      id: 'pizza-farmhouse',
      category: 'Pizza',
      name: 'Farmhouse Veggie Crunch',
      description:
        'Sweet golden corn, bell peppers, black olives, mushrooms & generous cheese pull.',
      price: 199,
      isVeg: true,
      isTrending: false,
      image: CATEGORY_IMAGES.Pizza,
    },
    {
      id: 'pizza-bbq-chicken',
      category: 'Pizza',
      name: 'BBQ Chicken Overload',
      description:
        'Juicy roasted chicken chunks, smoky barbecue glaze, jalapeños & bubbling mozzarella.',
      price: 249,
      isVeg: false,
      isTrending: false,
      tag: 'Popular',
      image: CATEGORY_IMAGES.Pizza,
    },
    {
      id: 'pizza-peri-peri-chicken',
      category: 'Pizza',
      name: 'Peri-Peri Chicken Feast',
      description:
        'Fiery peri-peri tossed chicken, charred onions & cool house garlic mayo swirl.',
      price: 259,
      isVeg: false,
      isTrending: false,
      image: CATEGORY_IMAGES.Pizza,
    },

    // Burger
    {
      id: 'burger-crispy-veg',
      category: 'Burger',
      name: 'Crispy Veg Supreme',
      description:
        'Golden herb-potato patty, crisp iceberg lettuce, juicy tomato & zesty house burger sauce.',
      price: 99,
      isVeg: true,
      isTrending: false,
      tag: 'Crispy',
      image: CATEGORY_IMAGES.Burger,
    },
    {
      id: 'burger-paneer-melt',
      category: 'Burger',
      name: 'Double Cheese Paneer Burger',
      description:
        'Crumb-fried cottage cheese fillet stacked with double cheddar melt & creamy mint mayo.',
      price: 139,
      isVeg: true,
      isTrending: false,
      image: CATEGORY_IMAGES.Burger,
    },
    {
      id: 'burger-crispy-chicken',
      category: 'Burger',
      name: 'Classic Crispy Chicken',
      description:
        'Crunchy spiced chicken fillet, fresh slaw, pickled gherkins & smoky chipotle dressing.',
      price: 129,
      isVeg: false,
      isTrending: true,
      tag: 'Bestseller',
      image: CATEGORY_IMAGES.Burger,
    },
    {
      id: 'burger-bbq-chicken',
      category: 'Burger',
      name: 'Smoky BBQ Chicken Burger',
      description:
        'Tender grilled chicken patty, caramelized onions, cheddar slice & rich barbecue sauce.',
      price: 159,
      isVeg: false,
      isTrending: false,
      image: CATEGORY_IMAGES.Burger,
    },

    // Momo
    {
      id: 'momo-veg-steam',
      category: 'Momo',
      name: 'Classic Veg Steam Momo (6 pcs)',
      description:
        'Delicate hand-folded dumplings stuffed with seasoned garden veggies & fiery red chutney.',
      price: 79,
      isVeg: true,
      isTrending: false,
      image: CATEGORY_IMAGES.Momo,
    },
    {
      id: 'momo-kurkure-veg',
      category: 'Momo',
      name: 'Crispy Kurkure Veg Momo (6 pcs)',
      description:
        'Crunchy golden-crusted momos served piping hot with creamy mayo & spicy Schezwan dip.',
      price: 109,
      isVeg: true,
      isTrending: true,
      tag: 'Must Try',
      image: CATEGORY_IMAGES.Momo,
    },
    {
      id: 'momo-chicken-steam',
      category: 'Momo',
      name: 'Juicy Chicken Steam Momo (6 pcs)',
      description:
        'Succulent herb-spiced minced chicken dumplings paired with our signature tomato-chili dip.',
      price: 99,
      isVeg: false,
      isTrending: false,
      tag: 'Bestseller',
      image: CATEGORY_IMAGES.Momo,
    },
    {
      id: 'momo-tandoori-chicken',
      category: 'Momo',
      name: 'Pan-Tossed Tandoori Chicken Momo',
      description:
        'Wok-tossed chicken momos glazed in smoky spiced masala gravy & topped with fresh coriander.',
      price: 139,
      isVeg: false,
      isTrending: false,
      image: CATEGORY_IMAGES.Momo,
    },

    // Sandwiches & Pasta
    {
      id: 'sp-cheese-grill-sandwich',
      category: 'Sandwiches & Pasta',
      name: 'Bombay Cheese Grilled Sandwich',
      description:
        'Golden-buttered triple-decker toast packed with fresh veggies, mint chutney & melted cheese.',
      price: 99,
      isVeg: true,
      isTrending: false,
      image: CATEGORY_IMAGES['Sandwiches & Pasta'],
    },
    {
      id: 'sp-chicken-club-sandwich',
      category: 'Sandwiches & Pasta',
      name: 'Smoky Chicken Club Sandwich',
      description:
        'Toasted sandwich layered with herb-shredded chicken, crisp lettuce & peppery house mayo.',
      price: 139,
      isVeg: false,
      isTrending: false,
      image: CATEGORY_IMAGES['Sandwiches & Pasta'],
    },
    {
      id: 'sp-alfredo-pasta',
      category: 'Sandwiches & Pasta',
      name: 'Creamy Alfredo White Sauce Pasta',
      description:
        'Penne tossed in velvety roasted-garlic cream sauce with sweet corn, olives & Italian herbs.',
      price: 169,
      isVeg: true,
      isTrending: true,
      tag: 'Popular',
      image: CATEGORY_IMAGES['Sandwiches & Pasta'],
    },
    {
      id: 'sp-arrabbiata-pasta',
      category: 'Sandwiches & Pasta',
      name: 'Tangy Arrabbiata Red Sauce Pasta',
      description:
        'Slow-simmered tomato-basil sauce with chili flakes, sautéed peppers & parmesan dust.',
      price: 159,
      isVeg: true,
      isTrending: false,
      image: CATEGORY_IMAGES['Sandwiches & Pasta'],
    },
    {
      id: 'sp-pink-chicken-pasta',
      category: 'Sandwiches & Pasta',
      name: 'Pink Sauce Chicken Penne',
      description:
        'Creamy tomato-alfredo blend tossed with tender grilled chicken strips & toasted garlic bread.',
      price: 199,
      isVeg: false,
      isTrending: false,
      image: CATEGORY_IMAGES['Sandwiches & Pasta'],
    },

    // Juice & Shakes
    {
      id: 'js-belgian-choco-shake',
      category: 'Juice & Shakes',
      name: 'Belgian Chocolate Thick Shake',
      description:
        'Rich dark cocoa and creamy ice cream blended ultra-thick with glossy chocolate fudge swirl.',
      price: 129,
      isVeg: true,
      isTrending: false,
      tag: 'Bestseller',
      image: CATEGORY_IMAGES['Juice & Shakes'],
    },
    {
      id: 'js-oreo-shake',
      category: 'Juice & Shakes',
      name: 'Oreo Crumble Thick Shake',
      description:
        'Crunchy Oreo cookies whipped into chilled vanilla cream and topped with cookie crumble.',
      price: 139,
      isVeg: true,
      isTrending: false,
      image: CATEGORY_IMAGES['Juice & Shakes'],
    },
    {
      id: 'js-virgin-mojito',
      category: 'Juice & Shakes',
      name: 'Fresh Mint Virgin Mojito',
      description:
        'Muddled garden mint, tangy lime squeeze, chilled sparkling soda & crushed ice.',
      price: 89,
      isVeg: true,
      isTrending: false,
      image: CATEGORY_IMAGES['Juice & Shakes'],
    },
    {
      id: 'js-mango-cooler',
      category: 'Juice & Shakes',
      name: 'Mango Berry Fizz Cooler',
      description:
        'Bright tropical mango-berry cooler crafted for sunny Tarakeswar afternoons.',
      price: 99,
      isVeg: true,
      isTrending: false,
      image: CATEGORY_IMAGES['Juice & Shakes'],
    },

    // Tea/Coffee
    {
      id: 'tc-cold-coffee',
      category: 'Tea/Coffee',
      name: 'Signature Cold Coffee',
      description:
        'Frothy chilled espresso blended silky smooth with creamy milk & a light cocoa dusting.',
      price: 109,
      isVeg: true,
      isTrending: true,
      tag: 'Fan Fav',
      image: CATEGORY_IMAGES['Tea/Coffee'],
    },
    {
      id: 'tc-hazelnut-latte',
      category: 'Tea/Coffee',
      name: 'Hazelnut Iced Latte',
      description:
        'Bold freshly pulled espresso over chilled milk & aromatic toasted hazelnut syrup.',
      price: 129,
      isVeg: true,
      isTrending: false,
      image: CATEGORY_IMAGES['Tea/Coffee'],
    },
    {
      id: 'tc-masala-chai',
      category: 'Tea/Coffee',
      name: 'Masala Kulhad Chai',
      description:
        'Strong Assam tea simmered with crushed ginger, green cardamom & cozy evening warmth.',
      price: 49,
      isVeg: true,
      isTrending: false,
      image: CATEGORY_IMAGES['Tea/Coffee'],
    },
    {
      id: 'tc-cappuccino',
      category: 'Tea/Coffee',
      name: 'Classic Hot Cappuccino',
      description:
        'Balanced double-shot espresso crowned with velvety micro-foam for unhurried conversations.',
      price: 89,
      isVeg: true,
      isTrending: false,
      image: CATEGORY_IMAGES['Tea/Coffee'],
    },

    // Ice Cream
    {
      id: 'ic-brownie-sundae',
      category: 'Ice Cream',
      name: 'Warm Brownie Fudge Sundae',
      description:
        'Gooey chocolate brownie topped with vanilla bean scoop, warm fudge sauce & roasted nuts.',
      price: 139,
      isVeg: true,
      isTrending: false,
      tag: 'Sweet Hit',
      image: CATEGORY_IMAGES['Ice Cream'],
    },
    {
      id: 'ic-double-scoop',
      category: 'Ice Cream',
      name: 'Double Scoop Classic',
      description:
        'Pick any two scoops: Belgian Chocolate, Butterscotch Crunch, Vanilla Bean or Strawberry.',
      price: 89,
      isVeg: true,
      isTrending: false,
      image: CATEGORY_IMAGES['Ice Cream'],
    },
    {
      id: 'ic-waffle-bowl',
      category: 'Ice Cream',
      name: 'Caramel Waffle Crunch Bowl',
      description:
        'Creamy ice cream scoops nestled inside a crisp waffle bowl with salted caramel drizzle.',
      price: 119,
      isVeg: true,
      isTrending: false,
      image: CATEGORY_IMAGES['Ice Cream'],
    },
  ],

  vibeCards: [
    {
      id: 'vibe-interiors',
      tag: 'Aesthetic Interiors',
      title: 'Warm Glow & Cozy Corners',
      description:
        'Soft pendant lighting, rustic wood seating, and leafy corners designed for slow evenings and great photos.',
      image:
        'https://images.unsplash.com/photo-1767973162267-045128c9a991?auto=format&fit=crop&q=60&w=600',
    },
    {
      id: 'vibe-hangouts',
      tag: 'Multi-Cuisine Hangouts',
      title: 'One Table, Every Craving',
      description:
        'Cheesy pizzas, crispy burgers, steaming momos, grilled sandwiches & creamy pasta—made for sharing with your squad.',
      image:
        'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=60&w=600',
    },
    {
      id: 'vibe-events',
      tag: 'Special Events',
      title: 'Birthdays & Mini Celebrations',
      description:
        'Planning a birthday surprise, college reunion, or evening get-together? Book a cozy decorated corner with custom platters.',
      image:
        'https://images.unsplash.com/photo-1728910156510-77488f19b152?auto=format&fit=crop&q=60&w=600',
    },
    {
      id: 'vibe-sips',
      tag: 'Sip & Chill',
      title: 'Cold Coffee, Shakes & Chai',
      description:
        'From thick Belgian chocolate shakes to frothy cold coffee and kulhad chai—always a good time to sip.',
      image:
        'https://images.unsplash.com/photo-1583192396700-1b69002b6eb4?auto=format&fit=crop&q=60&w=600',
    },
  ],

  googleReviews: {
    rating: '4.7',
    totalReviews: 64,
    pricePerPerson: '₹1–200 per person',
    serviceHighlights: ['Dine-in', 'Kerbside pickup', 'Delivery'],
    reviewUrl:
      'https://www.google.com/maps/search/?api=1&query=Slice+n+Sip+Padmapukur+Road+Bhimpur+Tarkeshwar',
    items: [
      {
        id: 'rev-1',
        author: 'Soham Chatterjee',
        initials: 'SC',
        rating: 5,
        timeAgo: '2 weeks ago',
        dishTag: 'Tandoori Paneer Pizza & Cold Coffee',
        text: 'Hands down the most aesthetic hangout spot in Tarakeswar! Super cozy lighting, generous cheese on the pizza, and very pocket-friendly for college friends.',
      },
      {
        id: 'rev-2',
        author: 'Ananya Mukherjee',
        initials: 'AM',
        rating: 5,
        timeAgo: '1 month ago',
        dishTag: 'Crispy Kurkure Momo & Thick Shake',
        text: 'Loved the vibe and quick service. The Kurkure Momos and Belgian Chocolate Shake were spot on—great place for evening adda and small birthday treats.',
      },
      {
        id: 'rev-3',
        author: 'Rohan Das',
        initials: 'RD',
        rating: 5,
        timeAgo: '1 month ago',
        dishTag: 'Crispy Chicken Burger & Pasta',
        text: 'Clean interiors, warm staff, and genuinely tasty comfort food under ₹200 per person. Easy to find near Padmapukur on Bhimpur Road.',
      },
    ],
  },

  admin: {
    demoPin: '1234',
    storageKey: 'slice_n_sip_demo_config_v2',
  },
}
