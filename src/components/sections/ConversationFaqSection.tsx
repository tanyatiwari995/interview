"use client";

import Image from "next/image";
import { useState } from "react";
import type { ConversationFaqData } from "@/types/home";

interface ConversationFaqSectionProps {
  data: ConversationFaqData;
}

export function ConversationFaqSection({
  data,
}: ConversationFaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="contact"
      aria-labelledby="conversation-heading"
      className="w-full bg-white"
    >
      {/* Top Split CTA Band */}
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-4 py-12 sm:px-8 lg:grid-cols-[1.15fr_0.95fr] lg:gap-0 lg:px-[120px] lg:pb-[42px] lg:pt-[50px]">
        <div
          data-reveal="left"
          className="flex max-w-[668px] flex-col items-start gap-[26px] lg:pr-10"
        >
          <div className="flex items-center gap-[11px]">
            <span
              aria-hidden="true"
              className="h-px w-[24px] shrink-0 bg-brand-accent"
            />
            <p className="text-[12px] font-semibold uppercase leading-none text-brand-accent sm:text-[14.02px]">
              {data.eyebrow}
            </p>
          </div>

          <h2
            id="conversation-heading"
            className="text-[30px] font-semibold capitalize leading-[1.2] text-[#e41d25] sm:text-[40px] lg:text-[48px] lg:leading-[60px]"
          >
            <span className="text-black">Every Great Investment Starts With </span>
            <span className="text-brand-accent">A Conversation</span>
          </h2>

          <p className="max-w-[656px] text-[14px] font-light leading-[26px] text-black sm:text-[16px] sm:leading-[30px]">
            {data.description}
          </p>

          <div className="flex w-full flex-col gap-[15px] sm:flex-row sm:flex-wrap">
            <a
              href={data.primaryCtaHref}
              className="btn-glow inline-flex h-[50px] items-center justify-center gap-[12px] rounded-[4px] bg-brand-accent px-[24px] text-[12px] font-medium uppercase text-white transition-colors hover:bg-brand-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
              <span>{data.primaryCtaLabel}</span>
              <Image
                src="/assets/icon-arrow-right-white.svg"
                alt=""
                width={11}
                height={9}
                aria-hidden="true"
                className="h-[9.14px] w-[10.99px] shrink-0"
              />
            </a>

            <a
              href={data.secondaryCtaHref}
              className="btn-glow-dark inline-flex h-[50px] items-center justify-center gap-[12px] rounded-[4px] bg-black px-[24px] text-[12px] font-medium uppercase text-white transition-colors hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.4 11.4 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.57 1 1 0 0 1-.25 1.02l-2.2 2.2z" />
              </svg>
              <span>{data.secondaryCtaLabel}</span>
            </a>
          </div>
        </div>

        <div
          data-reveal="right"
          data-reveal-delay="1"
          data-depth="media"
          className="relative h-[280px] w-full overflow-hidden rounded-[6px] sm:h-[340px] lg:h-[391px]"
        >
          <Image
            src={data.imageSrc}
            alt={data.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 568px"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at center, rgba(0,0,0,0) 0%, rgba(0,0,0,0.45) 100%)",
            }}
          />
        </div>
      </div>

      {/* Bottom FAQ Strip */}
      <div id="faq" className="w-full bg-[#faf9f9]">
        <div
          data-reveal="up"
          className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-8 px-4 py-10 sm:px-8 lg:min-h-[214px] lg:grid-cols-[minmax(280px,416px)_1fr] lg:items-center lg:gap-[46px] lg:px-[120px] lg:py-[32px]"
        >
          {/* Left ? Graphic + Intro */}
          <div className="flex items-center gap-[23px] lg:border-r lg:border-[#dddddd] lg:pr-8">
            <div className="flex h-[84px] w-[84px] shrink-0 items-center justify-center rounded-full border-[5px] border-brand-accent/70 text-[52px] font-medium leading-none text-brand-accent sm:h-[104px] sm:w-[104px] lg:h-[116px] lg:w-[116px]">
              ?
            </div>
            <div className="flex flex-col gap-[14px]">
              <h3 className="text-[18.91px] font-medium leading-tight text-black">
                {data.faqHeading}
              </h3>
              <p className="text-[12px] font-light capitalize leading-[20px] text-black">
                {data.faqDescription}
              </p>
              <a
                href={data.faqCtaHref}
                className="inline-flex min-h-[44px] items-center gap-[12px] text-[12.84px] font-medium leading-none text-brand-accent transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent lg:min-h-0"
              >
                <span>{data.faqCtaLabel}</span>
                <Image
                  src="/assets/icon-arrow-right-red.svg"
                  alt=""
                  width={11}
                  height={9}
                  aria-hidden="true"
                  className="h-[9.14px] w-[10.99px] shrink-0"
                />
              </a>
            </div>
          </div>

          {/* Right 5-Item Accordion */}
          <div className="flex flex-col divide-y divide-[#dddddd]">
            {data.faqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id} className="py-[6px] lg:py-[12px]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(faq.id)}
                    className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent lg:min-h-0"
                  >
                    <span className="text-[14px] font-light leading-snug text-black sm:text-[16px]">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center text-[18px] font-medium leading-none text-brand-accent transition-transform ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-2 pr-6 text-[13px] font-normal leading-relaxed text-[#444]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
