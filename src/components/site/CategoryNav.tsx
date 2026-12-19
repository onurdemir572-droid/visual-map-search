import { Building, Building2, Factory, Handshake, Home, Wrench, type LucideIcon } from "lucide-react";

type Item = { label: string; icon: LucideIcon };

const DIRECTORY: Item[] = [
  { label: "Mağazalar", icon: Home },
  { label: "Üreticiler", icon: Factory },
  { label: "Müteahhitler", icon: Building2 },
  { label: "Ustalar", icon: Wrench },
];

const PROJECTS: Item[] = [
  { label: "Kat Karşılığı", icon: Handshake },
  { label: "Proje Vitrini", icon: Building },
];

function Group({ title, items, gap }: { title: string; items: Item[]; gap: string }) {
  return (
    <div className="shrink-0">
      <div className="h-[16px] text-[13px] leading-[16px] tracking-[-0.045em] text-nav-label">
        {title}
      </div>
      <div className={`mt-[3px] flex items-center ${gap}`}>
        {items.map(({ label, icon: Icon }) => (
          <button
            key={label}
            type="button"
            className="flex h-[28px] items-center gap-[13px] text-[16px] leading-none font-semibold tracking-[-0.055em] text-nav-foreground hover:text-primary"
          >
            <Icon className="size-[24px] text-nav-icon" strokeWidth={1.6} />
            <span data-fit={label}>{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function CategoryNav() {
  return (
    <nav
      aria-label="Kategoriler"
      className="overflow-x-auto border-b-2 border-line bg-strip"
    >
      <div className="mx-auto flex h-[60px] w-max items-start px-4 pt-[6px]">
        <Group title="Firma rehberi" items={DIRECTORY} gap="gap-[66px]" />
        <div className="mx-[52px] mt-[8px] h-[38px] w-px shrink-0 bg-border" />
        <Group title="Projeler" items={PROJECTS} gap="gap-[70px]" />
      </div>
    </nav>
  );
}
