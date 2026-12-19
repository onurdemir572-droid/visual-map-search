import { createFileRoute } from "@tanstack/react-router";
import { CategoryNav } from "@/components/site/CategoryNav";
import { HeroSearch } from "@/components/site/HeroSearch";
import { SiteHeader } from "@/components/site/SiteHeader";

const TITLE = "İnşaatÇevrem — Hangi malzeme, hangi mağazada stokta?";
const DESCRIPTION =
  "Malzemeyi yazın; stoğunda bulunduran mağazaları il ve ilçeye göre bulun. Malzeme, ilan, teklif talebi ve hizmetlerde arayın.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <CategoryNav />
      <main>
        <HeroSearch />
      </main>
    </div>
  );
}
