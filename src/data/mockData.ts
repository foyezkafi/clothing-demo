export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discountBadge?: string;
  description: string;
  category: string;
  images: string[];
  features: string[];
  stock: number;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  description: string;
}

export const CATEGORIES: Category[] = [
  {
    id: 'panjabi',
    name: 'Panjabi',
    image: 'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&q=80&w=800',
    description: 'Traditional elegance'
  },
  {
    id: 'trouser',
    name: 'Trouser',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=800',
    description: 'Comfort meets style'
  },
  {
    id: 'polo-shirt',
    name: 'Polo Shirt',
    image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800',
    description: 'Classic casual'
  },
  {
    id: 'sweatshirt',
    name: 'Sweatshirt',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
    description: 'Winter essentials'
  },
  {
    id: 'half-shirt',
    name: 'Half-Shirt',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=800',
    description: 'Summer favorites'
  },
  {
    id: 'hoodie',
    name: 'Hoodie',
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=800',
    description: 'Urban style'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Kafi Men’s Premium Panjabi - Royal Navy',
    price: 1650,
    originalPrice: 1850,
    discountBadge: 'New',
    description: 'Elegantly crafted traditional Panjabi with intricate thread work on the collar and cuffs.',
    category: 'panjabi',
    images: [
      'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1621335829175-95f437384d7c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Premium Cotton Silk', 'Intricate Embroidery', 'Comfort Fit'],
    stock: 20
  },
  {
    id: 'p2',
    name: 'Kafi Men’s Premium Panjabi - Ivory White',
    price: 1650,
    description: 'A classic white Panjabi made from high-quality cotton, perfect for any spiritual or cultural event.',
    category: 'panjabi',
    images: [
      'https://images.unsplash.com/photo-1621335829175-95f437384d7c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['100% Breathable Cotton', 'Simple Collar', 'Classic Cut'],
    stock: 15
  },
  {
    id: 'p3',
    name: 'Kafi Embroidered Panjabi - Charcoal',
    price: 1750,
    discountBadge: 'Best Seller',
    description: 'Modern silhouette Panjabi featuring contrast embroidery for a sharp look.',
    category: 'panjabi',
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1554568218-0f1715e72254?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Premium Blended Fabric', 'Mandarin Collar', 'Hidden Pockets'],
    stock: 10
  },
  {
    id: 'p4',
    name: 'Kafi Classic Cotton Panjabi - Maroon',
    price: 1550,
    description: 'A deep maroon Panjabi with subtle textures, designed for daily comfort.',
    category: 'panjabi',
    images: [
      'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1621335829175-95f437384d7c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['100% Rich Cotton', 'Textured Finish', 'Regular Fit'],
    stock: 18
  },
  {
    id: 't1',
    name: 'KAFI Men’s Trouser – Side Stripe Black',
    price: 1180,
    originalPrice: 1190,
    discountBadge: '৳10 OFF',
    description: 'Stylish side-stripe trousers designed for both comfort and a sharp modern look.',
    category: 'trouser',
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Stretchable Fabric', 'Side Stripe Detail', 'Slim Fit'],
    stock: 15
  },
  {
    id: 't2',
    name: 'KAFI Tailored Chino Trouser',
    price: 1071,
    originalPrice: 1190,
    discountBadge: '10% OFF',
    description: 'Our signature tailored chino, washing-tested for maximum durability and soft feel.',
    category: 'trouser',
    images: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1624371414361-e6e0efc5831f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Cotton Twill', 'Reinforced Stitching', 'Classic Design'],
    stock: 12
  },
  {
    id: 't3',
    name: 'Kafi Contrast Panel Trouser',
    price: 1290,
    description: 'Urban streetwear trouser with distinctive contrast panels and multiple utility pockets.',
    category: 'trouser',
    images: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1624371414361-e6e0efc5831f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Heavyweight Cotton', 'Contrast Panels', 'Jogger Style'],
    stock: 10
  },
  {
    id: 't4',
    name: 'Kafi Classic Cargo Trouser',
    price: 1350,
    description: 'Rugged cargo trousers with reinforced knees and ample storage.',
    category: 'trouser',
    images: [
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1624371414361-e6e0efc5831f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Military Grade Cotton', 'Utility Pockets', 'Durable'],
    stock: 16
  },
  {
    id: 'po1',
    name: 'Essential Basic V-Neck T-Shirt',
    price: 1350,
    originalPrice: 1450,
    discountBadge: '৳100 OFF',
    description: 'High-quality basic T-shirts that form the foundation of any premium wardrobe.',
    category: 'polo-shirt',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['100% Pima Cotton', 'V-Neck', 'Soft Touch'],
    stock: 25
  },
  {
    id: 'po2',
    name: 'Contrast Sleeve Polo Shirt',
    price: 1500,
    description: 'Premium pique polo with a sophisticated contrast on the sleeves and collar.',
    category: 'polo-shirt',
    images: [
      'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Honeycomb Pique', 'Double Tipped Collar', 'Athletic Cut'],
    stock: 18
  },
  {
    id: 'po3',
    name: 'Premium Chest Block Polo',
    price: 1050,
    description: 'Artfully designed polo featuring a color block pattern across the chest.',
    category: 'polo-shirt',
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1554568218-0f1715e72254?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Premium Cotton Giza', 'Block Design', 'Tagless Neck'],
    stock: 22
  },
  {
    id: 'po4',
    name: 'Kafi Signature Polo - White',
    price: 1100,
    description: 'A timeless white polo with our signature minimal embroidery.',
    category: 'polo-shirt',
    images: [
      'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['100% Combed Cotton', 'Minimalist Branding', 'Regular Fit'],
    stock: 30
  },
  {
    id: 'sw1',
    name: 'Heritage Winter Sweatshirt',
    price: 1150,
    description: 'Our heritage sweatshirt, built for comfort and designed for longevity.',
    category: 'sweatshirt',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1556821840-a197596effbc?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Heavy Fleece', 'Ribbed Hem', 'Vintage Wash'],
    stock: 30
  },
  {
    id: 'sw2',
    name: 'Oversized Street Sweat',
    price: 1250,
    description: 'Modern oversized fit with dropped shoulders for an effortless streetwear vibe.',
    category: 'sweatshirt',
    images: [
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1509948943863-af2ef4d56b5a?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Breathable Loopback', 'Oversized Fit', 'Minimalist Logo'],
    stock: 15
  },
  {
    id: 'h1',
    name: 'Premium Arctic Hoodie',
    price: 1850,
    discountBadge: 'Winter Icon',
    description: 'Extra thick, thermal insulated hoodie designed for the coldest Bangladesh winter nights.',
    category: 'hoodie',
    images: [
      'https://images.unsplash.com/photo-1556821840-a197596effbc?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1509948943863-af2ef4d56b5a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Double Lined Hood', 'Thermal Fleece', 'Reflective Branding'],
    stock: 14
  },
  {
    id: 'h2',
    name: 'Contrast Drawstring Hoodie',
    price: 1850,
    description: 'Classic hoodie updated with luxury contrast drawstrings and premium metal hardware.',
    category: 'hoodie',
    images: [
      'https://images.unsplash.com/photo-1509948943863-af2ef4d56b5a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1556821840-a197596effbc?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Metal Tip Aglets', 'Hidden Phone Pocket', 'Superior Softness'],
    stock: 10
  },
  {
    id: 'hs1',
    name: 'Kafi Tropical Print Half-Shirt',
    price: 950,
    originalPrice: 1150,
    discountBadge: 'Summer Heat',
    description: 'A vibrant tropical print shirt made from breathable rayon, perfect for beach days or casual summer outings.',
    category: 'half-shirt',
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1598961976210-ad374fe53b21?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1589310243389-96a5483213a8?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['100% Rayon', 'Breathable Fabric', 'Relaxed Fit'],
    stock: 22
  },
  {
    id: 'po5',
    name: 'Kafi Performance Tech Polo',
    price: 1450,
    description: 'Engineered for the active lifestyle, this polo features moisture-wicking technology and 4-way stretch.',
    category: 'polo-shirt',
    images: [
      'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1554568218-0f1715e72254?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Moisture Wicking', 'Quick Dry', 'Anti-Odor'],
    stock: 12
  },
  {
    id: 'h3',
    name: 'Kafi Essential Street Hoodie',
    price: 1950,
    discountBadge: 'Brand New',
    description: 'The ultimate street hoodie with a heavy-weight feel and a boxy modern silhouette.',
    category: 'hoodie',
    images: [
      'https://images.unsplash.com/photo-1556821840-a197596effbc?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1509948943863-af2ef4d56b5a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['450 GSM Cotton', 'Oversized Hood', 'Chrome Hardware'],
    stock: 8
  },
  {
    id: 't5',
    name: 'Kafi Urban Utility Pant',
    price: 1550,
    originalPrice: 1750,
    discountBadge: 'SALE',
    description: 'Technical utility pants with multiple secure pockets and an adjustable waistband for the urban explorer.',
    category: 'trouser',
    images: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1624371414361-e6e0efc5831f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Nylon Blend', 'Water Resistant', 'Tapered Cuff'],
    stock: 14
  },
  {
    id: 'p5',
    name: 'Kafi Luxury Silk Panjabi - Emerald',
    price: 2450,
    originalPrice: 2850,
    discountBadge: 'Premium',
    description: 'A luxurious silk Panjabi with detailed embroidery across the chest and back collar.',
    category: 'panjabi',
    images: [
      'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1621335829175-95f437384d7c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Pure Raw Silk', 'Gold Thread Detail', 'Bespoke Fit'],
    stock: 5
  },
  {
    id: 'p6',
    name: 'Kafi Festive Cotton Panjabi - Mustard',
    price: 1550,
    description: 'Bright and cheerful mustard Panjabi, perfect for festive celebrations and family gatherings.',
    category: 'panjabi',
    images: [
      'https://images.unsplash.com/photo-1621335829175-95f437384d7c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Handloom Cotton', 'Mandarin Collar', 'Comfortable'],
    stock: 12
  },
  {
    id: 'p7',
    name: 'Kafi Modern Minimal Panjabi',
    price: 1680,
    description: 'A clean, minimalist Panjabi for the modern man who appreciates simplicity.',
    category: 'panjabi',
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1621335829175-95f437384d7c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1554568218-0f1715e72254?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Premium Linen', 'Soft Finish', 'Tailored Cut'],
    stock: 10
  },
  {
    id: 'p8',
    name: 'Kafi Shadow Black Panjabi',
    price: 1850,
    discountBadge: 'Trending',
    description: 'An all-black masterpiece with subtle black-on-black embroidery for a mysterious look.',
    category: 'panjabi',
    images: [
      'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1621335829175-95f437384d7c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Vanta Egyptian Cotton', 'Signature Buttons', 'Luxury Feel'],
    stock: 8
  },
  {
    id: 't6',
    name: 'Kafi Relaxed Linen Trouser',
    price: 1150,
    description: 'Perfect for tropical weather, these linen trousers offer maximum airflow and relaxed style.',
    category: 'trouser',
    images: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1624371414361-e6e0efc5831f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['100% Belgian Linen', 'Drawstring Waist', 'Breathable'],
    stock: 20
  },
  {
    id: 't7',
    name: 'Kafi Executive Formal Pant',
    price: 1850,
    description: 'Sharply tailored formal pants for the professional man, crease-resistant and stylish.',
    category: 'trouser',
    images: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1624371414361-e6e0efc5831f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Wool Blend', 'Crease Resistant', 'Slim Fit'],
    stock: 15
  },
  {
    id: 't8',
    name: 'Kafi Vintage Wash Denim',
    price: 1950,
    description: 'Classic vintage-style denim with a modern stretch for all-day comfort.',
    category: 'trouser',
    images: [
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1624371414361-e6e0efc5831f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Selvedge Denim', 'Vintage Wash', 'Durable'],
    stock: 12
  },
  {
    id: 'po6',
    name: 'Kafi Summer Breeze Polo',
    price: 950,
    description: 'Lightweight and airy polo shirt designed specifically for the humid summer months.',
    category: 'polo-shirt',
    images: [
      'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Ultra-Light Fabric', 'Breathable Mesh', 'Relaxed Collar'],
    stock: 25
  },
  {
    id: 'po7',
    name: 'Kafi Retro Stripe Polo',
    price: 1250,
    description: 'A vintage-inspired polo with bold stripes and a heritage feel.',
    category: 'polo-shirt',
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1554568218-0f1715e72254?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Yarn Dyed Stripes', 'Retro Fit', 'Soft Knit'],
    stock: 14
  },
  {
    id: 'po8',
    name: 'Kafi Formal Pique Polo',
    price: 1550,
    description: 'The ultimate formal polo that can easily transition from boardroom to brunch.',
    category: 'polo-shirt',
    images: [
      'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Double Pique', 'Structured Collar', 'Elegant Look'],
    stock: 10
  }
];
