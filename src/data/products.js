import {
  FiBookOpen,
  FiCamera,
  FiCoffee,
  FiHeart,
  FiHome,
  FiMonitor,
  FiShoppingBag,
  FiZap,
} from 'react-icons/fi'

export const categories = [
  { name: 'Electronics', icon: FiMonitor, tone: 'from-cyan-500 to-blue-600' },
  { name: 'Fashion', icon: FiShoppingBag, tone: 'from-rose-500 to-pink-600' },
  { name: 'Home & Kitchen', icon: FiHome, tone: 'from-emerald-500 to-teal-600' },
  { name: 'Books', icon: FiBookOpen, tone: 'from-amber-500 to-orange-600' },
  { name: 'Sports', icon: FiZap, tone: 'from-lime-500 to-green-600' },
  { name: 'Beauty', icon: FiHeart, tone: 'from-fuchsia-500 to-violet-600' },
  { name: 'Cameras', icon: FiCamera, tone: 'from-slate-500 to-zinc-700' },
  { name: 'Gourmet', icon: FiCoffee, tone: 'from-red-500 to-yellow-600' },
]

export const banners = [
  {
    eyebrow: 'Prime Day Preview',
    title: 'Deals that arrive before the weekend',
    copy: 'Save across tech, kitchen, fashion, and everyday essentials with fast delivery.',
    cta: 'Shop deals',
    image:
      'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1600&q=80',
  },
  {
    eyebrow: 'Work Smarter',
    title: 'Upgrade your desk with premium gear',
    copy: 'Curated monitors, keyboards, headphones, and ergonomic essentials.',
    cta: 'Explore electronics',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80',
  },
  {
    eyebrow: 'Home Refresh',
    title: 'Make every room feel ready',
    copy: 'Modern storage, lighting, cookware, and cozy accents for less.',
    cta: 'Refresh home',
    image:
      'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1600&q=80',
  },
]

export const products = [
  {
    id: 'p-001',
    title: 'EchoSphere Studio Smart Speaker with Spatial Audio',
    category: 'Electronics',
    price: 12999,
    mrp: 17999,
    rating: 4.7,
    reviews: 18420,
    discount: 28,
    stock: 34,
    badge: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Room-filling sound, voice assistance, smart home controls, and a refined fabric finish for modern interiors.',
  },
  {
    id: 'p-002',
    title: 'AeroBook Pro 14-inch Laptop, 16GB RAM, 1TB SSD',
    category: 'Electronics',
    price: 119990,
    mrp: 149990,
    rating: 4.8,
    reviews: 9420,
    discount: 20,
    stock: 11,
    badge: 'Limited Deal',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1484788984921-03950022c9ef?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'A lightweight performance laptop with a bright display, all-day battery, and fast storage for creators and developers.',
  },
  {
    id: 'p-003',
    title: 'CloudStep Running Shoes with Responsive Foam',
    category: 'Fashion',
    price: 2499,
    mrp: 5999,
    rating: 4.5,
    reviews: 6731,
    discount: 38,
    stock: 62,
    badge: 'Top Rated',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Breathable knit uppers, responsive cushioning, and everyday styling designed for runs, walks, and commutes.',
  },
  {
    id: 'p-004',
    title: 'Nordic Ceramic Cookware Set, 10 Pieces',
    category: 'Home & Kitchen',
    price: 7999,
    mrp: 12999,
    rating: 4.6,
    reviews: 3821,
    discount: 32,
    stock: 19,
    badge: 'Deal',
    image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1556911073-38141963c9e0?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Nonstick ceramic cookware with even heat distribution, stay-cool handles, and an induction-ready base.',
  },
  {
    id: 'p-005',
    title: 'The Product Mindset: Building Better Digital Experiences',
    category: 'Books',
    price: 449,
    mrp: 799,
    rating: 4.9,
    reviews: 2214,
    discount: 34,
    stock: 90,
    badge: 'Editor Pick',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'A practical guide to product thinking, design systems, customer research, and cross-functional execution.',
  },
  {
    id: 'p-006',
    title: 'PulseFit Smartwatch with AMOLED Display',
    category: 'Sports',
    price: 5999,
    mrp: 9999,
    rating: 4.4,
    reviews: 7612,
    discount: 24,
    stock: 28,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Track workouts, sleep, recovery, calls, and notifications with a crisp AMOLED screen and durable shell.',
  },
  {
    id: 'p-007',
    title: 'LuxeGlow Vitamin C Serum and Hydration Set',
    category: 'Beauty',
    price: 1299,
    mrp: 2499,
    rating: 4.3,
    reviews: 4980,
    discount: 38,
    stock: 55,
    badge: 'Clean Beauty',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Dermatologist-inspired daily essentials with brightening serum, moisturizer, and SPF-friendly formulas.',
  },
  {
    id: 'p-008',
    title: 'FocusFrame 4K Mirrorless Camera Creator Kit',
    category: 'Cameras',
    price: 74990,
    mrp: 99990,
    rating: 4.7,
    reviews: 3122,
    discount: 18,
    stock: 8,
    badge: 'Creator Choice',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1495121553079-4c61bcce1894?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'A compact 4K camera bundle with fast autofocus, flip screen, and creator-ready microphone accessories.',
  },
]

export const reviews = [
  { name: 'Maya Chen', rating: 5, text: 'Premium feel, fast shipping, and the product quality exceeded expectations.' },
  { name: 'Jordan Patel', rating: 4, text: 'Solid value for the price. Packaging and delivery were both excellent.' },
  { name: 'Avery Smith', rating: 5, text: 'Exactly the kind of polished shopping flow I expect from a modern store.' },
]
