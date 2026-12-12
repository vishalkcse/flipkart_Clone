const bcrypt = require('bcryptjs');

const DEFAULT_OFFERS = [
  'Bank Offer: 5% Unlimited Cashback on Flipkart Axis Bank Credit Card',
  'Bank Offer: 10% Instant Discount on HDFC Bank Credit Card EMI up to Rs. 1,500',
  'Special Price: Get extra Rs. 200 off (price inclusive of cashback/coupon)',
  'Partner Offer: Sign up for Pay Later and get Gift Card worth Rs. 500'
];

const CATEGORIES = [
  {
    id: 'cat-offers',
    name: 'Top Offers',
    slug: 'top-offers',
    image: 'https://rukminim1.flixcart.com/flap/128/128/image/f15c02bfeb02d15d.png?q=100',
    children: [
      { name: 'Deal of the Day', slug: 'deal-of-the-day' },
      { name: 'Best Sellers', slug: 'best-sellers' }
    ]
  },
  {
    id: 'cat-mobiles',
    name: 'Mobiles',
    slug: 'mobiles',
    image: 'https://rukminim1.flixcart.com/flap/128/128/image/22fddf3c7da4c4f4.png?q=100',
    children: [
      { name: '5G Smartphones', slug: '5g-smartphones' },
      { name: 'Budget Phones', slug: 'budget-phones' },
      { name: 'POCO Phones', slug: 'poco' }
    ]
  },
  {
    id: 'cat-fashion',
    name: 'Fashion',
    slug: 'fashion',
    image: 'https://rukminim1.flixcart.com/flap/128/128/image/82b3ca5fb2301045.png?q=100',
    children: [
      { name: 'Men Wear', slug: 'men' },
      { name: 'Women Wear', slug: 'women' },
      { name: 'Kids Wear', slug: 'kids' }
    ]
  },
  {
    id: 'cat-electronics',
    name: 'Electronics',
    slug: 'electronics',
    image: 'https://rukminim1.flixcart.com/flap/128/128/image/69c6589653afdb9a.png?q=100',
    children: [
      { name: 'Headphones & Audio', slug: 'audio' },
      { name: 'Smartwatches', slug: 'smartwatches' },
      { name: 'Speakers', slug: 'speakers' }
    ]
  },
  {
    id: 'cat-home',
    name: 'Home & Kitchen',
    slug: 'home-kitchen',
    image: 'https://rukminim1.flixcart.com/flap/128/128/image/ee162bad964c46ae.png?q=100',
    children: [
      { name: 'Kitchen Appliances', slug: 'kitchen' },
      { name: 'Cookware & Bottles', slug: 'cookware' }
    ]
  },
  {
    id: 'cat-appliances',
    name: 'Appliances',
    slug: 'appliances',
    image: 'https://rukminim1.flixcart.com/flap/128/128/image/0ff199d1bd27eb98.png?q=100',
    children: [
      { name: 'Smart TVs', slug: 'televisions' },
      { name: 'Fans & Cooling', slug: 'cooling' }
    ]
  },
  {
    id: 'cat-fitness',
    name: 'Beauty & Fitness',
    slug: 'fitness',
    image: 'https://rukminim1.flixcart.com/flap/128/128/image/dff3f7adcf3a90c6.png?q=100',
    children: [
      { name: 'Personal Care', slug: 'personal-care' },
      { name: 'Fitness Gear', slug: 'fitness-gear' }
    ]
  }
];

