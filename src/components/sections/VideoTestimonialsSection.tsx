"use client";

import Image from "next/image";
import { useState } from "react";
import type { TestimonialItem, VideoTestimonialsData } from "@/types/home";

interface VideoTestimonialsSectionProps {
  data: VideoTestimonialsData;
}

export function VideoTestimonialsSection({
  data,
}: VideoTestimonialsSectionProps) {
  const allItems: ReadonlyArray<TestimonialItem> = [
    data.featured,
    ...data.sideItems,
  ];
  const [activeIndex, setActiveIndex] = useState(0);
  const active = allItems[activeIndex] ?? data.featured;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="w-full bg-[#0b1310] text-white"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-4 py-14 sm:px-8 lg:flex-row lg:items-center lg:gap-[32px] lg:px-[160px] lg:py-[100px]">
        {/* Left Text Block */}
        <div
          data-reveal="left"
          className="flex max-w-[243px] shrink-0 flex-col items-start gap-[22px]"
        >
          <div className="flex flex-col gap-1">
            <p className="text-[17.94px] font-normal uppercase leading-normal tracking-[-0.01em] text-white">
              {data.eyebrow}
            </p>
            <h2
              id="testimonials-heading"
              className="text-[31.89px] font-normal leading-[45.18px] tracking-[-0.01em] text-white"
            >
              {data.heading}
            </h2>
          </div>

          <p className="text-[13.95px] font-medium leading-[1.45] tracking-[-0.01em] text-white/90">
            {data.description}
          </p>

          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev + 1) % allItems.length)}
            className="group inline-flex min-h-[44px] cursor-pointer items-center gap-[15px] text-[15.95px] font-medium tracking-[-0.01em] text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <span className="btn-glow-icon flex h-[41.41px] w-[41.41px] shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15 group-hover:border-brand-accent group-hover:bg-brand-accent/80">
              <svg width="14" height="16" viewBox="0 0 14 16" fill="white" aria-hidden="true">
                <path d="M1 1.5L13 8L1 14.5V1.5Z" />
              </svg>
            </span>
            <span>{data.ctaLabel}</span>
          </button>
        </div>

        {/* Center Main Testimonial Card + Dots */}
        <div
          data-reveal="scale"
          data-reveal-delay="1"
          className="flex min-w-0 flex-1 flex-col items-center gap-[12px]"
        >
          <article
            data-interactive-card
            className="w-full overflow-hidden rounded-[7.97px] border border-white/65 bg-[#0c1411]"
          >
            <div className="relative h-[220px] w-full overflow-hidden sm:h-[251.81px]">
              <Image
                src={active.imageSrc}
                alt={active.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 528px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-black/45"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="btn-glow-icon flex h-[68.88px] w-[68.88px] items-center justify-center rounded-full border border-white/85 bg-white/20 backdrop-blur-[2px]">
                  <svg width="23" height="26" viewBox="0 0 23 26" fill="white" aria-hidden="true">
                    <path d="M2 1.5L21 13L2 24.5V1.5Z" />
                  </svg>
                </span>
              </div>
            </div>

            <div className="px-6 py-4 sm:px-[35px] sm:py-[18px]">
              <blockquote className="text-[12px] font-medium leading-[18px] tracking-[-0.01em] text-white">
                {active.quote}
              </blockquote>
              <p className="mt-[10px] text-[12px] font-bold leading-[1.3] tracking-[-0.01em] text-white">
                {active.authorLine}
              </p>
            </div>
          </article>

          {/* 4 Dot Indicators (44x44px touch targets on mobile/tablet) */}
          <div
            role="tablist"
            aria-label="Select testimonial"
            className="flex items-center gap-0 sm:gap-1 lg:gap-[12px]"
          >
            {allItems.map((item, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`View testimonial from ${item.name}`}
                  onClick={() => setActiveIndex(index)}
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:h-5 lg:w-5"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-[8px] w-[8px] rounded-full transition-all ${
                      isSelected
                        ? "scale-125 bg-brand-accent shadow-[0_0_10px_rgba(229,26,75,0.7)]"
                        : "bg-white/40 hover:bg-white/70"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side Testimonial Stack */}
        <div
          data-reveal="right"
          data-reveal-delay="2"
          className="flex w-full shrink-0 flex-col gap-[15px] lg:w-[282.37px]"
        >
          {data.sideItems.map((item, idx) => {
            const targetIndex = idx + 1;
            const isSelected = activeIndex === targetIndex;
            return (
              <button
                key={item.id}
                type="button"
                data-interactive-card
                onClick={() => setActiveIndex(targetIndex)}
                className={`flex w-full cursor-pointer items-center gap-[13px] overflow-hidden rounded-[3.35px] border bg-[#0c1411] text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  isSelected
                    ? "border-brand-accent"
                    : "border-[#312b2b] hover:border-white/40"
                }`}
              >
                <div className="relative h-[97.67px] w-[99.66px] shrink-0 overflow-hidden rounded-l-[6.69px]">
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    sizes="100px"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-black/55"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-[6px] right-[6px] flex h-[30.6px] w-[30.6px] items-center justify-center rounded-full border border-white/40 bg-white/20"
                  >
                    <svg width="10" height="12" viewBox="0 0 10 12" fill="white">
                      <path d="M1 1L9 6L1 11V1Z" />
                    </svg>
                  </span>
                </div>
                <div className="min-w-0 pr-3">
                  <p className="truncate text-[13.95px] font-bold leading-snug tracking-[-0.01em] text-white">
                    {item.name}
                  </p>
                  <p className="truncate text-[10.63px] font-medium leading-[1.6] tracking-[-0.01em] text-white/80">
                    {item.location}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
