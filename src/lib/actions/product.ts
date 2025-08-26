// Tipos simples para exibição de produtos
export type ProductListItem = {
  id: string;
  name: string;
  imageUrl: string | null;
  minPrice: number | null;
  maxPrice: number | null;
  createdAt: Date;
  subtitle?: string | null;
};

export type ProductVariant = {
  id: string;
  productId: string;
  size: string;
  color: string;
  price: number;
  stock: number;
  isDefault: boolean;
};

export type ProductImage = {
  id: string;
  productId: string;
  url: string;
  alt: string | null;
  order: number;
};

export type Brand = {
  id: string;
  name: string;
  logoUrl: string | null;
};

export type Category = {
  id: string;
  name: string;
  description: string | null;
};

export type Gender = {
  id: string;
  name: string;
};

export type FullProduct = {
  product: {
    id: string;
    name: string;
    description: string | null;
    brandId: string | null;
    categoryId: string | null;
    genderId: string | null;
    isPublished: boolean;
    defaultVariantId: string | null;
    createdAt: Date;
    updatedAt: Date;
    brand?: Brand | null;
    category?: Category | null;
    gender?: Gender | null;
  };
  variants: ProductVariant[];
  images: ProductImage[];
};

export type Review = {
  id: string;
  author: string;
  rating: number;
  title?: string;
  content: string;
  createdAt: string;
};

export type RecommendedProduct = {
  id: string;
  title: string;
  price: number | null;
  imageUrl: string;
};

export type GetAllProductsResult = {
  products: ProductListItem[];
  totalCount: number;
};

// Dados mock para desenvolvimento
const mockProducts: ProductListItem[] = [
  {
    id: "1",
    name: "Nike Air Force 1 Mid '07",
    imageUrl: "/shoes/shoe-1.jpg",
    minPrice: 98,
    maxPrice: 98,
    createdAt: new Date("2024-01-01"),
    subtitle: "Men's Shoes",
  },
  {
    id: "2",
    name: "Nike Court Vision Low Next Nature",
    imageUrl: "/shoes/shoe-2.webp",
    minPrice: 98,
    maxPrice: 98,
    createdAt: new Date("2024-01-02"),
    subtitle: "Men's Shoes",
  },
  {
    id: "3",
    name: "Nike Dunk Low Retro",
    imageUrl: "/shoes/shoe-3.webp",
    minPrice: 98,
    maxPrice: 98,
    createdAt: new Date("2024-01-03"),
    subtitle: "Men's Shoes",
  },
];

const mockFullProduct: FullProduct = {
  product: {
    id: "1",
    name: "Nike Air Force 1 Mid '07",
    description:
      "The radiance lives on in the Nike Air Force 1 Mid '07, the basketball original that puts a fresh spin on what you know best.",
    brandId: "nike-1",
    categoryId: "shoes-1",
    genderId: "men-1",
    isPublished: true,
    defaultVariantId: "variant-1",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
    brand: { id: "nike-1", name: "Nike", logoUrl: "/logo.svg" },
    category: {
      id: "shoes-1",
      name: "Shoes",
      description: "Athletic footwear",
    },
    gender: { id: "men-1", name: "Men" },
  },
  variants: [
    {
      id: "variant-1",
      productId: "1",
      size: "9",
      color: "White",
      price: 98,
      stock: 10,
      isDefault: true,
    },
    {
      id: "variant-2",
      productId: "1",
      size: "10",
      color: "White",
      price: 98,
      stock: 8,
      isDefault: false,
    },
  ],
  images: [
    {
      id: "img-1",
      productId: "1",
      url: "/shoes/shoe-1.jpg",
      alt: "Nike Air Force 1 Mid '07 - White",
      order: 1,
    },
  ],
};

const mockReviews: Review[] = [
  {
    id: "review-1",
    author: "John D.",
    rating: 5,
    title: "Great quality shoes!",
    content: "Love these shoes, very comfortable and stylish.",
    createdAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "review-2",
    author: "Sarah M.",
    rating: 4,
    content: "Good fit and nice design. Would recommend.",
    createdAt: "2024-01-10T14:20:00Z",
  },
];

const mockRecommendedProducts: RecommendedProduct[] = [
  {
    id: "2",
    title: "Nike Court Vision Low",
    price: 98,
    imageUrl: "/shoes/shoe-2.webp",
  },
  {
    id: "3",
    title: "Nike Dunk Low Retro",
    price: 98,
    imageUrl: "/shoes/shoe-3.webp",
  },
];

export async function getAllProducts(): Promise<GetAllProductsResult> {
  // Retorna dados mock simples para exibição
  return {
    products: mockProducts,
    totalCount: mockProducts.length,
  };
}

export async function getProduct(
  productId: string
): Promise<FullProduct | null> {
  // Retorna dados mock simples para exibição
  if (productId === "1") {
    return mockFullProduct;
  }
  return null;
}

export async function getProductReviews(): Promise<Review[]> {
  // Retorna dados mock simples para exibição
  return mockReviews;
}

export async function getRecommendedProducts(): Promise<RecommendedProduct[]> {
  // Retorna dados mock simples para exibição
  return mockRecommendedProducts;
}
