import { Plus, Sprout, Star } from "lucide-react";
import logoMark from "@/assets/logo-mark.png.asset.json";

export function SiteHeader() {
  return (
    <header className="bg-header text-header-foreground">
      <div className="mx-auto flex h-[66px] max-w-[1400px] items-center px-3 lg:pr-0 lg:pl-[30px]">
        <div className="flex shrink-0 items-center self-start">
          <img
            src={logoMark.url}
            alt="İnşaatÇevrem logosu"
            width={62}
            height={60}
            className="h-[60px] w-[62px]"
          />
          <span
            data-fit="brand"
            className="mt-[5px] ml-[16px] text-[22.5px] leading-none font-bold tracking-[-0.01em]"
          >
            İnşaat<span className="text-line">Çevrem</span>
          </span>
        </div>

        <nav className="ml-[219px] hidden items-center gap-[33px] text-[17.5px] leading-none min-[1200px]:flex">
          <button type="button" data-fit="hn1" className="tracking-[-0.045em] hover:text-line">
            Nasıl Çalışır?
          </button>
          <button type="button" data-fit="hn2" className="tracking-[-0.045em] hover:text-line">
            İlanlar
          </button>
          <button type="button" className="flex items-center gap-[5px] hover:text-line">
            <Star className="size-[15px] fill-star text-star" />
            <span data-fit="hn3" className="tracking-[-0.045em]">
              Teklif Talepleri
            </span>
          </button>
        </nav>

        <div className="ml-auto flex shrink-0 items-center text-[17.5px] leading-none">
          <button
            type="button"
            className="hidden h-[38px] w-[153px] items-center justify-center gap-[6px] rounded-full bg-(image:--gradient-pricing) tracking-[-0.045em] sm:flex"
          >
            <Sprout className="size-[18px] text-star" />
            Fiyatlandırma
          </button>
          <button
            type="button"
            className="ml-[13px] flex h-[38px] w-[112px] items-center justify-center gap-[5px] rounded-full bg-(image:--gradient-post) tracking-[-0.045em]"
          >
            <Plus className="size-[20px]" strokeWidth={1.75} />
            İlan Ver
          </button>
          <button
            type="button"
            className="ml-[22px] hidden h-[38px] w-[101px] items-center justify-center rounded-[10px] bg-header-ghost text-[16.5px] tracking-[-0.045em] sm:flex"
          >
            Giriş / Kayıt
          </button>
        </div>
      </div>
    </header>
  );
}
