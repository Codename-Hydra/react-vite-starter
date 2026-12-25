import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  AtSign,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Instagram,
  MapPin,
  MessageCircle,
  Newspaper,
  Phone,
  Quote,
} from "lucide-react";
import { toast } from "sonner";
import {
  BRAND_CONFIG_EXTENDED,
  buildMediaWhatsappUrl,
  buildStorePhoneUrl,
} from "@/config/brandConfig";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";

const BOILERPLATE_TEXT =
  'Inspired27 adalah brand streetwear kasual independen asal Malang, Jawa Timur, yang berdiri sejak 2003 dan didirikan oleh Uji Kuswanto. Mengusung semangat "Dari Malang, Untuk Stylemu", Inspired27 menghadirkan koleksi outer, kemeja, kaos oversize, bottoms, dan tas harian dengan desain unik, kenyamanan pakai, serta pemeriksaan kualitas sebelum rilis. Didukung sekitar 35 anggota tim, Inspired27 beroperasi melalui tiga cabang di Malang Raya serta kanal digital resmi di Instagram @inspired27, TikTok @inspired27store, marketplace resmi, dan situs web.';

interface ReleaseSubsection {
  number: string;
  title: string;
  paragraphs: readonly string[];
}

const RELEASE_SUBSECTIONS: readonly ReleaseSubsection[] = [
  {
    number: "01",
    title: "Mengenal Inspired27",
    paragraphs: [
      "Inspired27 didirikan secara independen pada tahun 2003 di Kota Malang oleh Uji Kuswanto. Berangkat dari ketertarikan terhadap kultur musik underground dan estetika Y2K, brand ini dibangun sebagai ruang ekspresi streetwear lokal yang konsisten mempertahankan karakter orisinal sejak hari pertama.",
      "Tumbuh bersama komunitas kreatif setempat, Inspired27 kini didukung oleh sekitar 35 anggota tim lintas divisi produksi, operasional, pemasaran, dan administrasi. Kehadiran brand ini diperkuat melalui tiga cabang di Malang Raya yang menjadi titik temu langsung dengan para pelanggan.",
    ],
  },
  {
    number: "02",
    title: "Mengutamakan Desain Unik dan Kenyamanan",
    paragraphs: [
      "Dalam setiap perilisan, Inspired27 berfokus pada kategori esensial harian meliputi outer, kemeja, kaos oversize, bottoms, dan tas. Setiap siluet dirancang agar tampil berbeda tanpa mengorbankan kepraktisan gerak untuk aktivitas kampus, ruang kerja kasual, maupun agenda akhir pekan.",
      "Penggunaan palet warna netral dan earth-tone yang serbaguna memudahkan pelanggan memadupadankan koleksi sesuai gaya personal masing-masing, menciptakan tampilan kasual yang rapi sekaligus berkarakter.",
    ],
  },
  {
    number: "03",
    title: "Memperluas Awareness melalui Media Digital",
    paragraphs: [
      "Menjawab kebiasaan eksplorasi gaya anak muda saat ini, Inspired27 secara aktif memperkuat komunikasi visual melalui konten OOTD, lookbook musiman, serta fotografi produk yang natural dan relevan dengan keseharian.",
      "Strategi tersebut dijalankan secara terpadu di seluruh kanal resmi, mulai dari Instagram (@inspired27), TikTok (@inspired27store), toko resmi di marketplace, hingga situs web resmi untuk menjangkau lebih banyak penikmat fashion lokal di berbagai kota.",
    ],
  },
];

