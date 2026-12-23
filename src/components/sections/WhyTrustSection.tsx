import Image from "next/image";
import { TrustIcon } from "@/components/ui/SectionIcons";
import type { WhyTrustData } from "@/types/home";

interface WhyTrustSectionProps {
  data: WhyTrustData;
}

export function WhyTrustSection({ data }: WhyTrustSectionProps) {
  return (
    <section
      id="why-investoxpert"
      aria-labelledby="why-trust-heading"
      className="w-full bg-[#f4f2f1]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-4 py-14 sm:px-8 lg:flex-row lg:items-start lg:justify-between lg:gap-[80px] lg:px-[160px] lg:py-[100px]">
        {/* Left Intro */}
        <div
          data-reveal="left"
          className="flex max-w-[260px] shrink-0 flex-col items-start gap-[10px]"
        >
          <p className="text-[11.72px] font-medium uppercase leading-normal text-brand-accent">
            {data.eyebrow}
          </p>
          <h2
            id="why-trust-heading"
            className="text-[20.76px] font-medium leading-[1.35] text-[#070a0f]"
          >
            {data.heading}
          </h2>
          <p className="text-[12.03px] font-light leading-[1.55] text-[#070a0f]">
            {data.description}
          </p>
          <a
            href={data.ctaHref}
            className="mt-2 inline-flex min-h-[44px] items-center gap-[12px] text-[13px] font-medium leading-normal text-black transition-colors hover:text-brand-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent lg:min-h-0 lg:text-[10.55px]"
          >
            <span>{data.ctaLabel}</span>
            <Image
              src="/assets/icon-arrow-right-red.svg"
              alt=""
              width={11}
              height={9}
              aria-hidden="true"
              className="h-[8.75px] w-[10.52px] shrink-0"
            />
          </a>
        </div>

        {/* Right 4 Feature Cards */}
        <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[18px]">
          {data.cards.map((card, index) => (
            <article
              key={card.id}
              data-reveal="up"
              data-reveal-delay={String(Math.min(index + 1, 4))}
              data-interactive-card
              className="flex flex-col items-start rounded-[6.01px] border border-[#dddddd]/30 bg-white p-[18px] shadow-[0px_2px_10px_rgba(0,0,0,0.03)]"
            >
              <div
                className="flex h-[48.11px] w-[48.11px] shrink-0 items-center justify-center rounded-full"
                style={{ backgroundColor: card.iconBg, color: card.iconColor }}
              >
                <TrustIcon name={card.icon} className="h-[22px] w-[22px]" />
              </div>
              <h3 className="mt-[10px] text-[12.5px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#111]">
                {card.title}
              </h3>
              <p className="mt-[9px] text-[12px] font-light leading-[1.45] tracking-[-0.01em] text-[#111]">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
