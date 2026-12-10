import type { Dictionary } from './sq';

const en: Dictionary = {
  meta: {
    siteName: 'PICA IME',
    home: {
      title: 'PICA IME – Artisan Pizza in Tirana | Order Online for Delivery',
      description:
        'Fresh pizza made with 48-hour dough, Italian ingredients and a wood-fired oven. Browse the menu, pick your size and order online for delivery in Tirana.',
    },
    menu: {
      title: 'Menu – Pizzas, Sides, Drinks & Desserts | PICA IME',
      description:
        'The full PICA IME menu: classic, signature, meat, vegetarian and premium pizzas with prices for every size. Order online for delivery in Tirana.',
    },
    about: {
      title: 'About Us – Our Story and Philosophy | PICA IME',
      description:
        'Meet PICA IME: slow-fermented dough, carefully sourced ingredients and a passion for real pizza. The story behind our pizzeria in Tirana.',
    },
    offers: {
      title: 'Offers – Family Deals, Combos & Specials | PICA IME',
      description:
        'Current PICA IME deals: family bundle, pizza and drink, weekend special and combo for two. Save on your next pizza order in Tirana.',
    },
    contact: {
      title: 'Contact – Address, Opening Hours & Orders | PICA IME',
      description:
        'Address, phone number, WhatsApp and opening hours of PICA IME in Tirana. Get in touch or order for delivery and collection.',
    },
    checkout: {
      title: 'Checkout | PICA IME',
      description: 'Enter your details and send your order via WhatsApp.',
    },
  },

  common: {
    close: 'Close',
    demoNotice: 'Demo website: the address, phone and WhatsApp number are fictional.',
  },

  nav: {
    home: 'Home',
    menu: 'Menu',
    about: 'About Us',
    offers: 'Offers',
    contact: 'Contact',
    orderNow: 'Order Now',
    cart: 'Cart',
    cartWithCount: 'Cart, {count} items',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    language: 'Language',
    switchTo: 'View this page in English',
    skipToContent: 'Skip to content',
    mainNav: 'Main navigation',
    breadcrumb: 'Breadcrumb',
  },

  hero: {
    eyebrow: 'Artisan pizzeria · Tirana',
    title: 'The authentic taste of pizza, in every bite.',
    text: 'Dough rested for 48 hours, San Marzano tomatoes, fresh mozzarella and an oven that reaches 450°C. We make pizza the way it should be made, and bring it to your door while it is still hot.',
    ctaMenu: 'Explore Menu',
    ctaOrder: 'Order Now',
    facts: [
      { value: '48 hrs', label: 'dough fermentation' },
      { value: '450°C', label: 'wood-fired oven' },
      { value: '30–45 min', label: 'delivery in Tirana' },
    ],
    imageAlt: 'Freshly baked pizza on a wooden board in front of a glowing wood-fired oven',
  },

  featured: {
    eyebrow: 'Most ordered',
    title: 'The pizzas our guests love most',
    text: 'From the classic Margherita to Truffle & Porcini, every pizza is made by hand as soon as you order.',
    viewAll: 'See the full menu',
  },

  product: {
    from: 'from',
    addToCart: 'Add to cart',
    added: 'Added to cart',
    viewDetails: 'View details',
    detailsOf: '{name} details',
    ingredients: 'Ingredients',
    size: 'Size',
    chooseSize: 'Choose a size',
    quantity: 'Quantity',
    increase: 'Add one',
    decrease: 'Remove one',
    vegetarian: 'Vegetarian',
    spicy: 'Spicy',
    badges: { bestseller: 'Bestseller', new: 'New', spicy: 'Spicy', chef: "Chef's pick" },
    unavailable: 'Temporarily unavailable',
    allergyNote: 'Have an allergy or want an ingredient left out? Add it to your order notes.',
  },

  highlights: {
    eyebrow: 'Why PICA IME',
    title: 'Every pizza starts long before the oven is lit',
    items: [
      { title: 'Fresh ingredients', text: 'Vegetables from local farmers every morning, San Marzano tomatoes and fior di latte mozzarella.' },
      { title: 'Careful preparation', text: 'Dough slow-fermented for 48 hours, so it is lighter, more aromatic and easier to digest.' },
      { title: 'Chosen recipes', text: 'Classic Italian recipes and our own combinations, tested until they are right.' },
      { title: 'Easy ordering', text: 'Pick your pizza and size, then send the order to us on WhatsApp in one tap.' },
      { title: 'Fast delivery', text: 'Across Tirana in 30–45 minutes, packed to arrive hot and crisp.' },
    ],
  },

  offersSection: {
    eyebrow: 'This week’s deals',
    title: 'More flavour, for less',
    text: 'Deals for lunch, for the whole family and for evenings with friends.',
    viewAll: 'All offers',
    order: 'Order this deal',
    includes: 'Includes',
    conditions: 'Conditions',
    regularPrice: 'Regular price',
  },

  aboutPreview: {
    eyebrow: 'Our story',
    title: 'A small pizzeria with big standards',
    text: 'PICA IME started from a simple idea: good pizza doesn’t need shortcuts. We make our dough every day, choose our ingredients ourselves and bake every pizza when you order it.',
    text2: 'Hundreds of pizzas leave our oven in Tirana every day, and we treat each one like the first.',
    cta: 'Read our story',
    imageAlt: 'Close-up of a wood-fired pizza crust with basil leaves',
  },

  contactPreview: {
    eyebrow: 'Visit us',
    title: 'Eat in or order to your door',
    address: 'Address',
    phone: 'Phone',
    hours: 'Opening hours',
    ordering: 'How to order',
    orderingText: 'Home delivery, collection from the restaurant, or order directly on WhatsApp.',
    whatsapp: 'Message us on WhatsApp',
    call: 'Call us',
    directions: 'Get directions',
    moreInfo: 'All contact details',
  },

  menuPage: {
    eyebrow: 'Our menu',
    h1: 'The PICA IME Menu',
    intro: 'Hand-made pizzas in four sizes, sides, drinks and desserts made daily. Pick a size and the price updates instantly.',
    searchLabel: 'Search the menu',
    searchPlaceholder: 'Search pizzas or ingredients…',
    all: 'All',
    featuredOnly: 'Favourites',
    vegetarianOnly: 'Vegetarian',
    categoriesLabel: 'Menu categories',
    filtersLabel: 'Filters',
    results: '{count} items',
    resultsOne: '1 item',
    noResults: 'We couldn’t find anything matching your search.',
    clearFilters: 'Clear filters',
    sizesNote: 'Pizza sizes: Small 26 cm · Medium 30 cm · Large 36 cm · Family 45 cm',
  },

  aboutPage: {
    eyebrow: 'About us',
    h1: 'Pizza made with patience, by hand and with heart',
    intro: 'PICA IME is an artisan pizzeria in Tirana. We believe great pizza is built from simple things: well-rested dough, real ingredients and a very hot oven.',
    story: {
      title: 'How it all started',
      paragraphs: [
        'It all began in a small kitchen with a wood-fired oven and a dough recipe we refined for months. We wanted a pizza that was light, with a puffy, crisp crust, and a taste that reminded you of Italy but felt like home.',
        'Today PICA IME is a place for families, friends and colleagues, and a kitchen that sends hot pizzas across Tirana every evening. Our dough recipe is still the same.',
      ],
    },
    philosophy: {
      title: 'Our philosophy',
      text: 'Fewer ingredients, but better ones. We don’t pile everything in the fridge onto a pizza: every combination has a reason, and every ingredient should come through.',
    },
    pillars: [
      { title: 'Carefully sourced', text: 'San Marzano tomatoes, fior di latte mozzarella, extra-virgin olive oil and seasonal vegetables from local farmers.' },
      { title: '48-hour dough', text: 'Italian type 00 flour, water, salt and a little yeast. The long fermentation makes the dough lighter and more aromatic.' },
      { title: 'Baked at 450°C', text: 'In our wood-fired oven a pizza bakes in about 90 seconds: a blistered crust, a soft centre and cheese melted just right.' },
      { title: 'Guests come first', text: 'If something isn’t what you expected, tell us. We will put it right, because your satisfaction is how we measure our work.' },
    ],
    preparation: {
      title: 'From dough to box',
      steps: [
        { title: 'The dough', text: 'Made every day and rested for 48 hours at a controlled temperature.' },
        { title: 'Stretched by hand', text: 'Every dough ball is opened by hand, never with a rolling pin, to keep the air in the crust.' },
        { title: 'The toppings', text: 'Added in the right amounts, with delicate ingredients added after baking.' },
        { title: 'The oven', text: 'About 90 seconds at 450°C, turned constantly for an even bake.' },
      ],
    },
    commitment: {
      title: 'Our promise',
      text: 'Every pizza that leaves our kitchen should be one we would serve to our own family. That is our standard, every day.',
    },
    cta: 'View the menu',
    imageAlts: {
      interior: 'Restaurant dining room with wooden tables and warm lighting',
      tomatoes: 'Fresh red tomatoes with drops of water',
      oven: 'Margherita pizza baked in a wood-fired oven with flames in the background',
      table: 'Margherita pizza with basil on a marble table',
    },
  },

  offersPage: {
    eyebrow: 'Promotions',
    h1: 'Current PICA IME Offers',
    intro: 'Handpicked deals for lunch, families and parties. Add one to your cart and tell us your choices in the order notes.',
    empty: 'There are no active offers right now. Check back soon!',
    note: 'Offers cannot be combined. Prices are in Albanian lek (ALL) and include VAT.',
  },

  contactPage: {
    eyebrow: 'Contact',
    h1: 'Get in touch',
    intro: 'For orders, group bookings or questions, we are one message away. Write to us on WhatsApp, give us a call or use the form below.',
    infoTitle: 'Information',
    whatsapp: 'WhatsApp',
    email: 'Email',
    social: 'Follow us',
    mapTitle: 'Map: PICA IME location',
    openInMaps: 'Open in Google Maps',
    form: {
      title: 'Send us a message',
      intro: 'Your message opens in WhatsApp, ready to send to us.',
      name: 'Full name',
      phone: 'Phone number',
      subject: 'Subject',
      subjects: { general: 'General question', group: 'Group booking', event: 'Event or party', feedback: 'Feedback' },
      message: 'Message',
      submit: 'Send via WhatsApp',
      success: 'WhatsApp opened in a new window. If it didn’t, please check your pop-up blocker.',
      waIntro: 'Hello PICA IME! Message from the website.',
    },
  },

  cart: {
    title: 'Your cart',
    empty: 'Your cart is empty',
    emptyText: 'Pick your favourite pizza from the menu and we’ll take care of the rest.',
    browse: 'Browse the menu',
    subtotal: 'Subtotal',
    delivery: 'Delivery',
    deliveryFree: 'Free',
    total: 'Total',
    remove: 'Remove {name} from cart',
    clear: 'Empty cart',
    clearConfirm: 'Remove all items from your cart?',
    checkout: 'Go to checkout',
    continueShopping: 'Continue shopping',
    close: 'Close cart',
    freeDeliveryHint: '{amount} more for free delivery',
    freeDeliveryReached: 'You’ve unlocked free delivery!',
    offerLabel: 'Offer',
    deliveryNote: 'The delivery fee applies to delivery orders. Collection is free.',
  },

  checkout: {
    eyebrow: 'Checkout',
    h1: 'Complete your order',
    intro: 'Fill in your details. Your order is sent to us on WhatsApp and we confirm it straight away. You pay on delivery or collection.',
    details: 'Your details',
    fullName: 'Full name',
    phone: 'Phone number',
    phoneHint: 'e.g. +355 69 123 4567',
    method: 'Delivery or collection',
    delivery: 'Delivery to your address',
    deliveryText: '{min}–{max} min · {fee}',
    pickup: 'Collect from the restaurant',
    pickupText: 'Ready in about 20 min · Free',
    address: 'Delivery address',
    addressHint: 'Street, number, building, entrance, floor',
    notes: 'Notes (optional)',
    notesHint: 'e.g. no onion, doorbell broken, your deal choices…',
    summary: 'Order summary',
    submit: 'Send order via WhatsApp',
    whatsappNote: 'WhatsApp will open with your order message. Your order is only placed once you send that message.',
    payment: 'Pay by cash or card on delivery.',
    emptyTitle: 'Your cart is empty',
    emptyText: 'Add a few items from the menu before checking out.',
    editCart: 'Edit cart',
    sent: 'WhatsApp opened with your order. Once you send the message, we’ll confirm your delivery time.',
    sentClear: 'Empty cart',
    minimumNotMet: 'The minimum order for delivery is {amount}.',
    errors: {
      fullName: 'Please enter your full name (at least 3 letters).',
      phone: 'Please enter a valid phone number.',
      address: 'Please enter your full delivery address.',
      notes: 'Notes can be at most 500 characters.',
      message: 'Please write a message (at least 10 characters).',
      summary: 'Please correct the highlighted fields.',
    },
  },

  whatsapp: {
    header: 'NEW ORDER – {restaurant}',
    customer: 'Customer',
    name: 'Name',
    phone: 'Phone',
    method: 'Method',
    delivery: 'Delivery',
    pickup: 'Collection',
    address: 'Address',
    items: 'Items',
    subtotal: 'Subtotal',
    deliveryFee: 'Delivery',
    total: 'TOTAL',
    notes: 'Notes',
    footer: 'Thank you! Please confirm the order.',
    free: 'Free',
  },

  footer: {
    about: 'An artisan pizzeria in Tirana. 48-hour dough, carefully chosen ingredients and a wood-fired oven, for delivery and collection.',
    explore: 'Explore',
    contact: 'Contact',
    hours: 'Opening hours',
    rights: 'All rights reserved.',
    follow: 'Follow us',
  },

  breadcrumbs: { home: 'Home' },
};

export default en;
