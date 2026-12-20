import { Building, Building2, Factory, Handshake, Home, Wrench, type LucideIcon } from "lucide-react";

type Item = { label: string; icon: LucideIcon; width?: number };

// Widths are the icon-to-icon distances of the layout, so every label keeps its place.
const DIRECTORY: Item[] = [
  { label: "Mağazalar", icon: Home, width: 167 },
  { label: "Üreticiler", icon: Factory, width: 160 },
  { label: "Müteahhitler", icon: Building2, width: 181 },
  { label: "Ustalar", icon: Wrench },
];

const PROJECTS: Item[] = [
  { label: "Kat Karşılığı", icon: Handshake, width: 180 },
  { label: "Proje Vitrini", icon: Building },
];

function Group({ title, items }: { title: string; items: Item[] }) {
  return (
    <div className="shrink-0">
      <div className="h-[16px] text-[13px] leading-[16px] tracking-[-0.045em] text-nav-label">
        {title}
      </div>
      <div className="mt-[4px] flex items-center">
        {items.map(({ label, icon: Icon, width }) => (
          <button
            key={label}
            type="button"
            style={width ? { width } : undefined}
            className="flex h-[28px] shrink-0 items-center gap-[14px] text-left text-[16px] leading-none font-semibold tracking-[-0.08em] whitespace-nowrap text-nav-foreground hover:text-primary"
          >
            <Icon className="size-[24px] shrink-0 text-nav-icon" strokeWidth={1.6} />
            <span data-fit={label}>{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function CategoryNav() {
  return (
    <nav aria-label="Kategoriler" className="overflow-x-auto border-b-2 border-line bg-strip">
      <div className="mx-auto flex h-[60px] w-max items-start pr-[20px] pl-4 pt-[6px]">
        <Group title="Firma rehberi" items={DIRECTORY} />
        <div className="mx-[52px] mt-[8px] h-[38px] w-px shrink-0 bg-border" />
        <Group title="Projeler" items={PROJECTS} />
      </div>
    </nav>
  );
}
