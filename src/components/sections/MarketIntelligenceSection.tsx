"use client";

import Image from "next/image";
import { useState } from "react";
import type { MarketIntelligenceData } from "@/types/home";

interface MarketIntelligenceSectionProps {
  data: MarketIntelligenceData;
}

export function MarketIntelligenceSection({
  data,
}: MarketIntelligenceSectionProps) {
  const [offset, setOffset] = useState(0);

  const rotatePrev = () => {
    setOffset((prev) => (prev - 1 + data.items.length) % data.items.length);
  };

  const rotateNext = () => {
    setOffset((prev) => (prev + 1) % data.items.length);
  };

  const orderedItems = data.items.map(
    (_, index) => data.items[(index + offset) % data.items.length]
  );

  return (
    <section
      id="insights"
      aria-labelledby="market-intelligence-heading"
      className="w-full bg-white"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-4 py-14 sm:px-8 lg:gap-[8px] lg:px-[160px] lg:py-[100px]">
        {/* Header */}
        <div
          data-reveal="up"
          className="flex max-w-[564px] flex-col items-start gap-[10.14px] tracking-[-0.01em]"
        >
          <p className="text-[17.42px] font-medium uppercase leading-normal text-brand-accent">
            {data.eyebrow}
          </p>
          <h2
            id="market-intelligence-heading"
            className="text-[21.77px] font-medium leading-normal text-[#070a0f]"
          >
            {data.heading}
          </h2>
          <p className="max-w-[464px] text-[11.4px] font-normal leading-[17.1px] text-black/50">
            {data.description}
          </p>
        </div>

        {/* 2x2 Cards Grid with Side Carousel Arrows */}
        <div data-reveal="up" data-reveal-delay="1" className="relative mt-4">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={rotatePrev}
            aria-label="Previous insights"
            className="btn-glow-icon hidden cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent xl:absolute xl:left-[-50px] xl:top-1/2 xl:flex xl:-translate-y-1/2"
          >
            <Image
              src="/assets/icon-circle-arrow-right.svg"
              alt=""
              width={40}
              height={40}
              aria-hidden="true"
              className="h-[40px] w-[40px] rotate-180"
            />
          </button>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-x-[35px] lg:gap-y-[37px]">
            {orderedItems.map((item) => (
              <article
                key={item.id}
                data-interactive-card
                className="flex flex-col gap-4 rounded-[6.44px] border-[1.61px] border-[#ebe6e6] bg-white p-[12.87px] shadow-[0px_4px_20px_rgba(0,0,0,0.03)] sm:flex-row sm:items-center sm:gap-[24px]"
              >
                <div className="relative h-[180.23px] w-full shrink-0 overflow-hidden rounded-t-[7.38px] bg-[#717171] sm:w-[246.21px]">
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 246px"
                    className="object-cover"
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col items-start gap-[14.48px]">
                  <span className="inline-flex h-[27.22px] items-center justify-center rounded-[3.63px] bg-brand-accent px-3 text-[11px] font-medium leading-normal text-white lg:text-[9.97px]">
                    {item.badge}
                  </span>

                  <h3 className="text-[15px] font-medium leading-normal text-black lg:text-[14.77px]">
                    {item.title}
                  </h3>

                  <p className="text-[12px] font-light leading-normal text-black lg:text-[10px]">
                    {item.summary}
                  </p>

                  <div className="mt-auto flex w-full items-center justify-between gap-3">
                    <a
                      href={item.href}
                      className="inline-flex min-h-[44px] items-center text-[12px] font-medium leading-normal text-[#11111180] transition-colors hover:text-brand-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent lg:min-h-0 lg:text-[9.66px]"
                    >
                      {item.ctaLabel}
                    </a>
                    <Image
                      src={item.publicationLogoSrc}
                      alt={item.publicationLogoAlt}
                      width={item.publicationLogoWidth}
                      height={item.publicationLogoHeight}
                      className="h-auto w-auto max-h-[14px] max-w-[93px] shrink-0 object-contain"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={rotateNext}
            aria-label="Next insights"
            className="btn-glow-icon hidden cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent xl:absolute xl:right-[-50px] xl:top-1/2 xl:flex xl:-translate-y-1/2"
          >
            <Image
              src="/assets/icon-circle-arrow-right.svg"
              alt=""
              width={40}
              height={40}
              aria-hidden="true"
              className="h-[40px] w-[40px]"
            />
          </button>

          {/* Compact mobile/tablet controls */}
          <div className="mt-6 flex items-center justify-center gap-4 xl:hidden">
            <button
              type="button"
              onClick={rotatePrev}
              aria-label="Previous insights"
              className="btn-glow-icon inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
            >
              <Image
                src="/assets/icon-circle-arrow-right.svg"
                alt=""
                width={40}
                height={40}
                aria-hidden="true"
                className="h-11 w-11 rotate-180"
              />
            </button>
            <button
              type="button"
              onClick={rotateNext}
              aria-label="Next insights"
              className="btn-glow-icon inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
            >
              <Image
                src="/assets/icon-circle-arrow-right.svg"
                alt=""
                width={40}
                height={40}
                aria-hidden="true"
                className="h-11 w-11"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
