import Image from "next/image";
import type { AwardsData } from "@/types/home";

interface AwardsSectionProps {
  data: AwardsData;
}

export function AwardsSection({ data }: AwardsSectionProps) {
  return (
    <section
      id="awards"
      aria-labelledby="awards-heading"
      className="w-full border border-[#eff4f7] bg-[#eff4f7]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-4 py-14 sm:px-8 lg:gap-[20px] lg:px-[160px] lg:py-[100px]">
        {/* Header */}
        <div
          data-reveal="up"
          className="flex max-w-[564px] flex-col items-start gap-[10.14px] tracking-[-0.01em]"
        >
          <p className="text-[15.56px] font-medium uppercase leading-normal text-brand-accent">
            {data.eyebrow}
          </p>
          <h2
            id="awards-heading"
            className="text-[22px] font-medium leading-normal text-black sm:text-[25.68px]"
          >
            {data.heading}
          </h2>
          <p className="max-w-[464px] text-[11.4px] font-normal leading-[17.1px] text-black/50">
            {data.description}
          </p>
        </div>

        {/* 2x2 Award Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-x-[35.4px] lg:gap-y-[37px]">
          {data.items.map((award, index) => (
            <article
              key={award.id}
              data-reveal="up"
              data-reveal-delay={String(Math.min(index + 1, 4))}
              data-interactive-card
              className="flex flex-col gap-4 rounded-[6.44px] border-[1.61px] border-[#ebe6e6] bg-white p-[12.87px] sm:flex-row sm:items-center sm:gap-[24px]"
            >
              <div className="relative h-[180.23px] w-full shrink-0 overflow-hidden rounded-t-[7.38px] bg-[#717171] sm:w-[246.21px]">
                <Image
                  src={award.imageSrc}
                  alt={award.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 246px"
                  className="object-cover"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col items-start gap-[14px]">
                <span className="inline-flex h-[27.22px] min-w-[107.07px] items-center justify-center rounded-[3.63px] bg-brand-accent px-3 text-[11px] font-semibold leading-normal text-white lg:text-[9.97px]">
                  {award.badge}
                </span>

                <h3 className="text-[15px] font-medium leading-normal text-black lg:text-[14.77px]">
                  {award.title}
                </h3>

                <p className="text-[12px] font-light leading-normal text-black lg:text-[10px]">
                  {award.subtitle}
                </p>

                <div className="mt-auto flex w-full items-center justify-between gap-3">
                  <a
                    href={award.href}
                    className="inline-flex min-h-[44px] items-center text-[12px] font-medium leading-normal text-[#111111] transition-colors hover:text-brand-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent lg:min-h-0 lg:text-[9.66px]"
                  >
                    {award.ctaLabel}
                  </a>
                  {award.sourceLogoSrc ? (
                    <Image
                      src={award.sourceLogoSrc}
                      alt={award.sourceLogoAlt ?? ""}
                      width={24}
                      height={16}
                      className="h-[14px] w-auto object-contain"
                    />
                  ) : (
                    <span className="text-[11.08px] font-medium leading-normal text-[#111111]">
                      {award.sourceLabel}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Full-Width View All Button (exact Figma wording preserved) */}
        <a
          href={data.ctaHref}
          data-reveal="up"
          className="btn-glow mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-[4.93px] bg-brand-accent px-4 text-[13px] font-medium leading-normal text-white transition-colors hover:bg-brand-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent lg:h-[34.26px] lg:min-h-0 lg:text-[11.46px]"
        >
          {data.ctaLabel}
        </a>
      </div>
    </section>
  );
}
