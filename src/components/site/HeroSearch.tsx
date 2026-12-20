import { useState, type FormEvent } from "react";
import { ArrowRight, Building2, MapPin, Search } from "lucide-react";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PROVINCES, districtsOf } from "@/lib/turkey-locations";
import mapAsset from "@/assets/dotted-map.webp.asset.json";
import tacAsset from "@/assets/sponsor-tac-yapi.png.asset.json";
import tuksallarAsset from "@/assets/sponsor-tuksallar.png.asset.json";
import { SponsorBanner } from "./SponsorBanner";

const TABS = [
  { id: "all", label: "Tümü", width: 60 },
  { id: "material", label: "Malzeme", width: 77 },
  { id: "listing", label: "İlan", width: 47 },
  { id: "quote", label: "Teklif talebi", width: 90 },
  { id: "service", label: "Hizmet", width: 67 },
] as const;

type TabId = (typeof TABS)[number]["id"];

const ALL = "__all__";

const chipClass =
  "h-[32px] w-auto justify-start gap-[5px] rounded-full border-0 bg-chip px-[11px] py-0 text-[14px] tracking-[-0.045em] text-pill-foreground shadow-pill data-[placeholder]:text-pill-foreground [&>svg:last-child]:ml-[3px] [&>svg:last-child]:size-[13px]";

export function HeroSearch() {
  const [tab, setTab] = useState<TabId>("all");
  const [query, setQuery] = useState("");
  const [province, setProvince] = useState(ALL);
  const [district, setDistrict] = useState(ALL);

  const districts = province === ALL ? [] : districtsOf(province);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const text = query.trim();
    if (!text) {
      toast("Lütfen aramak istediğiniz malzemeyi yazın.");
      return;
    }
    const place = [district === ALL ? null : district, province === ALL ? null : province]
      .filter(Boolean)
      .join(", ");
    const scope = TABS.find((t) => t.id === tab)?.label ?? "Tümü";
    toast(`"${text}" aranıyor`, {
      description: `${scope} · ${place || "Tüm Türkiye"}`,
    });
  }

  return (
    <section className="relative min-h-[754px] overflow-hidden">
      <img
        src={mapAsset.url}
        alt=""
        aria-hidden="true"
        width={1356}
        height={718}
        fetchPriority="high"
        className="pointer-events-none absolute top-[6px] left-1/2 -ml-[682px] h-[718px] w-[1356px] max-w-none select-none"
      />

      <SponsorBanner
        side="left"
        src={tacAsset.url}
        alt="Bandırma Taç Yapı Gereçleri sponsor görseli"
        caption="Sponsorlu — Bandırma Taç Yapı"
        width={186}
        height={621}
      />
      <SponsorBanner
        side="right"
        src={tuksallarAsset.url}
        alt="Tuksallar Alüminyum ve PVC Doğrama Sistemleri sponsor görseli"
        caption="Sponsorlu — Tuksallar"
        width={188}
        height={618}
      />

      <div className="relative z-20 flex flex-col items-center px-4 pt-[76px]">
        <h1
          data-fit="title"
          className="text-center text-[28px] leading-[34px] font-semibold tracking-[-0.06em] text-foreground md:text-[40px] md:leading-[48px] md:whitespace-nowrap"
        >
          Hangi malzeme, <span className="text-brand">hangi mağazada</span> stokta?
        </h1>
        <p
          data-fit="subtitle"
          className="mt-[6px] text-center text-[16.75px] leading-[20px] tracking-[-0.05em] text-subtitle"
        >
          Malzemeyi yazın; stoğunda bulunduran mağazaları il ve ilçeye göre bulun.
        </p>

        <div
          role="group"
          aria-label="Arama türü"
          className="mt-[41px] flex flex-wrap justify-center gap-[8px]"
        >
          {TABS.map((t) => {
            const active = t.id === tab;
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={active}
                onClick={() => setTab(t.id)}
                style={{ width: t.width }}
                className={`h-[30px] rounded-full text-[14px] leading-none tracking-[-0.045em] shadow-pill transition-colors ${
                  active
                    ? "bg-(image:--gradient-teal) text-primary-foreground"
                    : "bg-pill text-pill-foreground hover:bg-accent"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <form
          onSubmit={onSubmit}
          role="search"
          className="relative mt-[12px] h-[110px] w-full max-w-[710px] rounded-[20px] bg-card shadow-card"
        >
          <Search
            className="absolute top-[23px] left-[20px] size-[20px] text-foreground"
            strokeWidth={2.25}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ne arıyorsunuz? Örn. alçıpan"
            aria-label="Ne arıyorsunuz?"
            className="absolute top-[18px] right-[20px] left-[48px] h-[30px] bg-transparent text-[19px] leading-[30px] tracking-[-0.05em] text-card-foreground outline-hidden placeholder:text-card-foreground"
          />

          <div className="absolute bottom-[13px] left-[15px] flex items-center gap-[8px]">
            <Select
              value={province}
              onValueChange={(v) => {
                setProvince(v);
                setDistrict(ALL);
              }}
            >
              <SelectTrigger aria-label="İl" className={`${chipClass} min-w-[106px]`}>
                <MapPin className="size-[13px] shrink-0" strokeWidth={2} />
                <SelectValue>{province === ALL ? "Tüm İller" : province}</SelectValue>
              </SelectTrigger>
              <SelectContent className="max-h-[300px]">
                <SelectItem value={ALL}>Tüm İller</SelectItem>
                {PROVINCES.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={district} onValueChange={setDistrict}>
              <SelectTrigger aria-label="İlçe" className={`${chipClass} min-w-[118px]`}>
                <Building2 className="size-[13px] shrink-0" strokeWidth={2} />
                <SelectValue>{district === ALL ? "Tüm İlçeler" : district}</SelectValue>
              </SelectTrigger>
              <SelectContent className="max-h-[300px]">
                <SelectItem value={ALL}>Tüm İlçeler</SelectItem>
                {districts.map((d) => (
                  <SelectItem key={d} value={d}>
                    {d}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <button
            type="submit"
            aria-label="Ara"
            className="absolute right-[15px] bottom-[8px] flex size-[41px] items-center justify-center rounded-full bg-(image:--gradient-teal) text-primary-foreground shadow-go transition-transform hover:scale-105"
          >
            <ArrowRight className="size-[20px]" strokeWidth={2} />
          </button>
        </form>

        <p className="mt-[10px] flex items-center gap-[6px] text-[12.5px] leading-[20px] tracking-[-0.045em] text-hint">
          <kbd className="flex h-[18px] w-[38px] items-center justify-center rounded-[5px] bg-kbd font-sans text-[12px] font-semibold text-pill-foreground">
            Enter
          </kbd>
          <span data-fit="hint">ile arayın - malzeme, ilan, teklif talebi ve hizmetlerde arar</span>
        </p>
      </div>
    </section>
  );
}
