import { useState, type FormEvent } from "react";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { toast } from "sonner";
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

  const handlePlaceholderLink = (label: string) => {
    toast(label, {
      description:
        language === "id"
          ? "Halaman informasi demo untuk pratinjau inspired27."
          : "Demo placeholder link for the inspired27 storefront preview.",
    });
  };

  const newsletterHeadline =
    language === "id"
      ? "Newsletter — Diskon 10% Rilisan Pertama"
      : "Newsletter — 10% Off First Drop";

  return (
    <footer className="bg-sand border-t border-border">
      <AnnouncementMarquee variant="footer" />

      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10">
          {/* Column 1: Brand Bio & Address */}
          <div className="col-span-12 space-y-5 lg:col-span-4">
            <div>
              <p className="font-display text-2xl font-extrabold tracking-tight text-forest-deep">
                {BRAND_CONFIG.name}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
                {copy.footer.originBadge}
              </p>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {copy.footer.aboutBlurb}
            </p>

            <div className="space-y-2 text-xs text-muted-foreground">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" />
                <div>
                  {BRAND_CONFIG.addressLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-forest" />
                <a
                  href={`mailto:${BRAND_CONFIG.email}`}
                  className="transition-colors hover:text-foreground"
                >
                  {BRAND_CONFIG.email}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {BRAND_CONFIG.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  onClick={(event) => {
                    event.preventDefault();
                    handlePlaceholderLink(`${social.label} (${social.handle})`);
                  }}
                  className="rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-foreground transition-colors hover:border-forest hover:bg-forest-deep hover:text-cream"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="col-span-6 sm:col-span-3 lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-forest-deep">
              {language === "id" ? "Jelajahi" : "Explore"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {MEGA_MENU_GROUPS.map((group) => (
                <li key={group.category}>
                  <button
                    type="button"
                    onClick={() => handleCategoryClick(group.category)}
                    className="transition-colors hover:text-foreground"
                  >
                    {group.title}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionClick("flash-sale")}
                  className="font-medium text-terracotta transition-colors hover:underline"
                >
                  {copy.nav.flashSale}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionClick("best-sellers")}
                  className="transition-colors hover:text-foreground"
                >
                  {language === "id" ? "Terlaris" : "Best Sellers"}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Information */}
          <div className="col-span-6 sm:col-span-3 lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-forest-deep">
              {language === "id" ? "Informasi" : "Information"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {copy.footer.infoLinks.map((label) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => handlePlaceholderLink(label)}
                    className="text-left transition-colors hover:text-foreground"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="col-span-12 lg:col-span-4">
            <div className="rounded-3xl border border-border bg-card p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta">
                {copy.newsletter.eyebrow}
              </p>
              <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-forest-deep">
                {newsletterHeadline}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {copy.newsletter.subtitle}
              </p>

              <form onSubmit={handleSubscribe} noValidate className="mt-4 space-y-2.5">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder={copy.newsletter.placeholder}
                  className="h-11 w-full rounded-full border border-border bg-cream px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-forest focus:outline-none focus:ring-2 focus:ring-ring/30"
                />
                <Button
                  type="submit"
                  variant="terracotta"
                  className="w-full justify-center"
                >
                  <span>
                    {language === "id" ? "Berlangganan" : "Subscribe"}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-semibold text-foreground">
              © {BRAND_CONFIG.year} {BRAND_CONFIG.name}
            </span>
            <span aria-hidden="true">·</span>
            <span>{copy.footer.rights}</span>
            <span aria-hidden="true">·</span>
            <span>
              {language === "id"
                ? "Konten & data placeholder untuk demo."
                : "Placeholder brand & demo storefront data."}
            </span>
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => handlePlaceholderLink(language === "id" ? "Syarat & Ketentuan" : "Terms")}
              className="transition-colors hover:text-foreground"
            >
              {language === "id" ? "Syarat" : "Terms"}
            </button>
            <button
              type="button"
              onClick={() => handlePlaceholderLink(language === "id" ? "Kebijakan Privasi" : "Privacy")}
              className="transition-colors hover:text-foreground"
            >
              {language === "id" ? "Privasi" : "Privacy"}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
