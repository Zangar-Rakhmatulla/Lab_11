export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

export const products: Product[] = [
  { id: '1', name: 'iPhone 15 Pro', price: 999, category: 'Phone', image: 'https://picsum.photos/id/160/400/400', description: 'Titanium design, A17 Pro chip, and advanced camera system.' },
  { id: '2', name: 'iPhone 14', price: 699, category: 'Phone', image: 'https://picsum.photos/id/1/400/400', description: 'Super Retina XDR display and all-day battery life.' },
  { id: '3', name: 'MacBook Air M3', price: 1099, category: 'Laptop', image: 'https://picsum.photos/id/0/400/400', description: 'Strikingly thin and fast, so you can work, play, or create anywhere.' },
  { id: '4', name: 'MacBook Pro 14', price: 1599, category: 'Laptop', image: 'https://picsum.photos/id/119/400/400', description: 'The most advanced chips for professionals. Extreme battery life.' },
  { id: '5', name: 'iPad Pro', price: 799, category: 'Tablet', image: 'https://picsum.photos/id/96/400/400', description: 'Ultimate iPad experience with the breakthrough M2 chip.' },
  { id: '6', name: 'Apple Watch Ultra', price: 799, category: 'Watch', image: 'https://picsum.photos/id/175/400/400', description: 'The most rugged and capable Apple Watch ever.' },
  { id: '7', name: 'AirPods Max', price: 549, category: 'Audio', image: 'https://picsum.photos/id/21/400/400', description: 'High-fidelity audio meets industry-leading Active Noise Cancellation.' },
  { id: '8', name: 'iMac 24', price: 1299, category: 'Desktop', image: 'https://picsum.photos/id/48/400/400', description: 'The world’s best all-in-one desktop, now supercharged by M3.' },
  { id: '9', name: 'Apple TV 4K', price: 129, category: 'Accessories', image: 'https://picsum.photos/id/250/400/400', description: 'The cinematic experience with Dolby Vision and Dolby Atmos.' },
  { id: '10', name: 'Mac Studio', price: 1999, category: 'Desktop', image: 'https://picsum.photos/id/201/400/400', description: 'A compact powerhouse that fits on your desk with M2 Max/Ultra.' },
  { id: '11', name: 'AirTag', price: 29, category: 'Accessories', image: 'https://picsum.photos/id/251/400/400', description: 'Lose your knack for losing things. Track keys, wallets, and more.' }
];