import Image from "next/image";
import { JourneyIcon } from "@/components/ui/SectionIcons";
import type { BuyingJourneyData } from "@/types/home";

interface BuyingJourneySectionProps {
  data: BuyingJourneyData;
}

export function BuyingJourneySection({ data }: BuyingJourneySectionProps) {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="w-full bg-white"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-4 py-12 sm:px-8 lg:gap-[32px] lg:px-[160px] lg:py-[50px]">
        {/* Dark Banner Header (Figma node 1:16958) */}
        <div
          data-reveal="scale"
          className="grid grid-cols-1 overflow-hidden bg-[#00060d] lg:h-[353.28px] lg:grid-cols-2 xl:grid-cols-[540px_1fr]"
        >
          <div className="flex flex-col justify-center gap-4 px-5 py-8 text-white sm:px-10 sm:py-10 lg:px-[50px]">
            <div className="flex flex-col items-start gap-1">
              <p className="text-[14px] font-medium uppercase leading-[1.5] tracking-[-0.005em] text-brand-accent sm:text-[16px] sm:leading-[1.6]">
                {data.bannerEyebrow}
              </p>
              <span
                aria-hidden="true"
                className="h-px w-full max-w-[207px] bg-brand-accent"
              />
            </div>

            <h2
              id="journey-heading"
              className="text-[28px] font-medium leading-[1.25] tracking-[-0.005em] sm:text-[36px] lg:text-[40px] lg:leading-[60px]"
            >
              {data.bannerHeading}
            </h2>

            <p className="max-w-[396px] text-[14px] font-light leading-[1.7] tracking-[-0.005em] text-white/90">
              {data.bannerDescription}
            </p>
          </div>

          <div className="relative h-[240px] w-full sm:h-[300px] lg:h-full">
            <Image
              src={data.bannerImageSrc}
              alt={data.bannerImageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 580px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Commitment Heading (Figma node 1:16966) */}
        <div
          data-reveal="up"
          className="mx-auto flex max-w-[414px] flex-col items-center gap-[13px] text-center"
        >
          <h3 className="text-[16px] font-light uppercase leading-[1.6] tracking-[-0.005em] text-[#00060d]">
            {data.commitmentHeading}
          </h3>
          <span
            aria-hidden="true"
            className="h-px w-full max-w-[260px] bg-brand-accent"
          />
          <p className="text-[12px] font-normal leading-[1.7] tracking-[-0.005em] text-[#00060d]">
            {data.commitmentDescription}
          </p>
        </div>

        {/* Alternating 6-Step Vertical Timeline (Figma node 1:16970) */}
        <div
          data-journey-timeline
          className="relative mx-auto w-full max-w-[1038px] pl-8 sm:pl-10 lg:pl-0"
        >
          {/* Vertical Spine Line — left-aligned on mobile/tablet, centered on desktop */}
          <div
            aria-hidden="true"
            data-journey-track
            className="absolute bottom-6 left-[10px] top-2 block w-[2.5px] -translate-x-1/2 sm:left-[12px] lg:bottom-8 lg:left-1/2 lg:top-0"
          >
            <span className="absolute inset-0 rounded-full bg-black/15" />
            <span className="journey-spine-fill absolute inset-0 rounded-full" />
            <span className="journey-spine-tip" />
          </div>

          <ol className="flex flex-col gap-10 lg:gap-[48px]">
            {data.steps.map((step) => {
              const isTextRight = step.side === "right";
              return (
                <li
                  key={step.number}
                  data-reveal={isTextRight ? "right" : "left"}
                  className="relative grid grid-cols-1 items-center gap-5 sm:gap-6 lg:grid-cols-2 lg:gap-[90px]"
                >
                  {/* Milestone Dot — aligned on mobile left spine and desktop center spine */}
                  <span
                    aria-hidden="true"
                    data-journey-dot
                    className="journey-dot absolute -left-[22px] top-[110px] z-10 block h-[10px] w-[10px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/35 sm:-left-[28px] lg:left-1/2 lg:top-1/2"
                  />

                  {/* Image Column */}
                  <div
                    data-depth="media"
                    className={`relative h-[200px] w-full overflow-hidden rounded-[6.56px] sm:h-[222px] ${
                      isTextRight ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <Image
                      src={step.imageSrc}
                      alt={step.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 450px"
                      className="object-cover"
                    />
                  </div>

                  {/* Step Content + Icon Circle */}
                  <div
                    className={`flex items-start gap-3 sm:gap-5 ${
                      isTextRight
                        ? "lg:order-2 lg:flex-row"
                        : "lg:order-1 lg:flex-row-reverse lg:text-left"
                    }`}
                  >
                    <div className="flex min-w-0 flex-1 items-start gap-3 sm:gap-4">
                      <span className="shrink-0 text-[28px] font-normal leading-none tracking-[-0.005em] text-black sm:text-[35px]">
                        {step.number}
                      </span>
                      <div className="flex min-w-0 flex-col items-start">
                        <h4 className="text-[19px] font-normal leading-[1.3] tracking-[-0.005em] text-black sm:text-[21px]">
                          {step.heading}
                        </h4>
                        <span
                          aria-hidden="true"
                          className="my-[8px] h-px w-[24px] bg-[#111]"
                        />
                        <p className="text-[12px] font-medium leading-[1.6] tracking-[-0.005em] text-black sm:leading-[1.7]">
                          {step.subheading}
                        </p>
                        <p className="mt-1 text-[12px] font-normal leading-[1.6] tracking-[-0.005em] text-black/80 lg:text-[10.94px] lg:leading-[1.7]">
                          {step.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-brand-accent/10 text-brand-accent sm:h-[110px] sm:w-[110px] lg:h-[120.31px] lg:w-[120.31px]">
                      <JourneyIcon
                        name={step.icon}
                        className="h-6 w-6 sm:h-12 sm:w-12"
                      />
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
