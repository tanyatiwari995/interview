import Image from "next/image";
import { ValueIcon } from "@/components/ui/SectionIcons";
import type { WhatWeStandForData } from "@/types/home";

interface WhatWeStandForSectionProps {
  data: WhatWeStandForData;
}

export function WhatWeStandForSection({ data }: WhatWeStandForSectionProps) {
  return (
    <section
      id="values"
      aria-labelledby="values-heading"
      className="w-full bg-white"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 py-14 sm:px-8 lg:px-[160px] lg:py-[50px]">
        <div className="relative flex flex-col">
          {/* Top Split: Heading Left, Team Photo Right */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[420px_1fr] lg:items-start lg:gap-[48px]">
            <div
              data-reveal="left"
              className="flex flex-col items-start gap-[18px] lg:pl-[13px] lg:pt-[12px]"
            >
              <div>
                <h2
                  id="values-heading"
                  className="text-[32px] font-medium leading-[1.35] tracking-[-0.005em] text-black sm:text-[38px] lg:text-[43.77px] lg:leading-[1.6]"
                >
                  {data.heading}
                </h2>
                <span
                  aria-hidden="true"
                  className="mt-1 block h-[2.95px] w-[50.11px] bg-black"
                />
              </div>
              <p className="text-[15px] font-medium leading-[1.6] tracking-[-0.005em] text-black lg:text-[16.56px]">
                {data.subtitle}
              </p>
            </div>

            <div
              data-reveal="right"
              data-depth="media"
              className="relative h-[280px] w-full overflow-hidden rounded-[8px] sm:h-[380px] lg:h-[473px]"
            >
              <Image
                src={data.teamImageSrc}
                alt={data.teamImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Overlapping 4-Column Core Values Card Strip (Figma node 1:17209) */}
          <div
            data-reveal="up"
            data-reveal-delay="1"
            data-depth="float"
            className="relative z-10 mt-6 grid grid-cols-1 overflow-hidden rounded-[11.79px] bg-[#fffdfb] shadow-[0px_12px_36px_rgba(0,0,0,0.08)] sm:grid-cols-2 lg:-mt-[110px] lg:w-full lg:max-w-[1073px] lg:grid-cols-4"
          >
            {data.values.map((val, index) => (
              <article
                key={val.id}
                data-interactive-card
                className={`flex flex-col items-center px-5 py-8 text-center sm:px-[32px] sm:py-[42px] ${
                  index > 0 ? "border-t border-black/15 sm:border-t-0 lg:border-l lg:border-black/25" : ""
                } ${index >= 2 ? "sm:border-t lg:border-t-0" : ""} ${
                  index === 1 || index === 3 ? "sm:border-l sm:border-black/15 lg:border-black/25" : ""
                }`}
              >
                <div className="flex h-[56px] w-[56px] items-center justify-center text-black">
                  <ValueIcon name={val.icon} className="h-[48px] w-[48px]" />
                </div>
                <h3 className="mt-[16px] text-[16px] font-medium uppercase leading-[1.6] tracking-[-0.005em] text-black">
                  {val.heading}
                </h3>
                <p className="mt-[14px] text-[12px] font-light leading-[1.6] tracking-[-0.005em] text-black">
                  {val.description}
                </p>
                <span
                  aria-hidden="true"
                  className="mt-auto h-[2.95px] w-[50.11px] bg-black pt-0"
                  style={{ marginTop: "20px" }}
                />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
