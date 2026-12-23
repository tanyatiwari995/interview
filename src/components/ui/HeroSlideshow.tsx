"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import type { HeroSlide } from "@/types/home";

interface HeroSlideshowProps {
  slides: ReadonlyArray<HeroSlide>;
  intervalMs?: number;
  children: ReactNode;
}

export function HeroSlideshow({
  slides,
  intervalMs = 5500,
  children,
}: HeroSlideshowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener("change", syncMotion);
    return () => mq.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    if (slides.length <= 1 || paused || reducedMotion) return;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [slides.length, intervalMs, paused, reducedMotion]);

  const goToSlide = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <section
      aria-label="Hero"
      className="relative w-full overflow-hidden bg-black lg:min-h-[1024px]"
    >
      {/* Crossfading background slides with mouse/scroll 3D parallax */}
      <div
        aria-hidden="true"
        data-hero-parallax
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              className={`hero-slide absolute inset-0 ${
                isActive ? "hero-slide-active opacity-100" : "opacity-0"
              }`}
            >
              <div
                className={`relative h-full w-full ${
                  slide.shiftRight ? "lg:translate-x-[120px]" : ""
                }`}
              >
                <Image
                  src={slide.src}
                  alt=""
                  fill
                  priority={index === 0}
                  loading={index === 0 ? undefined : "eager"}
                  sizes="100vw"
                  className={`object-cover ${
                    slide.mirror ? "scale-x-[-1]" : ""
                  } ${slide.objectPositionClass ?? "object-center"}`}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Gradient overlays for crisp text contrast across all slides */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgb(0, 0, 0) 20.764%, rgba(0, 0, 0, 0) 68%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to left, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.24) 85.729%)",
        }}
      />
      {/* Extra contrast scrim on smaller viewports where text spans wider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/45 lg:hidden"
      />

      {/* Foreground layout */}
      <div className="relative z-10 flex w-full flex-col lg:min-h-[1024px]">
        {children}

        {/* Minimal responsive slideshow controls (44px tap targets) */}
        {slides.length > 1 && (
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-center gap-1 px-4 pb-5 sm:px-8 lg:justify-end lg:px-[160px] lg:pb-8">
            <div
              role="tablist"
              aria-label="Hero background slides"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/35 px-2 py-0.5 backdrop-blur-md"
            >
              {slides.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show slide ${index + 1}: ${slide.alt}`}
                    onClick={() => goToSlide(index)}
                    className="inline-flex min-h-[44px] min-w-[36px] cursor-pointer items-center justify-center px-1 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white sm:min-w-[40px]"
                  >
                    <span
                      className={`relative block h-[4px] overflow-hidden rounded-full transition-all duration-500 ${
                        isActive
                          ? "w-8 bg-white/35 shadow-[0_0_12px_rgba(229,26,75,0.65)] sm:w-10"
                          : "w-3 bg-white/45 hover:bg-white/75"
                      }`}
                    >
                      {isActive && (
                        <span
                          key={`${slide.id}-${activeIndex}-${paused || reducedMotion ? "static" : "run"}`}
                          className={`block h-full w-full rounded-full bg-brand-accent ${
                            !paused && !reducedMotion
                              ? "hero-slide-progress"
                              : ""
                          }`}
                          style={
                            !paused && !reducedMotion
                              ? { animationDuration: `${intervalMs}ms` }
                              : undefined
                          }
                        />
                      )}
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setPaused((prev) => !prev)}
                aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                className="inline-flex h-[44px] w-[36px] cursor-pointer items-center justify-center rounded-full text-white/85 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
              >
                {paused || reducedMotion ? (
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 14"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M1 1.5L11 7L1 12.5V1.5Z" />
                  </svg>
                ) : (
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 14"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <rect x="1.5" y="1.5" width="3" height="11" rx="0.8" />
                    <rect x="7.5" y="1.5" width="3" height="11" rx="0.8" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
