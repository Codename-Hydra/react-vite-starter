import { MapPin, MessageCircle, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/types/store";
import { buildWhatsappUrl } from "@/config/brandConfig";
import { UI_COPY } from "@/data/i18n";
import { useStore, type CategoryFilter } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/storefront/ProductCard";
import { cn } from "@/lib/utils";

export interface ProductGridSectionProps {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  products: Product[];
  bgClass?: string;
  showCategoryFilter?: boolean;
}

const FILTER_ORDER: CategoryFilter[] = [
  "all",
  "outer",
  "kemeja",
  "kaos",
  "bottoms",
  "bags",
  "limited",
];

export function ProductGridSection({
  id,
  eyebrow,
  title,
  subtitle,
  products,
  bgClass = "bg-cream",
  showCategoryFilter = false,
}: ProductGridSectionProps) {
  const { language, activeCategory, setActiveCategory } = useStore();
  const copy = UI_COPY[language];

  const getCategoryLabel = (cat: CategoryFilter): string => {
    switch (cat) {
      case "all":
        return copy.nav.all;
      case "outer":
        return copy.nav.outer;
      case "kemeja":
        return copy.nav.kemeja;
      case "kaos":
        return copy.nav.kaos;
      case "bottoms":
        return copy.nav.bottoms;
      case "bags":
        return copy.nav.bags;
      case "accessories":
        return copy.nav.accessories;
      case "limited":
        return copy.nav.limited;
    }
  };

  const displayedProducts = showCategoryFilter
    ? products.filter((product) => {
        if (activeCategory === "all") return true;
        if (activeCategory === "limited") return Boolean(product.isLimitedEdition);
        return product.category === activeCategory;
      })
    : products;

  const handleChatKemejaAdmin = () => {
    const message =
      language === "id"
        ? "Halo admin inspired27, saya ingin cek stok dan katalog kemeja terbaru."
        : "Hi inspired27 admin, I would like to check the latest shirt catalog and stock.";
    const url = buildWhatsappUrl(message);
    if (!url) {
      toast.info(
        language === "id"
          ? "Nomor WhatsApp belum diatur"
          : "WhatsApp number not configured",
        {
          description:
            language === "id"
              ? "Isi whatsappNumber di src/config/brandConfig.ts atau kunjungi bagian #offline-stores untuk info 3 cabang Malang."
              : "Set whatsappNumber in src/config/brandConfig.ts or visit #offline-stores for our 3 Malang branches.",
        }
      );
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleScrollToStores = () => {
    document
      .getElementById("offline-stores")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id={id} className={cn(bgClass, "py-20 lg:py-28")}>
      <div className="container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta">
              {eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              {title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
              {subtitle}
            </p>
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
            {`${displayedProducts.length} ${copy.newIn.showingCount}`}
          </p>
        </div>

        {showCategoryFilter ? (
          <div
            className="scrollbar-none mt-8 flex items-center gap-2 overflow-x-auto pb-1"
            role="tablist"
            aria-label={
              language === "id"
                ? "Filter katalog berdasarkan kategori"
                : "Filter catalog by category"
            }
          >
            {FILTER_ORDER.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "whitespace-nowrap rounded-none px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive
                      ? "border border-forest-deep bg-forest-deep text-cream"
                      : "border border-border bg-card text-foreground hover:border-foreground hover:bg-sand"
                  )}
                >
                  {getCategoryLabel(category)}
                </button>
              );
            })}
          </div>
        ) : null}

        {displayedProducts.length === 0 ? (
          showCategoryFilter && activeCategory === "kemeja" ? (
            <div className="mt-10 border border-border bg-card p-8 sm:p-12">
              <div className="mx-auto flex max-w-2xl flex-col items-start text-left sm:items-center sm:text-center">
                <span className="inline-block border border-terracotta/40 bg-sand px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-terracotta">
                  {language === "id" ? "Kategori Utama" : "Core Category"}
                </span>
                <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                  {language === "id"
                    ? "Kategori Kemeja — Koleksi Utama Inspired27"
                    : "Shirts Category — Inspired27 Core Collection"}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {language === "id"
                    ? "Daftar produk online sedang diperbarui — cek stok kemeja terbaru di 3 cabang Malang atau chat admin."
                    : "Online product listings are currently being updated — check the latest shirt stock at our 3 Malang branches or chat with our admin."}
                </p>
                <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
                  <Button
                    type="button"
                    variant="default"
                    className="rounded-none bg-forest-deep hover:bg-terracotta"
                    onClick={handleScrollToStores}
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {language === "id"
                        ? "Lihat 3 Cabang Malang"
                        : "View 3 Malang Branches"}
                    </span>
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="rounded-none"
                    onClick={handleChatKemejaAdmin}
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {language === "id"
                        ? "Chat Admin Cek Stok"
                        : "Chat Admin for Stock"}
                    </span>
                  </Button>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCategory("all")}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.newIn.clearFilters}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-10 flex flex-col items-center justify-center rounded-none border border-dashed border-border bg-card/60 px-6 py-16 text-center">
              <p className="font-display text-lg font-bold text-foreground">
                {copy.newIn.emptyState}
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-5 rounded-none"
                onClick={() => setActiveCategory("all")}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.newIn.clearFilters}</span>
              </Button>
            </div>
          )
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
