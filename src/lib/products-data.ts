// Mock product data - centralized for reuse
export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  features: string[];
  rating: number;
  reviews: number;
  inStock: boolean;
  images: string[];
}

export const productsData: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 99.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop",
    category: "Electronics",
    description: "Premium wireless headphones with active noise cancellation and superior sound quality. Perfect for music lovers and professionals.",
    features: [
      "Active Noise Cancellation",
      "40-hour battery life",
      "Bluetooth 5.0",
      "Premium sound quality",
      "Comfortable over-ear design",
      "Built-in microphone"
    ],
    rating: 4.5,
    reviews: 128,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=800&h=800&fit=crop"
    ]
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 249.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop",
    category: "Electronics",
    description: "Advanced smartwatch with fitness tracking, heart rate monitoring, and seamless smartphone integration.",
    features: [
      "Heart rate monitor",
      "GPS tracking",
      "Water resistant",
      "7-day battery life",
      "Sleep tracking",
      "Customizable watch faces"
    ],
    rating: 4.7,
    reviews: 256,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=800&h=800&fit=crop"
    ]
  },
  {
    id: 3,
    name: "Designer Sunglasses",
    price: 159.99,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&h=800&fit=crop",
    category: "Fashion",
    description: "Stylish designer sunglasses with UV protection and premium polarized lenses.",
    features: [
      "UV400 protection",
      "Polarized lenses",
      "Lightweight frame",
      "Scratch resistant",
      "Premium materials",
      "Includes case"
    ],
    rating: 4.3,
    reviews: 89,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=800&h=800&fit=crop"
    ]
  },
  {
    id: 4,
    name: "Leather Backpack",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=800&fit=crop",
    category: "Accessories",
    description: "Premium leather backpack with multiple compartments and laptop sleeve. Perfect for work or travel.",
    features: [
      "Genuine leather",
      "Laptop compartment (15\")",
      "Multiple pockets",
      "Adjustable straps",
      "Water resistant",
      "Durable construction"
    ],
    rating: 4.6,
    reviews: 174,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&h=800&fit=crop"
    ]
  },
  {
    id: 5,
    name: "Running Shoes",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop",
    category: "Sports",
    description: "High-performance running shoes with advanced cushioning and breathable design.",
    features: [
      "Advanced cushioning",
      "Breathable mesh",
      "Lightweight design",
      "Durable outsole",
      "Arch support",
      "Reflective details"
    ],
    rating: 4.8,
    reviews: 312,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop"
    ]
  },
  {
    id: 6,
    name: "Coffee Maker",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800&h=800&fit=crop",
    category: "Home",
    description: "Premium coffee maker with programmable settings and thermal carafe.",
    features: [
      "Programmable timer",
      "Thermal carafe",
      "12-cup capacity",
      "Auto shut-off",
      "Brew strength control",
      "Easy to clean"
    ],
    rating: 4.4,
    reviews: 203,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=800&fit=crop"
    ]
  },
  {
    id: 7,
    name: "Yoga Mat",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&h=800&fit=crop",
    category: "Sports",
    description: "Eco-friendly yoga mat with superior grip and cushioning for all types of yoga practice.",
    features: [
      "Eco-friendly materials",
      "Non-slip surface",
      "Extra cushioning",
      "Lightweight",
      "Easy to clean",
      "Includes carrying strap"
    ],
    rating: 4.5,
    reviews: 167,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=800&fit=crop"
    ]
  },
  {
    id: 8,
    name: "Desk Lamp",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&h=800&fit=crop",
    category: "Home",
    description: "Modern LED desk lamp with adjustable brightness and color temperature settings.",
    features: [
      "LED technology",
      "Adjustable brightness",
      "Color temperature control",
      "USB charging port",
      "Touch controls",
      "Energy efficient"
    ],
    rating: 4.6,
    reviews: 145,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1565894937956-0d8c9e9d0e79?w=800&h=800&fit=crop"
    ]
  }
];
