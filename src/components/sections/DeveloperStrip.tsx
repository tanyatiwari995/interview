import Image from "next/image";
import type { DeveloperStripData } from "@/types/home";

interface DeveloperStripProps {
  data: DeveloperStripData;
}

export function DeveloperStrip({ data }: DeveloperStripProps) {
  return (
    <section
      aria-label="Our Trusted Developers"
      className="relative z-10 w-full bg-[#f7f8f8] shadow-[0_14px_34px_rgba(0,0,0,0.08)] backdrop-blur-[15.073px]"
    >
      <div
        data-reveal="up"
        className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-center gap-x-8 gap-y-6 px-4 py-8 sm:px-8 lg:h-[120px] lg:flex-nowrap lg:gap-[40px] lg:px-[100px] lg:py-0"
      >
        <p className="w-full text-center font-manrope text-[12px] font-semibold uppercase leading-[18px] text-[#1a1a18] sm:w-[83px] sm:shrink-0 sm:text-left">
          {data.label}
        </p>

        <div
          aria-hidden="true"
          className="hidden h-[40px] w-px shrink-0 bg-[#1a1a18]/30 sm:block"
        />

        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-5 lg:flex-nowrap lg:gap-[40px]">
          {data.logos.map((logo) => (
            <div
              key={logo.id}
              className="flex shrink-0 items-center justify-center"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className="h-auto w-auto max-w-full object-contain"
                style={{ width: logo.width, height: logo.height }}
              />
            </div>
          ))}
        </div>

        <a
          href={data.moreHref}
          className="btn-glow-outline inline-flex min-h-[44px] min-w-[108px] shrink-0 items-center justify-center rounded-[7.153px] border-[1.192px] border-black px-[16px] text-[12px] font-normal leading-[1.5] text-black transition-colors hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black lg:h-[40px] lg:min-h-0 lg:w-[98px]"
        >
          {data.moreLabel}
        </a>
      </div>
    </section>
  );
}
