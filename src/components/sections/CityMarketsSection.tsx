import Image from "next/image";
import Link from "next/link";
import type { CityMarketsData } from "@/types/home";

interface CityMarketsSectionProps {
  data: CityMarketsData;
}

export function CityMarketsSection({ data }: CityMarketsSectionProps) {
  return (
    <section
      id="markets"
      aria-labelledby="city-markets-heading"
      className="w-full bg-white"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-4 py-14 sm:px-8 lg:gap-[24px] lg:px-[160px] lg:py-[100px]">
        {/* Header Row */}
        <div
          data-reveal="up"
          className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-[60px]"
        >
          <div className="flex flex-col gap-[9.14px]">
            <p className="text-[16px] font-medium leading-normal text-brand-accent">
              {data.eyebrow}
            </p>
            <h2
              id="city-markets-heading"
              className="text-[20px] font-medium leading-normal text-[#070a0f]"
            >
              {data.heading}
            </h2>
          </div>
          <p className="max-w-[439px] text-[14px] font-light leading-normal text-[#a7a7a7] sm:text-[16px]">
            {data.description}
          </p>
        </div>

        {/* 5 City Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-[10px]">
          {data.cities.map((city, index) => (
            <article
              key={city.id}
              data-reveal="up"
              data-reveal-delay={String(Math.min(index + 1, 5))}
              data-interactive-card
              className="flex flex-col overflow-hidden rounded-[4px] bg-white shadow-[0px_1px_3px_rgba(0,0,0,0.1),0px_13px_20px_rgba(0,0,0,0.05)]"
            >
              <div className="relative h-[124px] w-full shrink-0 overflow-hidden">
                <Image
                  src={city.imageSrc}
                  alt={city.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 216px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col gap-[8px] p-[16px]">
                <h3 className="text-[16px] font-medium leading-normal text-black">
                  {city.name}
                </h3>
                <p className="flex items-center gap-[9px] text-[12px] font-light leading-normal text-[#8d8d8d]">
                  <span>Avg Price</span>
                  <span className="font-medium text-[#474248]">
                    <span className="font-inter font-light">₹</span>{" "}
                    {city.avgPrice}
                    <span className="text-[#abaaaa]"> sq. ft.</span>
                  </span>
                </p>
                <Link
                  href={city.href}
                  className="btn-glow-outline mt-auto flex min-h-[44px] items-center justify-between rounded-[4px] border border-[#d9d9d9] px-[12px] py-[6px] text-[13px] font-medium leading-normal text-[#a4a4a4] transition-colors hover:border-brand-accent hover:text-brand-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent lg:min-h-0 lg:text-[12px]"
                >
                  <span>Explore {city.name}</span>
                  <Image
                    src="/assets/icon-arrow-right-gray.svg"
                    alt=""
                    width={10}
                    height={8}
                    aria-hidden="true"
                    className="h-[8px] w-[10px] shrink-0"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
