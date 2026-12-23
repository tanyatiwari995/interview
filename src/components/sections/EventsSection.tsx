"use client";

import Image from "next/image";
import { useState } from "react";
import type { EventsData } from "@/types/home";

interface EventsSectionProps {
  data: EventsData;
}

export function EventsSection({ data }: EventsSectionProps) {
  const [featuredIndex, setFeaturedIndex] = useState(0);

  const rotateNext = () => {
    setFeaturedIndex((prev) => (prev + 1) % data.items.length);
  };

  const orderedEvents = data.items.map(
    (_, idx) => data.items[(idx + featuredIndex) % data.items.length]
  );

  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="w-full bg-white"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-4 py-14 sm:px-8 lg:flex-row lg:items-center lg:gap-[28px] lg:px-[126px] lg:py-[100px]">
        {/* Left Text & Button */}
        <div
          data-reveal="left"
          className="flex max-w-[254px] shrink-0 flex-col items-start gap-[21px]"
        >
          <p className="text-[14.02px] font-semibold uppercase leading-none text-brand-accent">
            {data.eyebrow}
          </p>
          <h2
            id="events-heading"
            className="text-[19.62px] font-semibold leading-[1.25] text-black"
          >
            {data.heading}
          </h2>
          <p className="text-[11.21px] font-light leading-[1.45] text-black">
            {data.description}
          </p>
          <a
            href={data.ctaHref}
            className="btn-glow inline-flex min-h-[44px] items-center gap-[18px] rounded-[4.93px] bg-brand-accent px-[16px] text-[13px] font-medium text-white transition-colors hover:bg-brand-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent lg:h-[34.26px] lg:min-h-0 lg:px-[12px] lg:text-[11.46px]"
          >
            <span>{data.ctaLabel}</span>
            <Image
              src="/assets/icon-arrow-right-white.svg"
              alt=""
              width={8}
              height={7}
              aria-hidden="true"
              className="h-[6px] w-[7px] shrink-0"
            />
          </a>
        </div>

        {/* Event Gallery Strip */}
        <div
          data-reveal="up"
          data-reveal-delay="1"
          className="grid min-w-0 flex-1 grid-cols-1 gap-2 sm:grid-cols-2 lg:flex lg:items-center lg:gap-[6px]"
        >
          {orderedEvents.map((ev, index) => (
            <button
              key={ev.id}
              type="button"
              data-interactive-card
              onClick={() =>
                setFeaturedIndex((featuredIndex + index) % data.items.length)
              }
              className={`group relative h-[193.24px] cursor-pointer overflow-hidden rounded-[6.8px] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent ${
                index === 0 ? "lg:flex-[1.87]" : "lg:flex-1"
              }`}
            >
              <Image
                src={ev.imageSrc}
                alt={ev.imageAlt}
                fill
                sizes={index === 0 ? "(max-width: 1024px) 100vw, 316px" : "(max-width: 1024px) 50vw, 169px"}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,0.95) 100%)",
                }}
              />
              <div className="absolute inset-x-[11px] bottom-[11px] flex flex-col gap-[6px] text-white">
                <p className="text-[11px] font-bold uppercase leading-tight tracking-[-0.01em] lg:text-[8.16px] lg:leading-[10.61px]">
                  {ev.title}
                </p>
                <p className="text-[11px] font-light leading-none tracking-[-0.01em] text-white/90 lg:text-[8.16px]">
                  {ev.city}
                </p>
                <p className="flex items-center gap-[4px] text-[11px] font-normal leading-none tracking-[-0.01em] lg:text-[8.16px]">
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M16 11a3 3 0 1 0-3-3 3 3 0 0 0 3 3zm-8 0a3 3 0 1 0-3-3 3 3 0 0 0 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05A4.22 4.22 0 0 1 17 16.5V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                  </svg>
                  <span>{ev.attendees}</span>
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Right Arrow Button */}
        <button
          type="button"
          onClick={rotateNext}
          aria-label="Next event"
          className="btn-glow btn-glow-icon inline-flex h-[44px] w-[44px] shrink-0 cursor-pointer items-center justify-center self-center rounded-full bg-brand-accent text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent lg:h-[40.73px] lg:w-[40.73px]"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
}
