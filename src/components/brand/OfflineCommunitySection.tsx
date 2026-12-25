import {
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  ShoppingBag,
  Store,
} from "lucide-react";
import { toast } from "sonner";
import {
  BRAND_CONFIG_EXTENDED,
  buildStorePhoneUrl,
  buildWhatsappUrl,
  type MarketplaceConfig,
} from "@/config/brandConfig";
import { COMMUNITY_UGC_SLOTS } from "@/data/brand";
import { UI_COPY } from "@/data/i18n";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function ChannelIcon({ id }: { id: MarketplaceConfig["id"] }) {
  switch (id) {
    case "instagram":
      return <Instagram className="h-4 w-4" aria-hidden="true" />;
    case "tiktok":
      return <Store className="h-4 w-4" aria-hidden="true" />;
    case "shopee":
    case "tokopedia":
      return <ShoppingBag className="h-4 w-4" aria-hidden="true" />;
  }
}

export function OfflineCommunitySection() {
  const { language } = useStore();
  const copy = UI_COPY[language].offline;

  const fallbackScheduleLabel =
    language === "id"
      ? "Jam buka & link Maps menyusul — hubungi admin"
      : "Opening hours & Maps link coming soon — contact admin";

  const storePhone = buildStorePhoneUrl();
  const whatsappUrl = buildWhatsappUrl(
    language === "id"
      ? "Halo admin inspired27, saya ingin tanya info stok, ukuran, dan alamat cabang Malang."
      : "Hi inspired27 admin, I would like to ask about stock, sizing, and Malang store locations."
  );

  const handleUnavailableChannel = (label: string) => {
    toast(label, {
      description:
        language === "id"
          ? "Tautan resmi sedang disiapkan — hubungi admin untuk info toko & pemesanan."
          : "Official link is being updated — contact our admin for store & ordering info.",
    });
  };

  const handleWhatsappClick = () => {
    if (whatsappUrl) {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      return;
    }
    toast(BRAND_CONFIG_EXTENDED.whatsappDisplayLabel, {
      description:
        language === "id"
          ? "Nomor WhatsApp admin belum dikonfigurasi pada pratinjau ini. Silakan kunjungi Instagram @inspired27 untuk DM resmi."
          : "Admin WhatsApp number is not configured in this preview yet. Please reach out via Instagram @inspired27.",
    });
  };

  return (
    <section
      id="offline-stores"
      className="bg-cream py-20 lg:py-24"
      aria-labelledby="offline-heading"
    >
      <div className="container">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-terracotta">
              {copy.eyebrow}
            </p>
            <h2
              id="offline-heading"
              className="mt-2 font-display text-3xl font-extrabold uppercase tracking-[-0.025em] text-foreground sm:text-4xl"
            >
              {copy.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            {copy.subtitle}
          </p>
        </div>

        {/* Split grid: 3 Malang branches (left) + Official Marketplaces & Socials (right) */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: 3 Malang Branches */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-lg font-extrabold uppercase tracking-wide text-foreground">
                {copy.branchesTitle}
              </h3>
              <span className="border border-border bg-sand px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-foreground">
                Malang Raya
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {BRAND_CONFIG_EXTENDED.branches.map((branch, idx) => {
                const isVerified = branch.status === "verified";
                return (
                  <article
                    key={branch.id}
                    className="border border-border bg-card p-5 transition-colors hover:border-foreground"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center bg-forest-deep font-mono text-xs font-bold text-cream tabular-nums">
                          {`0${idx + 1}`}
                        </span>
                        <div>
                          <h4 className="font-display text-base font-extrabold text-foreground">
                            {branch.name}
                          </h4>
                          <p className="mt-1 flex items-start gap-1.5 text-sm text-muted-foreground">
                            <MapPin
                              className="mt-0.5 h-4 w-4 shrink-0 text-terracotta"
                              aria-hidden="true"
                            />
                            <span>{branch.address}</span>
                          </p>
                        </div>
                      </div>

                      <span
                        className={cn(
                          "shrink-0 border px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em]",
                          isVerified
                            ? "border-foreground bg-forest-deep text-cream"
                            : "border-border bg-sand text-muted-foreground"
                        )}
                      >
                        {isVerified
                          ? language === "id"
                            ? "Alamat Resmi"
                            : "Verified"
                          : language === "id"
                            ? "Detail Menyusul"
                            : "Updating"}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{branch.hours ?? fallbackScheduleLabel}</span>
                      </span>

                      {branch.mapsUrl ? (
                        <a
                          href={branch.mapsUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-bold uppercase tracking-[0.1em] text-foreground transition-colors hover:text-terracotta"
                        >
                          <span>Google Maps</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Right: Official Marketplaces & Socials + WhatsApp Admin */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display text-lg font-extrabold uppercase tracking-wide text-foreground">
                  {copy.channelsTitle}
                </h3>
              </div>

              <div className="space-y-3">
                {BRAND_CONFIG_EXTENDED.channels.map((channel) => {
                  const content = (
                    <>
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-border bg-sand text-foreground transition-colors group-hover:border-terracotta group-hover:bg-terracotta group-hover:text-cream">
                          <ChannelIcon id={channel.id} />
                        </span>
                        <div className="min-w-0">
                          <p className="font-display text-sm font-extrabold text-foreground">
                            {channel.label}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            {channel.handleOrFollowers}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground transition-colors group-hover:text-terracotta">
                        {channel.url ? (
                          <span className="inline-flex items-center gap-1">
                            <span>
                              {language === "id" ? "Kunjungi" : "Open"}
                            </span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        ) : language === "id" ? (
                          "Link Menyusul"
                        ) : (
                          "Soon"
                        )}
                      </span>
                    </>
                  );

                  if (channel.url) {
                    return (
                      <a
                        key={channel.id}
                        href={channel.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between gap-3 border border-border bg-card p-4 transition-colors hover:border-foreground"
                      >
                        {content}
                      </a>
                    );
                  }

                  return (
                    <button
                      key={channel.id}
                      type="button"
                      onClick={() => handleUnavailableChannel(channel.label)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-3 border border-border bg-card p-4 text-left transition-colors hover:border-foreground"
                    >
                      {content}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border border-foreground bg-forest-deep p-6 text-cream">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-terracotta">
                {language === "id" ? "Bantuan Langsung" : "Direct Support"}
              </p>
              <h4 className="mt-1.5 font-display text-xl font-extrabold">
                {language === "id"
                  ? "Tanya Stok, Ukuran & Info Cabang"
                  : "Ask About Stock, Sizing & Branches"}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-cream/75">
                {language === "id"
                  ? "Tim admin siap membantu konfirmasi ketersediaan item di cabang Malang maupun panduan ukuran (cm) sebelum kamu memesan."
                  : "Our team can help confirm Malang store availability and exact cm sizing before you place an order."}
              </p>
              <div className="mt-5 space-y-2.5">
                <a
                  href={storePhone.href}
                  className="flex w-full items-center justify-center gap-2 border border-cream/30 bg-forest px-4 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-cream transition-colors hover:border-cream hover:bg-cream hover:text-forest-deep"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {language === "id" ? "Telepon Toko:" : "Store Phone:"}{" "}
                    {BRAND_CONFIG_EXTENDED.officialStorePhone}
                  </span>
                </a>
                <Button
                  variant="terracotta"
                  className="w-full justify-center"
                  onClick={handleWhatsappClick}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{BRAND_CONFIG_EXTENDED.whatsappDisplayLabel}</span>
                </Button>
                <p className="pt-1 text-center text-[11px] text-cream/60">
                  {language === "id" ? "Kebutuhan pers & media?" : "Press or media inquiry?"}{" "}
                  <a
                    href="/press"
                    className="font-semibold text-terracotta underline-offset-2 hover:underline"
                  >
                    {language === "id" ? "Buka Press & Newsroom" : "Open Press & Newsroom"}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Below: 4-column #DariMalangUntukStylemu Community Gallery */}
        <div className="mt-16 border-t border-border pt-12 lg:mt-20">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-terracotta">
                {copy.ugcEyebrow}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-extrabold tracking-[-0.02em] text-foreground sm:text-3xl">
                {copy.ugcTitle}
              </h3>
            </div>
            <p className="text-sm text-muted-foreground">{copy.ugcSubtitle}</p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {COMMUNITY_UGC_SLOTS.map((slot) => {
              const caption =
                language === "id" ? slot.captionId : slot.captionEn;
              return (
                <figure
                  key={slot.id}
                  className="group relative aspect-[4/5] overflow-hidden border border-border bg-forest-deep"
                >
                  <img
                    src={slot.imageUrl}
                    alt={caption}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-forest-deep/90 via-forest-deep/45 to-transparent p-4 pt-12 text-xs font-semibold text-cream opacity-100 transition-opacity duration-300 lg:opacity-0 lg:group-hover:opacity-100">
                    <span>{caption}</span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
