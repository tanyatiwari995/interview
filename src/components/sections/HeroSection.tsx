import { Header } from "@/components/layout/Header";
import { HeroSearchBar } from "@/components/ui/HeroSearchBar";
import { HeroSlideshow } from "@/components/ui/HeroSlideshow";
import type { HeaderData, HeroData } from "@/types/home";

interface HeroSectionProps {
  header: HeaderData;
  hero: HeroData;
}

export function HeroSection({ header, hero }: HeroSectionProps) {
  return (
    <HeroSlideshow slides={hero.slides}>
      <Header data={header} />

      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-4 pb-6 pt-6 sm:px-8 sm:pt-14 lg:px-[160px] lg:pb-[64px] lg:pt-[86.5px]">
        {/* Hero text block matching Figma node 1:12451 */}
        <div className="hero-depth-fg flex max-w-[560px] flex-col items-start gap-4 text-white lg:gap-[20px]">
          <p className="hero-enter text-[13px] font-medium uppercase leading-[1.5] tracking-[-0.005em] sm:text-[20px] lg:whitespace-nowrap lg:text-[29px] lg:leading-[1.6]">
            {hero.eyebrow}
          </p>

          <h1 className="hero-enter-delay-1 font-bold tracking-[-0.01em]">
            <span className="block text-[44px] leading-[1.04] sm:text-[72px] lg:text-[100px] lg:leading-[72.8px]">
              {hero.titleLead}
            </span>
            <span className="mt-2 block text-[20px] leading-[1.25] sm:text-[28px] lg:mt-[12px] lg:text-[32px] lg:leading-[39px]">
              <span className="text-brand-accent">{hero.titleAccent}</span>
              {hero.titleSuffix}
            </span>
          </h1>

          <p className="hero-enter-delay-1 max-w-[480px] text-[14px] font-normal leading-[1.6] tracking-[-0.005em] sm:text-[17px] lg:text-[20px]">
            {hero.description}
          </p>
        </div>

        {/* Search widget matching Figma node 1:12646 */}
        <div className="hero-enter-delay-2 mt-8 w-full sm:mt-10 lg:mt-[86.5px]">
          <HeroSearchBar data={hero.search} />
        </div>
      </div>
    </HeroSlideshow>
  );
}
