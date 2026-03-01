export type Brand = "nike" | "adidas" | "puma" | "new-balance";

export type Category = "men" | "women" | "unisex";

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: Brand;
  price: number;
  originalPrice?: number;
  image: string;
  category: Category;
  isNew: boolean;
  isFeatured: boolean;
  description: string;
};

export type BrandInfo = {
  id: Brand;
  name: string;
  logo: string;
  description: string;
};

export type NavLink = {
  label: string;
  href: string;
};
