export type Language = "id" | "en";

export type ProductCategory =
  | "outer"
  | "kemeja"
  | "kaos"
  | "bottoms"
  | "bags"
  | "accessories"
  | "limited";

export type VisualSilhouette =
  | "sneaker"
  | "tshirt"
  | "hoodie"
  | "jacket"
  | "pants"
  | "slingbag"
  | "totebag"
  | "cap"
  | "wallet";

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
  category: Exclude<ProductCategory, "limited">;
  silhouette: VisualSilhouette;
  priceIdr: number;
  originalPriceIdr?: number;
  discountPercent?: number;
  isFlashSale?: boolean;
  isNewIn?: boolean;
  isBestSeller?: boolean;
  isLimitedEdition?: boolean;
  stockStatus?: "ready" | "limited";
  rating?: number | undefined;
  reviewCount?: number | undefined;
  description: string;
  features: string[];
  fitNote: string;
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

export interface HeritageMilestone {
  year: string;
  titleId: string;
  titleEn: string;
  bodyId: string;
  bodyEn: string;
}

export interface LookbookCollection {
  id: string;
  tagId: string;
  tagEn: string;
  titleId: string;
  titleEn: string;
  subtitleId: string;
  subtitleEn: string;
  paletteLabels: { name: string; hex: string }[];
  productIds: string[];
  imageUrl: string;
}
