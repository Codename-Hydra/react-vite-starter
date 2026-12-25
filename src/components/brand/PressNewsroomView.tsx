import {
  ArrowLeft,
  Calendar,
  Copy,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  Store,
} from "lucide-react";
import { toast } from "sonner";
import {
  BRAND_CONFIG_EXTENDED,
  buildMediaWhatsappUrl,
  buildStorePhoneUrl,
} from "@/config/brandConfig";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";

export const OFFICIAL_BOILERPLATE_ID =
  "Inspired27 adalah brand streetwear kasual independen yang berdiri sejak 2003 di Kota Malang, Jawa Timur. Berangkat dari kultur musik underground dan estetika Y2K, Inspired27 menghadirkan rangkaian outer, kemeja, kaos oversize, bawahan, dan tas harian dengan desain orisinal, kenyamanan pakai, serta standar pemeriksaan kualitas sebelum rilis. Kini Inspired27 beroperasi melalui tiga cabang di Malang Raya serta kanal digital resmi dengan semangat \"Dari Malang, Untuk Stylemu\".";

export interface PressNewsroomViewProps {
  onBackHome: () => void;
}

export function PressNewsroomView({ onBackHome }: PressNewsroomViewProps) {
  const { language } = useStore();
  const storePhone = buildStorePhoneUrl();

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(
        language === "id" ? `${label} disalin ke clipboard` : `${label} copied`,
      );
    } catch {
      toast.error(
        language === "id"
          ? "Gagal menyalin otomatis. Silakan salin teks secara manual."
          : "Could not copy automatically. Please copy the text manually.",
      );
    }
  };

  return (
    <div className="min-h-screen bg-cream text-foreground">
      {/* Top Newsroom Hero Band */}
      <section className="border-b border-cream/10 bg-forest-deep py-14 text-cream lg:py-20">
        <div className="container">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex cursor-pointer items-center gap-2 border border-cream/25 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-cream/85 transition-colors hover:border-terracotta hover:bg-terracotta hover:text-cream"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{language === "id" ? "Kembali ke Beranda" : "Back to Storefront"}</span>
          </button>

          <div className="mt-8 max-w-4xl">
            <div className="inline-flex flex-wrap items-center gap-3">
              <span className="bg-terracotta px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-cream">
                {language === "id" ? "Siaran Pers Resmi" : "Official Press Release"}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-cream/75">
                <Calendar className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                <span>18 Desember 2026</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-cream/75">
                <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                <span>Malang, Jawa Timur</span>
              </span>
            </div>

            <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-cream sm:text-5xl">
              Press & Newsroom — Inspired27 Perkuat Identitas Streetwear Lokal Malang Melalui Standar Kualitas & Eksplorasi Gaya
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-cream/75 sm:text-base">
              {BRAND_CONFIG_EXTENDED.tagline} ·{" "}
              {language === "id"
                ? "Rilis resmi untuk media, jurnalis gaya hidup, dan mitra komunitas."
                : "Official release for press, lifestyle journalists, and community partners."}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content + Media Kit Sidebar */}
      <section className="py-14 lg:py-20">
        <div className="container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Polished 18 Dec 2026 Press Release Article */}
            <article className="space-y-6 lg:col-span-8">
              <div className="border-b border-border pb-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-terracotta">
                  Untuk Segera Diterbitkan · Malang, 18 Desember 2026
                </p>
                <p className="mt-3 text-base leading-relaxed text-foreground sm:text-lg">
                  <strong>MALANG, 18 Desember 2026</strong> — Memasuki perjalanan lebih dari dua dekade sejak pertama kali berdiri pada 2003, <strong>Inspired27</strong> terus mempertegas posisinya sebagai salah satu pelopor streetwear kasual independen asal Malang. Membawa semangat{" "}
                  <strong>“Dari Malang, Untuk Stylemu”</strong>, Inspired27 menghadirkan koleksi pakaian harian yang mengutamakan karakter desain orisinal, kenyamanan pakai, dan konsistensi kualitas produksi.
                </p>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-foreground/90 sm:text-base">
                <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-foreground">
                  Langkah Independen Sejak 2003
                </h2>
                <p>
                  Inspired27 didirikan secara independen oleh <strong>Uji Kuswanto</strong> pada 2003 di Kota Malang, berangkat dari pengalaman membangun proyek fashion sebelumnya serta ketertarikan kuat terhadap kultur musik underground dan estetika Y2K. Dari sebuah titik temu komunitas muda lokal, brand ini bertumbuh secara konsisten dengan filosofi langkah pelan namun pasti — kuat, adaptif, dan berumur panjang.
                </p>
                <p>
                  Kini Inspired27 didukung oleh sekitar <strong>35 anggota tim</strong> lintas divisi produksi, operasional, pemasaran, dan administrasi, serta melayani pelanggan melalui <strong>tiga cabang di Malang Raya</strong> dan kanal penjualan digital resmi.
                </p>
              </div>

              <figure className="border-l-4 border-terracotta bg-sand p-6 sm:p-8">
                <Quote className="h-5 w-5 text-terracotta" aria-hidden="true" />
                <blockquote className="mt-3 font-display text-lg font-bold leading-relaxed text-foreground sm:text-xl">
                  “Setiap potong produk yang keluar ke pelanggan selalu melewati pengecekan tim quality control kami — mulai dari kerapian jahitan, pembersihan sisa benang, hingga memastikan produk bebas cacat sebelum dirilis.”
                </blockquote>
                <figcaption className="mt-4 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
                  — {BRAND_CONFIG_EXTENDED.spokespersonName}, {BRAND_CONFIG_EXTENDED.spokespersonRole}
                </figcaption>
              </figure>

              <div className="space-y-4 text-sm leading-relaxed text-foreground/90 sm:text-base">
                <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-foreground">
                  Fokus pada Kualitas Produk & Kenyamanan Harian
                </h2>
                <p>
                  Melalui kategori andalan seperti <strong>outer</strong>, <strong>kemeja</strong>, <strong>kaos oversize</strong>, celana kasual, hingga tas harian, Inspired27 merancang siluet bernuansa netral dan <em>earth tone</em> yang mudah dipadukan untuk aktivitas kampus, ruang kreatif, kerja kasual, maupun agenda akhir pekan.
                </p>
                <p>
                  Ke depan, Inspired27 memperkuat komunikasi visual melalui panduan <em>styling</em>, foto produk natural, dan keterlibatan langsung bersama pelanggan baik di toko fisik Malang maupun melalui kanal digital resmi di Instagram (<strong>@inspired27</strong>) dan TikTok (<strong>@inspired27store</strong>).
                </p>
              </div>

              <div className="border-t border-border pt-6">
                <h2 className="font-display text-lg font-extrabold uppercase tracking-tight text-foreground">
                  Tentang Inspired27
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {OFFICIAL_BOILERPLATE_ID}
                </p>
              </div>
            </article>

            {/* Right: Compact Media Kit Sidebar */}
            <aside className="space-y-5 lg:col-span-4">
              {/* Tagline & Boilerplate Card */}
              <div className="border border-border bg-card p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-terracotta">
                  Media Kit
                </p>
                <h2 className="mt-1 font-display text-xl font-extrabold uppercase text-foreground">
                  Boilerplate & Tagline
                </h2>

                <div className="mt-4 border border-border bg-sand p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    Tagline Resmi
                  </p>
                  <p className="mt-1 font-display text-lg font-extrabold text-foreground">
                    “{BRAND_CONFIG_EXTENDED.tagline}”
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(BRAND_CONFIG_EXTENDED.tagline, "Tagline resmi")
                    }
                    className="mt-3 inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-terracotta hover:text-foreground"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{language === "id" ? "Salin Tagline" : "Copy Tagline"}</span>
                  </button>
                </div>

                <div className="mt-4 border border-border bg-cream p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    Tentang Inspired27
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {OFFICIAL_BOILERPLATE_ID}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-4 w-full"
                    onClick={() =>
                      handleCopy(OFFICIAL_BOILERPLATE_ID, "Boilerplate Inspired27")
                    }
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {language === "id"
                        ? "Salin Boilerplate"
                        : "Copy Boilerplate"}
                    </span>
                  </Button>
                </div>
              </div>

              {/* Dedicated Press / Media Contacts (separate from shopping CS) */}
              <div className="border border-foreground bg-forest-deep p-6 text-cream">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-terracotta">
                  Khusus Pers & Media
                </p>
                <h3 className="mt-1 font-display text-lg font-extrabold uppercase text-cream">
                  Kontak Media Resmi
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-cream/70">
                  Terpisah dari layanan belanja pelanggan. Silakan hubungi tim media untuk wawancara, peliputan, atau permintaan aset.
                </p>

                <div className="mt-5 space-y-3">
                  {BRAND_CONFIG_EXTENDED.mediaContacts.map((contact) => (
                    <div
                      key={contact.id}
                      className="border border-cream/15 bg-forest p-4"
                    >
                      <p className="font-display text-sm font-extrabold text-cream">
                        {contact.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-cream/70">
                        {contact.role} · {contact.phoneDisplay}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <a
                          href={buildMediaWhatsappUrl(
                            contact,
                            `Halo ${contact.name}, saya menghubungi terkait kebutuhan media/pers Inspired27.`,
                          )}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-1.5 bg-terracotta px-3 py-2 text-[10px] font-bold uppercase tracking-[0.1em] text-cream transition-all hover:brightness-110"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>WhatsApp</span>
                        </a>
                        <a
                          href={`tel:${contact.phoneE164}`}
                          className="inline-flex items-center justify-center gap-1.5 border border-cream/30 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.1em] text-cream transition-colors hover:border-cream hover:bg-cream hover:text-forest-deep"
                        >
                          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Telepon</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Official Store Phone & Social Links */}
              <div className="border border-border bg-sand p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  Kanal Resmi
                </p>
                <ul className="mt-3 space-y-2.5 text-xs">
                  <li>
                    <a
                      href={storePhone.href}
                      className="inline-flex items-center gap-2 font-semibold text-foreground hover:text-terracotta"
                    >
                      <Phone className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                      <span>Telepon Toko: {BRAND_CONFIG_EXTENDED.officialStorePhone}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://instagram.com/inspired27"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 font-semibold text-foreground hover:text-terracotta"
                    >
                      <Instagram className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                      <span>Instagram @inspired27</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://tiktok.com/@inspired27store"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 font-semibold text-foreground hover:text-terracotta"
                    >
                      <Store className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                      <span>TikTok @inspired27store</span>
                    </a>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
