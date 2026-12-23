import Image from "next/image";
import type { ConnectionBannerData } from "@/types/home";

interface ConnectionBannerSectionProps {
  data: ConnectionBannerData;
}

export function ConnectionBannerSection({
  data,
}: ConnectionBannerSectionProps) {
  return (
    <section
      aria-labelledby="connection-banner-heading"
      className="w-full overflow-hidden border-y border-[#d9d9d9] bg-[#ebebeb]"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-8 px-4 py-14 sm:px-8 lg:min-h-[582px] lg:grid-cols-[1.25fr_0.95fr] lg:gap-10 lg:px-[160px] lg:py-[100px]">
        {/* Left Copy + CTA */}
        <div
          data-reveal="left"
          className="flex max-w-[798px] flex-col items-start gap-[28px]"
        >
          <h2
            id="connection-banner-heading"
            className="text-[32px] font-medium capitalize leading-[1.25] tracking-[-0.01em] text-[#111] sm:text-[42px] lg:text-[56px] lg:leading-[80px]"
          >
            {data.heading}
          </h2>

          <p className="max-w-[660px] text-[15px] font-normal leading-[1.8] tracking-[-0.005em] text-[#111] sm:text-[18px] lg:text-[20px] lg:leading-[1.9]">
            {data.description}
          </p>

          <a
            href={data.ctaHref}
            className="btn-glow inline-flex h-[56px] items-center justify-center gap-[22px] rounded-[8px] bg-brand-accent px-[20px] text-[16px] font-medium leading-none text-white transition-colors hover:bg-brand-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent lg:w-[270px] lg:text-[18.59px]"
          >
            <span>{data.ctaLabel}</span>
            <Image
              src="/assets/icon-arrow-right-white.svg"
              alt=""
              width={11}
              height={9}
              aria-hidden="true"
              className="h-[9.14px] w-[10.99px] shrink-0"
            />
          </a>
        </div>

        {/* Right Family Image (blended cleanly into #ebebeb surface) */}
        <div
          data-reveal="right"
          data-reveal-delay="1"
          data-depth="media-clean"
          className="relative mx-auto h-[260px] w-full max-w-[540px] sm:h-[320px] lg:h-[382px]"
        >
          <Image
            src={data.imageSrc}
            alt={data.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 540px"
            className="object-contain mix-blend-multiply"
          />
        </div>
      </div>
    </section>
  );
}
