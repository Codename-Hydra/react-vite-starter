import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SearchDrawer } from "@/components/layout/SearchDrawer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { QuickViewModal } from "@/components/storefront/QuickViewModal";
import { PressNewsroomView } from "@/components/brand/PressNewsroomView";

export const Route = createFileRoute("/press")({
  head: () => ({
    meta: [
      { title: "Press & Newsroom — inspired27" },
      {
        name: "description",
        content:
          "Siaran pers resmi Inspired27 (18 Desember 2026), boilerplate media, standar kualitas, dan kontak pers resmi.",
      },
    ],
  }),
  component: PressRoute,
});

function PressRoute() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <PressNewsroomView onBackHome={() => void navigate({ to: "/" })} />
      </main>
      <SiteFooter />
      <SearchDrawer />
      <CartDrawer />
      <QuickViewModal />
    </div>
  );
}