const PRODUCTS = [
  {
    id: 'fk-mob-01',
    url: 'https://rukminim1.flixcart.com/image/312/312/kfbfr0w0/mobile/f/x/r/poco-x3-mzb07z2in-original-imafvt3hz54npsba.jpeg?q=70',
    detailUrl: 'https://rukminim1.flixcart.com/image/416/416/kfbfr0w0/mobile/f/x/r/poco-x3-mzb07z2in-original-imafvt3hz54npsba.jpeg?q=70',
    gallery: [
      'https://rukminim1.flixcart.com/image/416/416/kfbfr0w0/mobile/f/x/r/poco-x3-mzb07z2in-original-imafvt3hz54npsba.jpeg?q=70'
    ],
    title: {
      shortTitle: 'POCO X3 (128 GB)',
      longTitle: 'POCO X3 (Cobalt Blue, 128 GB) (6 GB RAM)'
    },
    brand: 'POCO',
    category: 'mobiles',
    subCategory: 'poco',
    price: { mrp: 19999, cost: 15499, discount: '22% off' },
    discountPercent: 22,
    rating: 4.5,
    reviewCount: 2840,
    stock: 18,
    assured: true,
    ram: '6 GB',
    sizes: ['64 GB', '128 GB'],
    highlights: [
      '6 GB RAM | 128 GB ROM | Expandable Upto 512 GB',
      '16.94 cm (6.67 inch) Full HD+ Display',
      '64MP + 13MP + 2MP + 2MP | 20MP Front Camera',
      '6000 mAh Lithium-ion Polymer Battery',
      'Qualcomm Snapdragon 732G Processor'
    ],
    offers: DEFAULT_OFFERS,
    specifications: [
      { label: 'In The Box', value: 'Handset, 33W Adapter, USB Type-C Cable, Soft Case' },
      { label: 'Model Number', value: 'MZB07Z2IN' },
      { label: 'Display Size', value: '16.94 cm (6.67 inch)' },
      { label: 'Battery Capacity', value: '6000 mAh' },
      { label: 'Warranty', value: '1 Year on Handset, 6 Months on Accessories' }
    ],
    description: 'Powered by the Snapdragon 732G processor and a 120Hz RealityFlow display, POCO X3 delivers smooth gaming, sharp quad-camera photography, and all-day 6000 mAh battery endurance.',
    discountTag: 'Extra Rs. 1,000 Off',
    tagline: 'Deal of the Day',
    seller: 'SuperComNet',
    reviews: [
      { userName: 'Rohit Verma', rating: 5, title: 'Great battery and display', comment: '120Hz screen feels very smooth and battery lasts nearly two days on moderate use.' },
      { userName: 'Ananya Sharma', rating: 4, title: 'Value for money', comment: 'Camera quality in daylight is impressive at this price point.' }
    ]
  },
  {
    id: 'fk-mob-02',
    url: 'https://rukminim1.flixcart.com/image/312/312/kklhbbk0/mobile/m/s/f/m3-mzb0879in-poco-original-imafzxf686qtxq2x.jpeg?q=70',
    detailUrl: 'https://rukminim1.flixcart.com/image/416/416/kklhbbk0/mobile/m/s/f/m3-mzb0879in-poco-original-imafzxf686qtxq2x.jpeg?q=70',
    gallery: [
      'https://rukminim1.flixcart.com/image/416/416/kklhbbk0/mobile/m/s/f/m3-mzb0879in-poco-original-imafzxf686qtxq2x.jpeg?q=70'
    ],
    title: {
      shortTitle: 'POCO M3 (128 GB)',
      longTitle: 'POCO M3 (Power Black, 128 GB) (4 GB RAM)'
    },
    brand: 'POCO',
    category: 'mobiles',
    subCategory: 'budget-phones',
    price: { mrp: 14999, cost: 11099, discount: '26% off' },
    discountPercent: 26,
    rating: 4.3,
    reviewCount: 4120,
    stock: 25,
    assured: true,
    ram: '4 GB',
    sizes: ['64 GB', '128 GB'],
    highlights: [
      '4 GB RAM | 128 GB ROM | Expandable Upto 512 GB',
      '16.59 cm (6.53 inch) Full HD+ Display',
      '48MP + 2MP + 2MP | 8MP Front Camera',
      '6000 mAh Battery with 18W Fast Charging',
      'Qualcomm Snapdragon 662 Processor'
    ],
    offers: DEFAULT_OFFERS,
    specifications: [
      { label: 'Display Type', value: 'Full HD+ IPS LCD' },
      { label: 'Processor', value: 'Snapdragon 662 Octa Core' },
      { label: 'SIM Type', value: 'Dual SIM' }
    ],
    description: 'POCO M3 combines a textured anti-fingerprint finish with stereo speakers, 48MP triple camera, and a massive 6000 mAh battery.',
    discountTag: 'Upto 26% Off',
    tagline: 'Best Seller',
    seller: 'SuperComNet',
    reviews: []
  },
  {
    id: 'fk-mob-03',
    url: 'https://rukminim1.flixcart.com/image/312/312/kfvfwy80/mobile/j/h/t/poco-c3-mzb07riin-original-imafw8qbg63kvngr.jpeg?q=70',
    detailUrl: 'https://rukminim1.flixcart.com/image/416/416/kfvfwy80/mobile/j/h/t/poco-c3-mzb07riin-original-imafw8qbg63kvngr.jpeg?q=70',
    gallery: [
      'https://rukminim1.flixcart.com/image/416/416/kfvfwy80/mobile/j/h/t/poco-c3-mzb07riin-original-imafw8qbg63kvngr.jpeg?q=70'
    ],
    title: {
      shortTitle: 'POCO C3 (64 GB)',
      longTitle: 'POCO C3 (Arctic Blue, 64 GB) (3 GB RAM)'
    },
    brand: 'POCO',
    category: 'mobiles',
    subCategory: 'budget-phones',
    price: { mrp: 10999, cost: 7999, discount: '27% off' },
    discountPercent: 27,
    rating: 4.1,
    reviewCount: 1930,
    stock: 32,
    assured: true,
    ram: '3 GB',
    sizes: ['32 GB', '64 GB'],
    highlights: [
      '3 GB RAM | 64 GB ROM | Expandable Upto 512 GB',
      '16.59 cm (6.53 inch) HD+ Display',
      '13MP + 2MP + 2MP | 5MP Front Camera',
      '5000 mAh Li-Polymer Battery',
      'MediaTek Helio G35 Processor'
    ],
    offers: DEFAULT_OFFERS,
    specifications: [
      { label: 'Resolution', value: '1600 x 720 Pixels' },
      { label: 'Processor', value: 'MediaTek Helio G35' }
    ],
    description: 'Reliable everyday smartphone built with P2i splash resistance, large HD+ screen, and a 5000 mAh battery.',
    discountTag: 'Budget Pick',
    tagline: 'Trending Now',
    seller: 'RetailNet',
    reviews: []
  },
  {
    id: 'fk-elec-01',
    url: 'https://rukminim1.flixcart.com/image/150/150/kcgk1ow0/headphone/n/u/a/235v2-fast-charging-boat-original-imaftk6us4af7bca.jpeg?q=70',
    detailUrl: 'https://rukminim1.flixcart.com/image/416/416/kcgk1ow0/headphone/n/u/a/235v2-fast-charging-boat-original-imaftk6us4af7bca.jpeg?q=70',
    gallery: [
      'https://rukminim1.flixcart.com/image/416/416/kcgk1ow0/headphone/n/u/a/235v2-fast-charging-boat-original-imaftk6us4af7bca.jpeg?q=70'
    ],
    title: {
      shortTitle: 'boAt Rockerz 235v2',
      longTitle: 'boAt Rockerz 235v2 with ASAP Charging Bluetooth Neckband (Black)'
    },
    brand: 'boAt',
    category: 'electronics',
    subCategory: 'audio',
    price: { mrp: 2990, cost: 1199, discount: '59% off' },
    discountPercent: 59,
    rating: 4.4,
    reviewCount: 14200,
    stock: 45,
    assured: true,
    ram: '',
    sizes: ['Black', 'Blue', 'Red'],
    highlights: [
      'ASAP Fast Charge: 20 mins charge gives 4 hours playback',
      '10mm Dynamic Drivers for Signature Bass',
      'Bluetooth v5.0 with Dual Pairing',
      'IPX5 Sweat & Water Resistance'
    ],
    offers: DEFAULT_OFFERS,
    specifications: [
      { label: 'Connectivity', value: 'Bluetooth 5.0' },
      { label: 'Battery Life', value: '8 Hours' },
      { label: 'Warranty', value: '1 Year Manufacturer Warranty' }
    ],
    description: 'Lightweight magnetic earbuds engineered for workouts and daily commuting with fast charging and crisp call clarity.',
    discountTag: 'Extra 15% Off',
    tagline: 'Top Selling',
    seller: 'SuperComNet',
    reviews: []
  },
  {
    id: 'fk-elec-02',
    url: 'https://rukminim1.flixcart.com/image/300/300/kll7bm80/smartwatch/c/1/n/43-mo-sw-sense-500-android-ios-molife-original-imagyzyycnpujyjh.jpeg?q=70',
    detailUrl: 'https://rukminim1.flixcart.com/image/416/416/kll7bm80/smartwatch/c/1/n/43-mo-sw-sense-500-android-ios-molife-original-imagyzyycnpujyjh.jpeg?q=70',
    gallery: [
      'https://rukminim1.flixcart.com/image/416/416/kll7bm80/smartwatch/c/1/n/43-mo-sw-sense-500-android-ios-molife-original-imagyzyycnpujyjh.jpeg?q=70'
    ],
    title: {
      shortTitle: 'Molife Sense 500',
      longTitle: 'Molife Sense 500 1.7-inch Curved Display Smartwatch (Black Strap)'
    },
    brand: 'Molife',
    category: 'electronics',
    subCategory: 'smartwatches',
    price: { mrp: 6999, cost: 3899, discount: '44% off' },
    discountPercent: 44,
    rating: 4.3,
    reviewCount: 890,
    stock: 20,
    assured: true,
    ram: '',
    sizes: ['Free Size'],
    highlights: [
      '1.7-inch Infinity 2.5D Curved Display',
      '24x7 Heart Rate & SpO2 Monitoring',
      'IP68 Water Resistant with 15 Sports Modes',
      'Up to 10 Days Battery Backup'
    ],
    offers: DEFAULT_OFFERS,
    specifications: [
      { label: 'Dial Shape', value: 'Rectangle' },
      { label: 'Compatible OS', value: 'Android & iOS' },
      { label: 'Bluetooth', value: 'v5.0' }
    ],
    description: 'Track your fitness, sleep, and notifications with a bright edge-to-edge display and interchangeable silicone straps.',
    discountTag: 'Grab Now',
    tagline: 'Deal of the Day',
    seller: 'RetailNet',
    reviews: []
  },
  {
    id: 'fk-elec-03',
    url: 'https://rukminim1.flixcart.com/image/612/612/khdqnbk0/speaker/mobile-tablet-speaker/h/k/x/stone-1500-boat-original-imafxeqqqdqynmmm.jpeg?q=70',
    detailUrl: 'https://rukminim1.flixcart.com/image/612/612/khdqnbk0/speaker/mobile-tablet-speaker/h/k/x/stone-1500-boat-original-imafxeqqqdqynmmm.jpeg?q=70',
    gallery: [
      'https://rukminim1.flixcart.com/image/612/612/khdqnbk0/speaker/mobile-tablet-speaker/h/k/x/stone-1500-boat-original-imafxeqqqdqynmmm.jpeg?q=70'
    ],
    title: {
      shortTitle: 'boAt Stone 1500 40W',
      longTitle: 'boAt Stone 1500 40 W Portable Bluetooth Speaker (Black)'
    },
    brand: 'boAt',
    category: 'electronics',
    subCategory: 'speakers',
    price: { mrp: 9990, cost: 4999, discount: '49% off' },
    discountPercent: 49,
    rating: 4.5,
    reviewCount: 2310,
    stock: 14,
    assured: true,
    ram: '',
    sizes: ['Standard'],
    highlights: [
      '40W RMS Stereo Sound Output',
      'Dual Equalizer Modes (Indoor & Outdoor)',
      'IPX6 Splash & Water Resistant',
      'Up to 15 Hours Playback Time'
    ],
    offers: DEFAULT_OFFERS,
    specifications: [
      { label: 'Power Output', value: '40 W' },
      { label: 'Charging Port', value: 'USB Type-C' }
    ],
    description: 'Room-filling 40W stereo audio with TWS pairing support and rugged outdoor durability.',
    discountTag: 'Flat 49% Off',
    tagline: 'Best Seller',
    seller: 'SuperComNet',
    reviews: []
  },
  {
    id: 'fk-elec-04',
    url: 'https://rukminim1.flixcart.com/image/612/612/k0vbgy80pkrrdj/speaker/mobile-tablet-speaker/h/5/n/boat-rugby-original-imafjyeuy4fz7rjq.jpeg?q=70',
    detailUrl: 'https://rukminim1.flixcart.com/image/612/612/k0vbgy80pkrrdj/speaker/mobile-tablet-speaker/h/5/n/boat-rugby-original-imafjyeuy4fz7rjq.jpeg?q=70',
    gallery: [
      'https://rukminim1.flixcart.com/image/612/612/k0vbgy80pkrrdj/speaker/mobile-tablet-speaker/h/5/n/boat-rugby-original-imafjyeuy4fz7rjq.jpeg?q=70'
    ],
    title: {
      shortTitle: 'boAt Rugby 10W',
      longTitle: 'boAt Rugby 10 W Portable Bluetooth Speaker (Midnight Black)'
    },
    brand: 'boAt',
    category: 'electronics',
    subCategory: 'speakers',
    price: { mrp: 1999, cost: 999, discount: '50% off' },
    discountPercent: 50,
    rating: 4.2,
    reviewCount: 1640,
    stock: 30,
    assured: true,
    ram: '',
    sizes: ['Standard'],
    highlights: [
      '10W Dynamic Dual Drivers',
      'Up to 8 Hours Playtime',
      'Bluetooth, AUX & SD Card Support',
      'Compact Ergonomic Body'
    ],
    offers: DEFAULT_OFFERS,
    specifications: [
      { label: 'Power Output', value: '10 W' },
      { label: 'Battery', value: '1800 mAh' }
    ],
    description: 'Compact rugby-shaped portable speaker delivering balanced highs and punchy lows.',
    discountTag: 'Under Rs. 999',
    tagline: 'Popular Choice',
    seller: 'RetailNet',
    reviews: []
  },
  {
    id: 'fk-home-01',
    url: 'https://rukminim1.flixcart.com/image/150/150/kapoo7k0/electric-kettle/p/6/s/pigeon-favourite-original-imafs7xhj5uwgrh4.jpeg?q=70',
    detailUrl: 'https://rukminim1.flixcart.com/image/416/416/kapoo7k0/electric-kettle/p/6/s/pigeon-favourite-original-imafs7xhj5uwgrh4.jpeg?q=70',
    gallery: [
      'https://rukminim1.flixcart.com/image/416/416/kapoo7k0/electric-kettle/p/6/s/pigeon-favourite-original-imafs7xhj5uwgrh4.jpeg?q=70'
    ],
    title: {
      shortTitle: 'Pigeon Electric Kettle',
      longTitle: 'Pigeon Favourite Electric Kettle (1.5 L, Silver & Black)'
    },
    brand: 'Pigeon',
    category: 'home-kitchen',
    subCategory: 'kitchen',
    price: { mrp: 1245, cost: 625, discount: '49% off' },
    discountPercent: 49,
    rating: 4.4,
    reviewCount: 9850,
    stock: 40,
    assured: true,
    ram: '',
    sizes: ['1.5 L'],
    highlights: [
      '1500W Fast Boiling Stainless Steel Body',
      '360-Degree Swivel Detachable Base',
      'Automatic Cut-off & Dry Boil Protection',
      'Cool Touch Ergonomic Handle'
    ],
    offers: DEFAULT_OFFERS,
    specifications: [
      { label: 'Capacity', value: '1.5 Litres' },
      { label: 'Power Consumption', value: '1500 W' },
      { label: 'Material', value: 'Stainless Steel' }
    ],
    description: 'Boils water in minutes for tea, coffee, soup, or instant noodles. Ideal for homes, hostels, and travel.',
    discountTag: 'Extra 10% Off',
    tagline: 'Deal of the Day',
    seller: 'SuperComNet',
    reviews: []
  },
  {
    id: 'fk-home-02',
    url: 'https://rukminim1.flixcart.com/image/416/416/kl6wx3k0/sandwich-maker/8/r/d/sandwich-01-flipkart-smartbuy-original-imagydds4zthxt8z.jpeg?q=70',
    detailUrl: 'https://rukminim1.flixcart.com/image/416/416/kl6wx3k0/sandwich-maker/8/r/d/sandwich-01-flipkart-smartbuy-original-imagydds4zthxt8z.jpeg?q=70',
    gallery: [
      'https://rukminim1.flixcart.com/image/416/416/kl6wx3k0/sandwich-maker/8/r/d/sandwich-01-flipkart-smartbuy-original-imagydds4zthxt8z.jpeg?q=70'
    ],
    title: {
      shortTitle: 'SmartBuy Sandwich Grill',
      longTitle: 'Flipkart SmartBuy Classic Non-Stick Sandwich Grill Toaster (Black)'
    },
    brand: 'SmartBuy',
    category: 'home-kitchen',
    subCategory: 'kitchen',
    price: { mrp: 1499, cost: 899, discount: '40% off' },
    discountPercent: 40,
    rating: 4.2,
    reviewCount: 3410,
    stock: 22,
    assured: true,
    ram: '',
    sizes: ['2-Slice'],
    highlights: [
      'Non-Stick Coated Grill Plates for Easy Cleaning',
      'Power & Ready Light Indicators',
      'Heat-Resistant Bakelite Body',
      '1 Year Brand Warranty'
    ],
    offers: DEFAULT_OFFERS,
    specifications: [
      { label: 'Power Input', value: '750 W' },
      { label: 'Plate Type', value: 'Grill' }
    ],
    description: 'Make crisp grilled sandwiches in minutes with uniform heating and non-stick plates.',
    discountTag: '40% Off',
    tagline: 'Prestige, Nova & more',
    seller: 'SuperComNet',
    reviews: []
  },
  {
    id: 'fk-home-03',
    url: 'https://rukminim1.flixcart.com/image/612/612/k0cqqvk0/bottle/4/v/c/1000-venice-fridge-water-bottles-120-cello-original-imafk5tysrejtyhj.jpeg?q=70',
    detailUrl: 'https://rukminim1.flixcart.com/image/612/612/k0cqqvk0/bottle/4/v/c/1000-venice-fridge-water-bottles-120-cello-original-imafk5tysrejtyhj.jpeg?q=70',
    gallery: [
      'https://rukminim1.flixcart.com/image/612/612/k0cqqvk0/bottle/4/v/c/1000-venice-fridge-water-bottles-120-cello-original-imafk5tysrejtyhj.jpeg?q=70'
    ],
    title: {
      shortTitle: 'Cello Fridge Bottles',
      longTitle: 'Cello Venice BPA-Free Fridge Water Bottle Set (1000 ml)'
    },
    brand: 'Cello',
    category: 'home-kitchen',
    subCategory: 'cookware',
    price: { mrp: 500, cost: 199, discount: '60% off' },
    discountPercent: 60,
    rating: 4.5,
    reviewCount: 6200,
    stock: 60,
    assured: true,
    ram: '',
    sizes: ['1000 ml'],
    highlights: [
      '100% Food Grade BPA-Free PET Material',
      'Leak-Proof Flip Cap Design',
      'Fits Easily in Refrigerator Door Racks'
    ],
    offers: DEFAULT_OFFERS,
    specifications: [
      { label: 'Capacity', value: '1000 ml' },
      { label: 'Material', value: 'Food Grade Plastic' }
    ],
    description: 'Crystal clear, odor-free, break-resistant fridge water bottle for everyday hydration.',
    discountTag: '60% Off',
    tagline: 'Daily Essentials',
    seller: 'RetailNet',
    reviews: []
  },
  {
    id: 'fk-home-04',
    url: 'https://rukminim1.flixcart.com/image/612/612/kj0bp8w0/cookware-set/j/g/d/power-wonderchef-original-imafyzbgctdcz3dh.jpeg?q=70',
    detailUrl: 'https://rukminim1.flixcart.com/image/612/612/kj0bp8w0/cookware-set/j/g/d/power-wonderchef-original-imafyzbgctdcz3dh.jpeg?q=70',
    gallery: [
      'https://rukminim1.flixcart.com/image/612/612/kj0bp8w0/cookware-set/j/g/d/power-wonderchef-original-imafyzbgctdcz3dh.jpeg?q=70'
    ],
    title: {
      shortTitle: 'Wonderchef Cookware',
      longTitle: 'Wonderchef Power Induction Bottom Non-Stick Cookware Set (3-Piece)'
    },
    brand: 'Wonderchef',
    category: 'home-kitchen',
    subCategory: 'cookware',
    price: { mrp: 2499, cost: 1249, discount: '50% off' },
    discountPercent: 50,
    rating: 4.4,
    reviewCount: 2150,
    stock: 19,
    assured: true,
    ram: '',
    sizes: ['3-Piece Set'],
    highlights: [
      'PFOA-Free 5-Layer Non-Stick Coating',
      'Compatible with Gas Stove & Induction Cooktops',
      'Ergonomic Stay-Cool Soft Touch Handles'
    ],
    offers: DEFAULT_OFFERS,
    specifications: [
      { label: 'Base Type', value: 'Induction Bottom' },
      { label: 'Material', value: 'Virgin Aluminium' }
    ],
    description: 'Cook healthier meals with minimal oil using Wonderchef induction-friendly non-stick cookware.',
    discountTag: 'Half Price',
    tagline: 'Kitchen Bestseller',
    seller: 'SuperComNet',
    reviews: []
  },
  {
    id: 'fk-app-01',
    url: 'https://rukminim1.flixcart.com/image/312/312/kbs9k7k0/television/c/j/3/samsung-ua32t4340akxxl-original-imaft25qdysfsq7k.jpeg?q=70',
    detailUrl: 'https://rukminim1.flixcart.com/image/416/416/kbs9k7k0/television/c/j/3/samsung-ua32t4340akxxl-original-imaft25qdysfsq7k.jpeg?q=70',
    gallery: [
      'https://rukminim1.flixcart.com/image/416/416/kbs9k7k0/television/c/j/3/samsung-ua32t4340akxxl-original-imaft25qdysfsq7k.jpeg?q=70'
    ],
    title: {
      shortTitle: 'Samsung 32" Smart TV',
      longTitle: 'SAMSUNG 80 cm (32 inch) HD Ready LED Smart Tizen TV'
    },
    brand: 'SAMSUNG',
    category: 'appliances',
    subCategory: 'televisions',
    price: { mrp: 20900, cost: 15999, discount: '23% off' },
    discountPercent: 23,
    rating: 4.6,
    reviewCount: 7450,
    stock: 11,
    assured: true,
    ram: '',
    sizes: ['32 inch', '43 inch'],
    highlights: [
      'Supported Apps: Netflix, Prime Video, Disney+ Hotstar, YouTube',
      'Operating System: Tizen Smart OS',
      'Resolution: HD Ready 1366 x 768 Pixels',
      'Sound Output: 20 W Dolby Digital Plus | Refresh Rate: 60 Hz'
    ],
    offers: DEFAULT_OFFERS,
    specifications: [
      { label: 'Display Size', value: '80 cm (32 inch)' },
      { label: 'HDMI / USB Ports', value: '2 HDMI | 1 USB' },
      { label: 'Warranty', value: '1 Year Comprehensive + 1 Year on Panel' }
    ],
    description: 'Enjoy crisp PurColor visuals, built-in Content Guide, and seamless screen mirroring with Samsung Smart TV.',
    discountTag: 'Save Rs. 4,901',
    tagline: 'Top Rated TV',
    seller: 'OmniTechRetail',
    reviews: []
  },
  {
    id: 'fk-app-02',
    url: 'https://rukminim1.flixcart.com/image/312/312/kae95e80/television/f/6/y/realme-tv-32-original-imafrz79pweqeafh.jpeg?q=70',
    detailUrl: 'https://rukminim1.flixcart.com/image/416/416/kae95e80/television/f/6/y/realme-tv-32-original-imafrz79pweqeafh.jpeg?q=70',
    gallery: [
      'https://rukminim1.flixcart.com/image/416/416/kae95e80/television/f/6/y/realme-tv-32-original-imafrz79pweqeafh.jpeg?q=70'
    ],
    title: {
      shortTitle: 'realme 32" Android TV',
      longTitle: 'realme 80 cm (32 inch) HD Ready LED Smart Android TV'
    },
    brand: 'realme',
    category: 'appliances',
    subCategory: 'televisions',
    price: { mrp: 17999, cost: 13499, discount: '25% off' },
    discountPercent: 25,
    rating: 4.3,
    reviewCount: 5300,
    stock: 16,
    assured: true,
    ram: '',
    sizes: ['32 inch'],
    highlights: [
      'Official Android TV with Google Assistant & Chromecast Built-in',
      '24W Quad Stereo Speakers with Dolby Audio',
      'Chroma Boost Picture Engine | Bezel-less Design'
    ],
    offers: DEFAULT_OFFERS,
    specifications: [
      { label: 'HDMI / USB', value: '3 HDMI | 2 USB' },
      { label: 'Speaker Output', value: '24 W' }
    ],
    description: 'Immersive bezel-less smart TV featuring quad stereo speakers and Google Play Store access.',
    discountTag: '25% Off',
    tagline: 'Smart Android TV',
    seller: 'OmniTechRetail',
    reviews: []
  },
  {
    id: 'fk-app-03',
    url: 'https://rukminim1.flixcart.com/image/150/150/kk01pjk0/fan/d/d/l/tiktik-quiet-portable-table-fan-zigma-original-imafzg7ftzuckpad.jpeg?q=70',
    detailUrl: 'https://rukminim1.flixcart.com/image/416/416/kk01pjk0/fan/d/d/l/tiktik-quiet-portable-table-fan-zigma-original-imafzg7ftzuckpad.jpeg?q=70',
    gallery: [
      'https://rukminim1.flixcart.com/image/416/416/kk01pjk0/fan/d/d/l/tiktik-quiet-portable-table-fan-zigma-original-imafzg7ftzuckpad.jpeg?q=70'
    ],
    title: {
      shortTitle: 'High Speed Table Fan',
      longTitle: 'Zigma Quiet Portable 300 mm Ultra High Speed 3 Blade Table Fan (Black)'
    },
    brand: 'Zigma',
    category: 'appliances',
    subCategory: 'cooling',
    price: { mrp: 2250, cost: 1199, discount: '46% off' },
    discountPercent: 46,
    rating: 4.1,
    reviewCount: 920,
    stock: 28,
    assured: false,
    ram: '',
    sizes: ['300 mm'],
    highlights: [
      'High-Velocity 3-Blade Copper Motor',
      'Whisper Quiet Operation for Study & Bedroom',
      '2-Speed Adjustable Control'
    ],
    offers: DEFAULT_OFFERS,
    specifications: [
      { label: 'Sweep Size', value: '300 mm' },
      { label: 'Blades', value: '3 ABS Blades' }
    ],
    description: 'Compact desk and bedside cooling fan engineered with durable ABS blades and steady airflow.',
    discountTag: 'Min 40% Off',
    tagline: 'Summer Essential',
    seller: 'RetailNet',
    reviews: []
  },
  {
    id: 'fk-fit-01',
    url: 'https://rukminim1.flixcart.com/image/150/150/kohigsw0/resistance-tube/c/s/e/new-adjustable-single-resistance-tube-multicolor-na-ajro-deal-original-imag2xg88mhmwxz5.jpeg?q=70',
    detailUrl: 'https://rukminim1.flixcart.com/image/416/416/kohigsw0/resistance-tube/c/s/e/new-adjustable-single-resistance-tube-multicolor-na-ajro-deal-original-imag2xg88mhmwxz5.jpeg?q=70',
    gallery: [
      'https://rukminim1.flixcart.com/image/416/416/kohigsw0/resistance-tube/c/s/e/new-adjustable-single-resistance-tube-multicolor-na-ajro-deal-original-imag2xg88mhmwxz5.jpeg?q=70'
    ],
    title: {
      shortTitle: 'Resistance Toning Tube',
      longTitle: 'AJRO DEAL Heavy Duty Adjustable Resistance Exercise Tube (Multicolor)'
    },
    brand: 'AJRO DEAL',
    category: 'fitness',
    subCategory: 'fitness-gear',
    price: { mrp: 499, cost: 169, discount: '66% off' },
    discountPercent: 66,
    rating: 4.2,
    reviewCount: 4100,
    stock: 55,
    assured: true,
    ram: '',
    sizes: ['Standard'],
    highlights: [
      'Natural Latex Resistance Band for Full-Body Workouts',
      'Cushioned Non-Slip Foam Handles',
      'Lightweight & Portable Home Gym Gear'
    ],
    offers: DEFAULT_OFFERS,
    specifications: [
      { label: 'Material', value: 'Natural Latex & Foam' },
      { label: 'Ideal For', value: 'Men & Women' }
    ],
    description: 'Tone arms, shoulders, chest, and legs effortlessly at home with durable latex resistance tubing.',
    discountTag: 'Upto 66% Off',
    tagline: 'Deal of the Day',
    seller: 'FitnessMart',
    reviews: []
  },
  {
    id: 'fk-fit-02',
    url: 'https://rukminim1.flixcart.com/image/416/416/k3uhhu80/hair-dryer/n/m/t/nova-2800-w-professional-nhp-8220-original-imafmvwfhmzsxdrw.jpeg?q=70',
    detailUrl: 'https://rukminim1.flixcart.com/image/416/416/k3uhhu80/hair-dryer/n/m/t/nova-2800-w-professional-nhp-8220-original-imafmvwfhmzsxdrw.jpeg?q=70',
    gallery: [
      'https://rukminim1.flixcart.com/image/416/416/k3uhhu80/hair-dryer/n/m/t/nova-2800-w-professional-nhp-8220-original-imafmvwfhmzsxdrw.jpeg?q=70'
    ],
    title: {
      shortTitle: 'Nova NHP 8220 Dryer',
      longTitle: 'Nova Professional NHP 8220 Hair Dryer (1800 W, Black & Pink)'
    },
    brand: 'Nova',
    category: 'fitness',
    subCategory: 'personal-care',
    price: { mrp: 1899, cost: 1124, discount: '40% off' },
    discountPercent: 40,
    rating: 4.3,
    reviewCount: 5600,
    stock: 35,
    assured: true,
    ram: '',
    sizes: ['1800 W'],
    highlights: [
      '1800W Powerful Salon-Style Airflow',
      '2 Speed & 3 Heat Settings with Cool Shot Button',
      'Overheat Protection with Concentrator Nozzle'
    ],
    offers: DEFAULT_OFFERS,
    specifications: [
      { label: 'Wattage', value: '1800 W' },
      { label: 'Cord Length', value: '1.8 m' }
    ],
    description: 'Fast, gentle hair drying and styling with detachable nozzle and Ehd+ thermal protection.',
    discountTag: 'From Rs. 499',
    tagline: 'Nova, Philips & more',
    seller: 'RetailNet',
    reviews: []
  },
  {
    id: 'fk-fash-m1',
    url: '/images/products/men1.webp',
    detailUrl: '/images/products/men1.webp',
    gallery: ['/images/products/men1.webp'],
    title: {
      shortTitle: 'Men Slim Cotton Shirt',
      longTitle: 'Roadster Men Solid Casual Cotton Full-Sleeve Shirt (Olive)'
    },
    brand: 'Roadster',
    category: 'fashion',
    subCategory: 'men',
    price: { mrp: 1799, cost: 749, discount: '58% off' },
    discountPercent: 58,
    rating: 4.4,
    reviewCount: 1820,
    stock: 40,
    assured: true,
    ram: '',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    highlights: [
      '100% Breathable Pure Cotton Fabric',
      'Tailored Slim Fit with Spread Collar',
      'Machine Washable & Fade Resistant'
    ],
    offers: DEFAULT_OFFERS,
    specifications: [
      { label: 'Fabric', value: '100% Cotton' },
      { label: 'Fit', value: 'Slim Fit' },
      { label: 'Sleeve', value: 'Full Sleeve' }
    ],
    description: 'Classic everyday casual shirt tailored for comfort at work and weekend outings.',
    discountTag: 'Min 50% Off',
    tagline: 'Men Fashion',
    seller: 'FashionHub',
    reviews: []
  },
  {
    id: 'fk-fash-m2',
    url: '/images/products/men2.jpg',
    detailUrl: '/images/products/men2.jpg',
    gallery: ['/images/products/men2.jpg'],
    title: {
      shortTitle: 'Men Denim Jacket',
      longTitle: 'HRX Men Washed Casual Denim Bomber Jacket (Blue)'
    },
    brand: 'HRX',
    category: 'fashion',
    subCategory: 'men',
    price: { mrp: 2999, cost: 1399, discount: '53% off' },
    discountPercent: 53,
    rating: 4.5,
    reviewCount: 1120,
    stock: 24,
    assured: true,
    ram: '',
    sizes: ['S', 'M', 'L', 'XL'],
    highlights: [
      'Heavyweight Stretch Denim Blend',
      'Twin Chest Flap Pockets & Side Welt Pockets',
      'All-Season Layering Essential'
    ],
    offers: DEFAULT_OFFERS,
    specifications: [
      { label: 'Fabric', value: 'Cotton Denim' },
      { label: 'Closure', value: 'Buttoned Front' }
    ],
    description: 'Versatile washed denim jacket designed for casual street style and crisp evenings.',
    discountTag: 'Flat 53% Off',
    tagline: 'Top Selection',
    seller: 'FashionHub',
    reviews: []
  },
  {
    id: 'fk-fash-m3',
    url: '/images/products/men5.webp',
    detailUrl: '/images/products/men5.webp',
    gallery: ['/images/products/men5.webp'],
    title: {
      shortTitle: 'Men Polo T-Shirt',
      longTitle: 'Allen Solly Men Solid Polo Collar Cotton T-Shirt (Navy)'
    },
    brand: 'Allen Solly',
    category: 'fashion',
    subCategory: 'men',
    price: { mrp: 1299, cost: 599, discount: '53% off' },
    discountPercent: 53,
    rating: 4.3,
    reviewCount: 3420,
    stock: 50,
    assured: true,
    ram: '',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    highlights: [
      'Soft Pique Knit Cotton',
      'Ribbed Polo Collar & Two-Button Placket',
      'Ideal for Smart Casual Wear'
    ],
    offers: DEFAULT_OFFERS,
    specifications: [
      { label: 'Fabric', value: 'Cotton Blend' },
      { label: 'Pattern', value: 'Solid' }
    ],
    description: 'Breathable pique knit polo designed for smart casual office and weekend wear.',
    discountTag: 'Under Rs. 599',
    tagline: 'Best Seller',
    seller: 'FashionHub',
    reviews: []
  },
  {
    id: 'fk-fash-w1',
    url: '/images/products/women1.jfif',
    detailUrl: '/images/products/women1.jfif',
    gallery: ['/images/products/women1.jfif'],
    title: {
      shortTitle: 'Women Printed Kurti',
      longTitle: 'Libas Women Floral Printed Straight Cotton Kurti'
    },
    brand: 'Libas',
    category: 'fashion',
    subCategory: 'women',
    price: { mrp: 1599, cost: 649, discount: '59% off' },
    discountPercent: 59,
    rating: 4.6,
    reviewCount: 2890,
    stock: 36,
    assured: true,
    ram: '',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    highlights: [
      'Pure Cambric Cotton for All-Day Comfort',
      'Three-Quarter Sleeves with Side Slits',
      'Colorfast Ethnic Print'
    ],
    offers: DEFAULT_OFFERS,
    specifications: [
      { label: 'Fabric', value: 'Pure Cotton' },
      { label: 'Length', value: 'Calf Length' }
    ],
    description: 'Lightweight printed straight kurti crafted from soft cotton for festive and daily wear.',
    discountTag: 'Extra 10% Off',
    tagline: 'Women Ethnic',
    seller: 'EthnicStore',
    reviews: []
  },
  {
    id: 'fk-fash-w2',
    url: '/images/products/women2.jpg',
    detailUrl: '/images/products/women2.jpg',
    gallery: ['/images/products/women2.jpg'],
    title: {
      shortTitle: 'Women Casual Top',
      longTitle: 'Tokyo Talkies Women Regular Fit Stylish Casual Top'
    },
    brand: 'Tokyo Talkies',
    category: 'fashion',
    subCategory: 'women',
    price: { mrp: 1199, cost: 499, discount: '58% off' },
    discountPercent: 58,
    rating: 4.4,
    reviewCount: 1750,
    stock: 44,
    assured: true,
    ram: '',
    sizes: ['S', 'M', 'L', 'XL'],
    highlights: [
      'Soft Georgette & Viscose Blend',
      'Relaxed Breathable Fit',
      'Pairs Effortlessly with Jeans or Trousers'
    ],
    offers: DEFAULT_OFFERS,
    specifications: [
      { label: 'Fabric', value: 'Viscose Blend' },
      { label: 'Neck', value: 'Round Neck' }
    ],
    description: 'Chic everyday top tailored for comfortable movement and effortless style.',
    discountTag: 'Under Rs. 499',
    tagline: 'Trending Styles',
    seller: 'FashionHub',
    reviews: []
  },
  {
    id: 'fk-fash-w3',
    url: '/images/products/women4.webp',
    detailUrl: '/images/products/women4.webp',
    gallery: ['/images/products/women4.webp'],
    title: {
      shortTitle: 'Women A-Line Dress',
      longTitle: 'Sassafras Women Fit & Flare Midi Casual Dress'
    },
    brand: 'Sassafras',
    category: 'fashion',
    subCategory: 'women',
    price: { mrp: 2199, cost: 949, discount: '56% off' },
    discountPercent: 56,
    rating: 4.5,
    reviewCount: 1380,
    stock: 20,
    assured: true,
    ram: '',
    sizes: ['S', 'M', 'L', 'XL'],
    highlights: [
      'Structured Crepe Fabric with Soft Lining',
      'Flattering A-Line Silhouette',
      'Easy Care Machine Wash'
    ],
    offers: DEFAULT_OFFERS,
    specifications: [
      { label: 'Fabric', value: 'Polyester Crepe' },
      { label: 'Length', value: 'Midi' }
    ],
    description: 'Graceful fit-and-flare dress ideal for casual brunches and evening gatherings.',
    discountTag: '56% Off',
    tagline: 'New Collection',
    seller: 'FashionHub',
    reviews: []
  },
  {
    id: 'fk-fash-k1',
    url: '/images/products/kid1.jpg',
    detailUrl: '/images/products/kid1.jpg',
    gallery: ['/images/products/kid1.jpg'],
    title: {
      shortTitle: 'Kids Hoodie Set',
      longTitle: 'YK Boys & Girls Cotton Fleece Printed Hoodie Sweatshirt'
    },
    brand: 'YK Kids',
    category: 'fashion',
    subCategory: 'kids',
    price: { mrp: 1299, cost: 549, discount: '57% off' },
    discountPercent: 57,
    rating: 4.5,
    reviewCount: 960,
    stock: 30,
    assured: true,
    ram: '',
    sizes: ['4-5Y', '6-7Y', '8-9Y', '10-11Y'],
    highlights: [
      'Soft Brushed Cotton Fleece',
      'Skin-Friendly Ribbed Cuffs & Hood',
      'Durable Stitching for Active Play'
    ],
    offers: DEFAULT_OFFERS,
    specifications: [
      { label: 'Fabric', value: 'Cotton Fleece' },
      { label: 'Ideal For', value: 'Kids' }
    ],
    description: 'Warm and cozy everyday sweatshirt crafted from skin-safe brushed cotton.',
    discountTag: 'Kids Special',
    tagline: 'Kids Wear',
    seller: 'KidsWorld',
    reviews: []
  },
  {
    id: 'fk-fash-k2',
    url: '/images/products/kid4.webp',
    detailUrl: '/images/products/kid4.webp',
    gallery: ['/images/products/kid4.webp'],
    title: {
      shortTitle: 'Kids Casual Jacket',
      longTitle: 'U.S. Polo Assn. Kids Quilted Casual Jacket'
    },
    brand: 'U.S. Polo Assn.',
    category: 'fashion',
    subCategory: 'kids',
    price: { mrp: 2499, cost: 1099, discount: '56% off' },
    discountPercent: 56,
    rating: 4.6,
    reviewCount: 610,
    stock: 18,
    assured: true,
    ram: '',
    sizes: ['4-5Y', '6-7Y', '8-9Y', '10-11Y'],
    highlights: [
      'Lightweight Insulated Padding',
      'Smooth Front Zip Closure',
      'Dual Side Pockets'
    ],
    offers: DEFAULT_OFFERS,
    specifications: [
      { label: 'Fabric', value: 'Nylon Shell with Polyfill' },
      { label: 'Closure', value: 'Zipper' }
    ],
    description: 'Lightweight padded jacket keeping kids warm without restricting play.',
    discountTag: '56% Off',
    tagline: 'Top Rated Kids',
    seller: 'KidsWorld',
    reviews: []
  }
];

