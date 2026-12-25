import { useState, type FormEvent } from "react";
import { ArrowRight, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { BRAND_CONFIG_EXTENDED, buildStorePhoneUrl } from "@/config/brandConfig";
import { BRAND_CONFIG, MEGA_MENU_GROUPS } from "@/data/brand";
import { UI_COPY } from "@/data/i18n";
import { useStore } from "@/context/StoreContext";
import type { ProductCategory } from "@/types/store";
import { Button } from "@/components/ui/button";
import { AnnouncementMarquee } from "@/components/layout/AnnouncementMarquee";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SiteFooter() {
  const { language, setActiveCategory } = useStore();
  const copy = UI_COPY[language];
  const [email, setEmail] = useState("");

  const handleCategoryClick = (category: ProductCategory | "all") => {
    setActiveCategory(category);
    const section = document.getElementById("new-in");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSectionClick = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!EMAIL_PATTERN.test(trimmed)) {
      toast.error(copy.newsletter.errorMessage);
      return;
    }
    toast.success(copy.newsletter.successMessage, {
      description: trimmed,
    });
    setEmail("");
  };

  const handleInfoLinkClick = (label: string) => {
    const lower = label.toLowerCase();
    if (lower.includes("cabang") || lower.includes("store")) {
      handleSectionClick("offline-stores");
      return;
    }
    toast(label, {
      description:
        language === "id"
          ? "Silakan hubungi admin atau kunjungi cabang Malang untuk informasi selengkapnya."
          : "Please reach out to our admin or visit our Malang stores for full details.",
    });
  };

  const handleChannelPlaceholder = (label: string) => {
    toast(label, {
      description:
        language === "id"
          ? "Tautan resmi marketplace sedang disiapkan — hubungi admin untuk info toko resmi."
          : "Official marketplace URL is being updated — contact our admin for official store details.",
    });
  };

  return (
    <footer className="border-t border-border bg-sand text-foreground">
      <AnnouncementMarquee variant="footer" />

      <div className="container py-16 lg:py-20">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10">
          {/* Column 1: Brand Bio & 3 Malang Branches */}
          <div className="col-span-12 space-y-5 lg:col-span-4">
            <div>
              <p className="font-display text-2xl font-extrabold tracking-tight text-forest-deep">
                {BRAND_CONFIG.name}
              </p>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-terracotta">
                {copy.footer.originBadge}
              </p>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {copy.footer.aboutBlurb}
            </p>

            {/* 3 Malang Branches */}
            <div className="space-y-2 border-t border-border pt-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-foreground">
                {copy.footer.studioHeading}
              </p>
              <ul className="space-y-1.5 text-xs text-muted-foreground">
                {BRAND_CONFIG_EXTENDED.branches.map((branch) => (
                  <li key={branch.id} className="flex items-start gap-2">
                    <MapPin
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-foreground">
                        {branch.name}
                      </strong>
                      <span className="block text-[11px] leading-snug text-muted-foreground">
                        {branch.address}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-2 pt-1 text-xs text-muted-foreground">
                <Phone className="h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
                <a
                  href={buildStorePhoneUrl().href}
                  className="font-semibold text-foreground transition-colors hover:text-terracotta"
                >
                  {BRAND_CONFIG_EXTENDED.officialStorePhone}
                </a>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Mail className="h-3.5 w-3.5 shrink-0 text-foreground" aria-hidden="true" />
                <a
                  href={`mailto:${BRAND_CONFIG.email}`}
                  className="transition-colors hover:text-foreground"
                >
                  {BRAND_CONFIG.email}
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1">
                <a
                  href="#press-release"
                  onClick={(event) => {
                    event.preventDefault();
                    handleSectionClick("press-release");
                  }}
                  className="text-xs font-bold uppercase tracking-[0.1em] text-foreground transition-colors hover:text-terracotta"
                >
                  Press Release
                </a>
                <a
                  href="#strategi-peso"
                  onClick={(event) => {
                    event.preventDefault();
                    handleSectionClick("strategi-peso");
                  }}
                  className="text-xs font-bold uppercase tracking-[0.1em] text-foreground transition-colors hover:text-terracotta"
                >
                  Strategi PESO
                </a>
                <a
                  href="/press"
                  className="text-xs font-bold uppercase tracking-[0.1em] text-terracotta transition-colors hover:text-foreground"
                >
                  Newsroom →
                </a>
              </div>
            </div>

            {/* Official Channels */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {BRAND_CONFIG_EXTENDED.channels.map((channel) =>
                channel.url ? (
                  <a
                    key={channel.id}
                    href={channel.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 border border-border bg-card px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-foreground transition-colors hover:border-foreground hover:bg-forest-deep hover:text-cream"
                  >
                    <span>{channel.label.replace(" Official", "")}</span>
                    <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    key={channel.id}
                    type="button"
                    onClick={() => handleChannelPlaceholder(channel.label)}
                    className="inline-flex cursor-pointer items-center gap-1 border border-border bg-card px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-foreground transition-colors hover:border-foreground hover:bg-forest-deep hover:text-cream"
                  >
                    <span>{channel.label.replace(" Official", "")}</span>
                  </button>
                )
              )}
            </div>
          </div>

          {/* Column 2: Collections */}
          <div className="col-span-6 sm:col-span-3 lg:col-span-2">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.14em] text-forest-deep">
              {copy.footer.shopHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {MEGA_MENU_GROUPS.map((group) => (
                <li key={group.category}>
                  <button
                    type="button"
                    onClick={() => handleCategoryClick(group.category)}
                    className="cursor-pointer transition-colors hover:text-foreground"
                  >
                    {group.title}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionClick("flash-sale")}
                  className="cursor-pointer font-semibold text-terracotta transition-colors hover:underline"
                >
                  {copy.nav.flashSale}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionClick("brand-story")}
                  className="cursor-pointer transition-colors hover:text-foreground"
                >
                  {copy.nav.brandStory}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Information */}
          <div className="col-span-6 sm:col-span-3 lg:col-span-2">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.14em] text-forest-deep">
              {copy.footer.infoHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {copy.footer.infoLinks.map((label) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => handleInfoLinkClick(label)}
                    className="cursor-pointer text-left transition-colors hover:text-foreground"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="col-span-12 lg:col-span-4">
            <div className="border border-border bg-forest-deep p-6 text-cream">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta">
                {copy.newsletter.eyebrow}
              </p>
              <h3 className="mt-1.5 font-display text-lg font-extrabold leading-snug text-cream">
                {copy.newsletter.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-cream/70">
                {copy.newsletter.subtitle}
              </p>

              <form onSubmit={handleSubscribe} noValidate className="mt-5 space-y-2.5">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder={copy.newsletter.placeholder}
                  className="h-11 w-full border border-cream/25 bg-forest px-4 text-sm text-cream placeholder:text-cream/45 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-ring/40"
                />
                <Button
                  type="submit"
                  variant="terracotta"
                  className="w-full justify-center"
                >
                  <span>{copy.newsletter.cta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-bold text-foreground">
              © {BRAND_CONFIG.year} {BRAND_CONFIG.name}
            </span>
            <span aria-hidden="true">·</span>
            <span>{copy.footer.rights}</span>
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() =>
                handleInfoLinkClick(
                  language === "id" ? "Syarat & Ketentuan" : "Terms"
                )
              }
              className="cursor-pointer transition-colors hover:text-foreground"
            >
              {language === "id" ? "Syarat" : "Terms"}
            </button>
            <button
              type="button"
              onClick={() =>
                handleInfoLinkClick(
                  language === "id" ? "Kebijakan Privasi" : "Privacy"
                )
              }
              className="cursor-pointer transition-colors hover:text-foreground"
            >
              {language === "id" ? "Privasi" : "Privacy"}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
