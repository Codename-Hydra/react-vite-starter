export type Language = "id" | "en";
export type ProductCategory = "tops" | "bottoms" | "footwear" | "bags" | "accessories";
export type VisualSilhouette = "sneaker" | "tshirt" | "hoodie" | "jacket" | "pants" | "slingbag" | "totebag" | "cap" | "wallet";

export interface ProductColorway {
  id: string;
  name: string;
  hex: string;
  bgFrom: string;
  bgTo: string;
  ink: string;
  imageUrl?: string | undefined;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  silhouette: VisualSilhouette;
  priceIdr: number;
  originalPriceIdr?: number;
  discountPercent?: number;
  isFlashSale?: boolean;
  isNewIn?: boolean;
  isBestSeller?: boolean;
  rating: number;
  reviewCount: number;
  description: string;
  features: string[];
  sizes: string[];
  colorways: ProductColorway[];
  badges: string[];
  imageUrl?: string;
}

export interface CartItem {
  productId: string;
  colorwayId: string;
  size: string;
  quantity: number;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  titleLead: string;
  titleHighlight: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaTarget: string;
  secondaryCtaLabel: string;
  secondaryCtaTarget: string;
  floatingLabel: string;
  floatingRoute: string;
  featuredProductId: string;
  bgFrom: string;
  bgTo: string;
  specs: { title: string; subtitle: string }[];
  imageUrl?: string;
}

export interface SpecialOffer {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  category: ProductCategory | "all";
  discountLabel: string;
  bgClass: string;
  textClass: string;
  silhouette: VisualSilhouette;
}

export interface MegaMenuGroup {
  title: string;
  category: ProductCategory;
  items: { label: string; category: ProductCategory; query?: string }[];
}

export interface CategoryTile {
  id: string;
  category: ProductCategory;
  title: string;
  subtitle: string;
  countLabel: string;
  silhouette: VisualSilhouette;
  bgFrom: string;
  bgTo: string;
  imageUrl?: string | undefined;
}

export interface SocialProofEntry {
  id: string;
  customer: string;
  city: string;
  productId: string;
  timeAgo: string;
}
