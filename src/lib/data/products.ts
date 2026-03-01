import type { Product } from "@/lib/types";

export const products: Product[] = [
  // Featured
  {
    id: "1",
    slug: "nike-air-jordan",
    name: "Nike Air Jordan",
    brand: "nike",
    price: 149.99,
    originalPrice: 189.99,
    image: "/images/sneakers/featured1.png",
    category: "men",
    isNew: false,
    isFeatured: true,
    description:
      "Iconic Air Jordan sneakers combining style and performance for the modern athlete.",
  },
  {
    id: "2",
    slug: "nike-free-rn",
    name: "Nike Free RN",
    brand: "nike",
    price: 149.99,
    originalPrice: 179.99,
    image: "/images/sneakers/featured2.png",
    category: "men",
    isNew: false,
    isFeatured: true,
    description:
      "Lightweight and flexible running shoes designed for natural movement.",
  },
  {
    id: "3",
    slug: "nike-free-rn-blue",
    name: "Nike Free RN",
    brand: "nike",
    price: 149.99,
    originalPrice: 179.99,
    image: "/images/sneakers/featured3.png",
    category: "men",
    isNew: false,
    isFeatured: true,
    description:
      "The blue edition of the Nike Free RN for a fresh, clean look.",
  },

  // Women's
  {
    id: "4",
    slug: "nike-free-tr-pink",
    name: "Nike Free TR",
    brand: "nike",
    price: 129.99,
    image: "/images/sneakers/women1.png",
    category: "women",
    isNew: false,
    isFeatured: false,
    description:
      "Versatile training shoe designed for women who push their limits.",
  },
  {
    id: "5",
    slug: "nike-free-tr-coral",
    name: "Nike Free TR",
    brand: "nike",
    price: 129.99,
    image: "/images/sneakers/women2.png",
    category: "women",
    isNew: false,
    isFeatured: false,
    description: "Coral-toned training shoe with breathable mesh upper.",
  },
  {
    id: "6",
    slug: "nike-gs-pink",
    name: "Nike GS Pink",
    brand: "nike",
    price: 129.99,
    image: "/images/sneakers/women3.png",
    category: "women",
    isNew: false,
    isFeatured: false,
    description: "Grade school inspired design in a vibrant pink colorway.",
  },
  {
    id: "7",
    slug: "nike-get-5",
    name: "Nike Get 5",
    brand: "nike",
    price: 129.99,
    image: "/images/sneakers/women4.png",
    category: "women",
    isNew: false,
    isFeatured: false,
    description: "Sleek and comfortable everyday sneaker for active women.",
  },

  // New Collection
  {
    id: "8",
    slug: "adidas-superstar",
    name: "Adidas Superstar",
    brand: "adidas",
    price: 89.99,
    originalPrice: 179.99,
    image: "/images/sneakers/offert.png",
    category: "unisex",
    isNew: false,
    isFeatured: false,
    description:
      "The legendary Adidas Superstar with the iconic shell toe design.",
  },
  {
    id: "9",
    slug: "yeezy-boost-350",
    name: "Yeezy Boost SPLY-350",
    brand: "adidas",
    price: 299.99,
    image: "/images/sneakers/imghome.png",
    category: "unisex",
    isNew: true,
    isFeatured: false,
    description:
      "The iconic Yeezy Boost 350 featuring Primeknit upper and Boost cushioning.",
  },
  {
    id: "10",
    slug: "mens-collection-1",
    name: "Men's Runner",
    brand: "nike",
    price: 79.99,
    image: "/images/sneakers/new1.png",
    category: "men",
    isNew: true,
    isFeatured: false,
    description: "Classic men's running shoe built for daily comfort.",
  },
  {
    id: "11",
    slug: "new-arrival-1",
    name: "Air Max 90",
    brand: "nike",
    price: 139.99,
    image: "/images/sneakers/new2.png",
    category: "men",
    isNew: true,
    isFeatured: false,
    description: "Timeless Air Max 90 with visible Air cushioning.",
  },
  {
    id: "12",
    slug: "new-arrival-2",
    name: "Nike Blazer",
    brand: "nike",
    price: 119.99,
    image: "/images/sneakers/new3.png",
    category: "unisex",
    isNew: true,
    isFeatured: false,
    description: "Retro basketball style meets modern street fashion.",
  },
  {
    id: "13",
    slug: "new-arrival-3",
    name: "Adidas Ozweego",
    brand: "adidas",
    price: 109.99,
    image: "/images/sneakers/new4.png",
    category: "unisex",
    isNew: true,
    isFeatured: false,
    description: "Bold chunky silhouette with Adiprene cushioning.",
  },
  {
    id: "14",
    slug: "new-arrival-4",
    name: "Puma RS-X",
    brand: "puma",
    price: 99.99,
    image: "/images/sneakers/new5.png",
    category: "men",
    isNew: true,
    isFeatured: false,
    description: "Retro-futuristic design with RS cushioning technology.",
  },
];

export function getFeaturedProducts() {
  return products.filter((p) => p.isFeatured);
}

export function getWomensProducts() {
  return products.filter((p) => p.category === "women");
}

export function getNewProducts() {
  return products.filter((p) => p.isNew);
}

export function getProductsByBrand(brand: string) {
  return products.filter((p) => p.brand === brand);
}