async function createInitialUsers() {
  const adminPasswordHash = await bcrypt.hash('Admin@123', 10);
  const userPasswordHash = await bcrypt.hash('Vishal@123', 10);

  return [
    {
      id: 'user-vishal-01',
      firstName: 'Vishal',
      lastName: 'Kumar',
      username: 'vishal',
      email: 'vishal@example.com',
      passwordHash: userPasswordHash,
      phone: '9876543210',
      role: 'user',
      addresses: [
        {
          id: 'addr-1',
          name: 'Vishal Kumar',
          mobileNumber: '9876543210',
          pinCode: '110001',
          locality: 'Connaught Place',
          address: 'B-42, Regal Building, New Delhi',
          cityDistrictTown: 'New Delhi',
          state: 'Delhi',
          landmark: 'Near Metro Gate 2',
          alternatePhone: '',
          addressType: 'home'
        }
      ],
      wishlist: ['fk-mob-01', 'fk-elec-01']
    },
    {
      id: 'user-admin-01',
      firstName: 'Vishal',
      lastName: 'Admin',
      username: 'admin',
      email: 'admin@flipkartclone.in',
      passwordHash: adminPasswordHash,
      phone: '9999999999',
      role: 'admin',
      addresses: [],
      wishlist: []
    }
  ];
}

module.exports = {
  CATEGORIES,
  PRODUCTS,
  DEFAULT_OFFERS,
  createInitialUsers
};