export function PressReleaseSection() {
  const { language } = useStore();
  const [isExpanded, setIsExpanded] = useState(true);
  const [isCopied, setIsCopied] = useState(false);
  const copyResetTimerRef = useRef<number | null>(null);
  const storePhone = buildStorePhoneUrl();

  useEffect(() => {
    return () => {
      if (copyResetTimerRef.current !== null) {
        window.clearTimeout(copyResetTimerRef.current);
      }
    };
  }, []);

  const handleCopyBoilerplate = async () => {
    try {
      if (!navigator.clipboard) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(BOILERPLATE_TEXT);
      setIsCopied(true);
      toast.success(
        language === "id"
          ? "Teks Tentang Inspired27 berhasil disalin"
          : "About Inspired27 boilerplate copied",
      );
      if (copyResetTimerRef.current !== null) {
        window.clearTimeout(copyResetTimerRef.current);
      }
      copyResetTimerRef.current = window.setTimeout(() => {
        setIsCopied(false);
        copyResetTimerRef.current = null;
      }, 2200);
    } catch {
      toast.error(
        language === "id"
          ? "Gagal menyalin otomatis. Silakan salin teks secara manual."
          : "Could not copy automatically. Please copy the text manually.",
      );
    }
  };

  const visibleSubsections = isExpanded ? RELEASE_SUBSECTIONS : RELEASE_SUBSECTIONS.slice(0, 1);

  return (
    <section
      id="press-release"
      className="border-t border-border bg-cream py-20 text-foreground overflow-x-clip lg:py-28"
      aria-labelledby="press-release-heading"
    >
      <div className="container">
        {/* Section Header */}
        <header className="border-b border-border pb-8 lg:pb-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 bg-forest-deep px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-cream">
              <Newspaper className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              <span>PRESS RELEASE · 18 DESEMBER 2026</span>
            </span>
            <span className="inline-flex items-center gap-1.5 border border-border bg-sand px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-foreground">
              <MapPin className="h-3 w-3 text-terracotta" aria-hidden="true" />
              <span>Malang, Jawa Timur</span>
            </span>
          </div>

          <h2
            id="press-release-heading"
            className="mt-5 max-w-5xl break-words font-display text-2xl font-extrabold leading-[1.08] tracking-[-0.025em] text-foreground sm:text-4xl lg:text-[2.75rem]"
          >
            Inspired27, Brand Fashion Lokal Malang Sejak 2003, Ajak Anak Muda Tampil Beda dengan
            Desain Unik dan Nyaman
          </h2>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
            <span>Untuk Segera Diterbitkan</span>
            <span className="text-terracotta" aria-hidden="true">
              /
            </span>
            <span>{BRAND_CONFIG_EXTENDED.tagline}</span>
            <span className="text-terracotta" aria-hidden="true">
              /
            </span>
            <span>{BRAND_CONFIG_EXTENDED.teamSizeLabel} · 3 Cabang Malang Raya</span>
          </div>
        </header>

        {/* Multi-column editorial body + sticky media sidebar */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          {/* Left 2/3 — Press Release Article */}
          <article className="min-w-0 space-y-8 lg:col-span-8">
            {/* Dateline Lead */}
            <div className="border-l-2 border-foreground pl-5 sm:pl-6">
              <p className="text-base leading-relaxed text-foreground sm:text-lg">
                <strong className="font-display uppercase tracking-[0.04em]">
                  MALANG, 18 Desember 2026 —
                </strong>{" "}
                Memasuki lebih dari dua dekade perjalanan sejak berdiri pada 2003,{" "}
                <strong>Inspired27</strong> terus memperkuat posisinya sebagai brand fashion lokal
                asal Malang yang mengajak generasi muda mengekspresikan diri secara autentik.
                Mengusung semangat <strong>“{BRAND_CONFIG_EXTENDED.tagline}”</strong>, Inspired27
                menghadirkan koleksi streetwear kasual yang memadukan karakter desain unik,
                kenyamanan pakai, dan konsistensi kualitas untuk kebutuhan harian.
              </p>
            </div>

            {/* Structured Subsections */}
            <div className="divide-y divide-border border-t border-b border-border">
              {visibleSubsections.map((section) => (
                <div
                  key={section.number}
                  className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-4">
                    <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-terracotta tabular-nums">
                      {section.number}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-extrabold leading-snug tracking-[-0.015em] text-foreground sm:text-xl">
                      {section.title}
                    </h3>
                  </div>

                  <div className="space-y-3.5 text-sm leading-relaxed text-foreground/85 sm:col-span-8 sm:text-[15px]">
                    {section.paragraphs.map((paragraph, index) => (
                      <p key={`${section.number}-${index}`}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Compact / Full Reading Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-4 border border-border bg-sand px-5 py-3.5">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                {isExpanded
                  ? language === "id"
                    ? "Menampilkan seluruh 3 bagian rilis"
                    : "Showing all 3 release sections"
                  : language === "id"
                    ? "Ringkasan aktif (1 dari 3 bagian)"
                    : "Compact view (1 of 3 sections)"}
              </span>
              <button
                type="button"
                onClick={() => setIsExpanded((prev) => !prev)}
                aria-expanded={isExpanded}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-foreground transition-colors hover:text-terracotta"
              >
                <span>
                  {isExpanded
                    ? language === "id"
                      ? "Tampilan Ringkas"
                      : "Compact View"
                    : language === "id"
                      ? "Baca Selengkapnya"
                      : "Read Full Release"}
                </span>
                {isExpanded ? (
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Formatted Quotation Card */}
            <figure className="relative border-l-4 border-terracotta bg-forest-deep p-6 text-cream sm:p-9">
              <Quote className="h-6 w-6 text-terracotta" aria-hidden="true" />
              <blockquote className="mt-4 font-display text-lg font-bold leading-relaxed text-cream sm:text-[1.35rem]">
                “Setiap potong produk selalu melalui pengecekan tim quality control kami sebelum
                dirilis — mulai dari kerapian jahitan, pembersihan sisa benang, hingga memastikan
                produk bebas cacat saat sampai di tangan pelanggan.”
              </blockquote>
              <figcaption className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-cream/15 pt-4 text-xs uppercase tracking-[0.12em]">
                <span className="font-bold text-cream">
                  {BRAND_CONFIG_EXTENDED.spokespersonName}
                </span>
                <span className="text-terracotta" aria-hidden="true">
                  ·
                </span>
                <span className="text-cream/70">{BRAND_CONFIG_EXTENDED.spokespersonRole}</span>
              </figcaption>
            </figure>

            {/* Full Newsroom Link */}
            <div className="flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
              <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {language === "id"
                  ? "Ingin membaca versi halaman penuh beserta media kit resmi?"
                  : "Want the standalone newsroom view and official media kit?"}
              </p>
              <Button asChild variant="outline" size="sm" className="shrink-0">
                <Link to="/press">
                  <span>{language === "id" ? "Buka Halaman Newsroom" : "Open Newsroom Page"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </article>

          {/* Right 1/3 — Sticky Sidebar */}
          <aside className="min-w-0 space-y-5 self-start lg:sticky lg:top-[88px] lg:col-span-4">
            {/* Tentang Inspired27 Boilerplate Card */}
            <div className="border border-border bg-card p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-terracotta">
                    Media Kit
                  </p>
                  <h3 className="mt-1 font-display text-lg font-extrabold uppercase tracking-[-0.01em] text-foreground">
                    Tentang Inspired27
                  </h3>
                </div>
                <span className="border border-border bg-sand px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-muted-foreground">
                  EST. 2003
                </span>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                {BOILERPLATE_TEXT}
              </p>

              <Button
                type="button"
                variant={isCopied ? "terracotta" : "outline"}
                size="sm"
                className="mt-5 w-full"
                onClick={() => void handleCopyBoilerplate()}
              >
                {isCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Salin Teks</span>
                  </>
                )}
              </Button>
            </div>

            {/* Dedicated Media Contact Card */}
            <div className="border border-foreground bg-forest-deep p-6 text-cream">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-terracotta">
                Khusus Pers & Media
              </p>
              <h3 className="mt-1 font-display text-lg font-extrabold uppercase tracking-[-0.01em] text-cream">
                Media Contact
              </h3>
              <p className="mt-1.5 border-b border-cream/15 pb-4 text-xs leading-relaxed text-cream/70">
                Khusus Pers & Media — Terpisah dari CS Belanja. Hubungi tim kami untuk kebutuhan
                wawancara, peliputan, dan publikasi.
              </p>

              <div className="mt-4 space-y-3">
                {BRAND_CONFIG_EXTENDED.mediaContacts.map((contact) => {
                  const plainDigits = contact.phoneDisplay.replace(/\D/g, "");
                  const waHref = buildMediaWhatsappUrl(
                    contact,
                    `Halo ${contact.name}, saya menghubungi terkait keperluan pers & media Inspired27.`,
                  );

                  return (
                    <div key={contact.id} className="border border-cream/15 bg-forest p-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-display text-sm font-extrabold text-cream">
                          {contact.name}
                        </p>
                        <span className="font-mono text-xs text-cream/80 tabular-nums">
                          {plainDigits}
                        </span>
                      </div>

                      <div className="mt-3 grid grid-cols-2 gap-2">
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-w-0 items-center justify-center gap-1.5 bg-terracotta px-2.5 py-2 text-[10px] font-bold uppercase tracking-[0.08em] text-cream transition-all hover:brightness-110"
                        >
                          <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>WhatsApp</span>
                        </a>
                        <a
                          href={`tel:${contact.phoneE164}`}
                          className="inline-flex min-w-0 items-center justify-center gap-1.5 border border-cream/30 px-2.5 py-2 text-[10px] font-bold uppercase tracking-[0.08em] text-cream transition-colors hover:border-cream hover:bg-cream hover:text-forest-deep"
                        >
                          <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Telepon</span>
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Official Store & Social Channels */}
              <ul className="mt-5 space-y-2.5 border-t border-cream/15 pt-4 text-xs">
                <li>
                  <a
                    href={storePhone.href}
                    className="inline-flex max-w-full items-center gap-2 text-cream/85 transition-colors hover:text-terracotta"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
                    <span className="truncate">
                      Official Store: {BRAND_CONFIG_EXTENDED.officialStorePhone}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com/inspired27"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex max-w-full items-center gap-2 text-cream/85 transition-colors hover:text-terracotta"
                  >
                    <Instagram
                      className="h-3.5 w-3.5 shrink-0 text-terracotta"
                      aria-hidden="true"
                    />
                    <span className="truncate">@inspired27</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://tiktok.com/@inspired27store"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex max-w-full items-center gap-2 text-cream/85 transition-colors hover:text-terracotta"
                  >
                    <AtSign className="h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
                    <span className="truncate">@inspired27store</span>
                  </a>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
