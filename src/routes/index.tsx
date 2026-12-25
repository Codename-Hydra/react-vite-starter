import { createFileRoute } from "@tanstack/react-router";
import { AnnouncementMarquee } from "@/components/layout/AnnouncementMarquee";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SearchDrawer } from "@/components/layout/SearchDrawer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HeroCarousel } from "@/components/storefront/HeroCarousel";
import { FlashSaleSection } from "@/components/storefront/FlashSaleSection";
import { SpecialOffersCarousel } from "@/components/storefront/SpecialOffersCarousel";
import { ProductGridSection } from "@/components/storefront/ProductGridSection";
import { CategoryShowcase } from "@/components/storefront/CategoryShowcase";
import { CampaignBanner } from "@/components/storefront/CampaignBanner";
import { QuickViewModal } from "@/components/storefront/QuickViewModal";
import { SocialProofToast } from "@/components/storefront/SocialProofToast";
import { PRODUCTS } from "@/data/products";
import { UI_COPY } from "@/data/i18n";
import { useStore } from "@/context/StoreContext";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ARAH KOTA — Everyday Streetwear & Footwear" },
      {
        name: "description",
        content:
          "Everyday Indonesian streetwear and footwear crafted for city movement. Explore drops, flash sales, and signature silhouettes.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const { language, activeCategory } = useStore();
  const copy = UI_COPY[language];

  const newInProducts = PRODUCTS.filter((product) => product.isNewIn);
  const filteredNewIn =
    activeCategory === "all"
      ? newInProducts
      : PRODUCTS.filter((product) => product.category === activeCategory);

  const bestSellerProducts = PRODUCTS.filter((product) => product.isBestSeller);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <AnnouncementMarquee variant="top" />
      <SiteHeader />

      <main id="main-content" className="flex-1">
        <HeroCarousel />
        <FlashSaleSection />
        <SpecialOffersCarousel />
        <ProductGridSection
          id="new-in"
          eyebrow={copy.newIn.eyebrow}
          title={copy.newIn.title}
          subtitle={copy.newIn.subtitle}
          products={filteredNewIn}
          bgClass="bg-cream"
          showCategoryFilter
        />
        <CategoryShowcase />
        <ProductGridSection
          id="best-sellers"
          eyebrow={copy.bestSeller.eyebrow}
          title={copy.bestSeller.title}
          subtitle={copy.bestSeller.subtitle}
          products={bestSellerProducts}
          bgClass="bg-sand"
        />
        <CampaignBanner />
      </main>

      <SiteFooter />

      <SearchDrawer />
      <CartDrawer />
      <QuickViewModal />
      <SocialProofToast />
    </div>
  );
}
