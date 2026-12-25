import { createFileRoute } from "@tanstack/react-router";
import { CampaignAnnouncementBar } from "@/components/brand/CampaignAnnouncementBar";
import { CredibilityStrip } from "@/components/brand/CredibilityStrip";
import { CraftsmanshipSection } from "@/components/brand/CraftsmanshipSection";
import { StyleLookbookSection } from "@/components/brand/StyleLookbookSection";
import { BrandHeritageSection } from "@/components/brand/BrandHeritageSection";
import { OfflineCommunitySection } from "@/components/brand/OfflineCommunitySection";
import { PressReleaseSection } from "@/components/editorial/PressReleaseSection";
import { PesoStrategySection } from "@/components/editorial/PesoStrategySection";
import { AnnouncementMarquee } from "@/components/layout/AnnouncementMarquee";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SearchDrawer } from "@/components/layout/SearchDrawer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HeroCarousel } from "@/components/storefront/HeroCarousel";
import { SpecialOffersCarousel } from "@/components/storefront/SpecialOffersCarousel";
import { ProductGridSection } from "@/components/storefront/ProductGridSection";
import { CategoryShowcase } from "@/components/storefront/CategoryShowcase";
import { CampaignBanner } from "@/components/storefront/CampaignBanner";
import { FlashSaleSection } from "@/components/storefront/FlashSaleSection";
import { QuickViewModal } from "@/components/storefront/QuickViewModal";
import { PRODUCTS } from "@/data/products";
import { UI_COPY } from "@/data/i18n";
import { useStore } from "@/context/StoreContext";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "inspired27 — Dari Malang, Untuk Stylemu" },
      {
        name: "description",
        content:
          "Dari Malang, Untuk Stylemu. Streetwear lokal sejak 2003 dengan koleksi outer, kemeja, kaos oversize, bottoms, dan tas harian.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const { language, activeCategory } = useStore();
  const copy = UI_COPY[language];

  const filteredProducts =
    activeCategory === "all"
      ? PRODUCTS
      : activeCategory === "limited"
        ? PRODUCTS.filter((product) => Boolean(product.isLimitedEdition))
        : PRODUCTS.filter((product) => product.category === activeCategory);

  const bestSellerProducts = PRODUCTS.filter((product) => product.isBestSeller);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* #10 Compact, dismissible campaign strip */}
      <CampaignAnnouncementBar />

      {/* Sticky dark streetwear header */}
      <SiteHeader />

      {/* Subtle brand marquee strip */}
      <AnnouncementMarquee variant="top" />

      <main id="main-content" className="flex-1">
        {/* 1. Hero — "Dari Malang, Untuk Stylemu" */}
        <HeroCarousel />

        {/* 2. Natural credibility trust strip (no PR jargon) */}
        <CredibilityStrip />

        {/* 3. Signature Categories (Outer, Kemeja, Kaos, Bottoms) */}
        <CategoryShowcase />

        {/* 4. Product Showcase & Filterable Signature Collection */}
        <ProductGridSection
          id="new-in"
          eyebrow={copy.newIn.eyebrow}
          title={copy.newIn.title}
          subtitle={copy.newIn.subtitle}
          products={filteredProducts}
          bgClass="bg-cream"
          showCategoryFilter
        />

        {/* 5. Category Highlights */}
        <SpecialOffersCarousel />

        {/* 6. Why It's Worth It / Craftsmanship (honest value & quality) */}
        <CraftsmanshipSection />

        {/* 7. Style Curation / Lookbook (Daily Campus & Hangout / Smart Casual) */}
        <StyleLookbookSection />

        {/* 8. Outerwear Spotlight */}
        <CampaignBanner />

        {/* 9. Most Worn Favorites */}
        <ProductGridSection
          id="best-sellers"
          eyebrow={copy.bestSeller.eyebrow}
          title={copy.bestSeller.title}
          subtitle={copy.bestSeller.subtitle}
          products={bestSellerProducts}
          bgClass="bg-cream"
        />

        {/* 10. Brand Heritage 2003–2026 (supporting credibility) */}
        <BrandHeritageSection />

        {/* 11. Offline 3 Malang Branches, Official Channels & Community UGC */}
        <OfflineCommunitySection />

        {/* 12. Flash Sale repositioned below core Brand & Product showcase */}
        <FlashSaleSection />

        {/* 13. Dedicated Standalone Press Release Section (#press-release) */}
        <PressReleaseSection />

        {/* 14. Dedicated Standalone PESO Media Strategy Section (#strategi-peso) */}
        <PesoStrategySection />
      </main>

      <SiteFooter />

      <SearchDrawer />
      <CartDrawer />
      <QuickViewModal />
    </div>
  );
}
