import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LOOKBOOK_COLLECTIONS } from "@/data/brand";
import { getProductById } from "@/data/products";
import { UI_COPY } from "@/data/i18n";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";
import { formatIdr } from "@/lib/utils";
import type { Product } from "@/types/store";

export function StyleLookbookSection() {
  const { language, openQuickView, setActiveCategory } = useStore();
  const copy = UI_COPY[language].lookbook;

  const handleScrollToCatalog = () => {
    setActiveCategory("all");
    const target = document.getElementById("new-in");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="lookbook"
      className="bg-sand py-20 lg:py-24"
      aria-labelledby="lookbook-heading"
    >
      <div className="container">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-terracotta">
              {copy.eyebrow}
            </p>
            <h2
              id="lookbook-heading"
              className="mt-2 font-display text-3xl font-extrabold uppercase tracking-[-0.025em] text-foreground sm:text-4xl"
            >
              {copy.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {LOOKBOOK_COLLECTIONS.map((look) => {
            const tag = language === "id" ? look.tagId : look.tagEn;
            const title = language === "id" ? look.titleId : look.titleEn;
            const subtitle =
              language === "id" ? look.subtitleId : look.subtitleEn;

            const linkedProducts = look.productIds
              .map((id) => getProductById(id))
              .filter((item): item is Product => item !== undefined);

            return (
              <article
                key={look.id}
                className="group flex flex-col border border-border bg-card transition-colors hover:border-foreground"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-forest-deep">
                  <img
                    src={look.imageUrl}
                    alt={title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-forest-deep/80 to-transparent" />
                  <span className="absolute left-4 top-4 border border-cream/25 bg-forest-deep/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-cream backdrop-blur-sm">
                    {tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 lg:p-7">
                  <div>
                    <h3 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-foreground">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {subtitle}
                    </p>

                    {/* Earth-tone & neutral palette swatches */}
                    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-4">
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                        {language === "id" ? "Palet Warna" : "Palette"}
                      </span>
                      <div className="flex flex-wrap items-center gap-3">
                        {look.paletteLabels.map((swatch) => (
                          <span
                            key={swatch.name}
                            className="inline-flex items-center gap-1.5 text-[11px] font-medium text-foreground"
                          >
                            <span
                              className="h-3 w-3 shrink-0 border border-foreground/25"
                              style={{ backgroundColor: swatch.hex }}
                              aria-hidden="true"
                            />
                            <span>{swatch.name}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Linked clickable product chips */}
                    {linkedProducts.length > 0 ? (
                      <div className="mt-5">
                        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                          {language === "id"
                            ? "Item dalam gaya ini"
                            : "Featured pieces"}
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {linkedProducts.map((product) => (
                            <button
                              key={product.id}
                              type="button"
                              onClick={() => openQuickView(product)}
                              className="inline-flex cursor-pointer items-center gap-2 border border-border bg-sand px-3 py-1.5 text-left text-xs font-semibold text-foreground transition-colors hover:border-foreground hover:bg-forest-deep hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              <span className="max-w-[165px] truncate">
                                {product.name.replace(/^Inspired27\s*(Jacket|Tshirt Oversize|Celana Panjang)?\s*-\s*/i, "")}
                              </span>
                              <span className="font-mono text-[10px] tabular-nums opacity-75">
                                {formatIdr(product.priceIdr)}
                              </span>
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>

                  <div className="mt-7">
                    <Button
                      variant="default"
                      size="default"
                      onClick={handleScrollToCatalog}
                    >
                      <span>{copy.cta}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
