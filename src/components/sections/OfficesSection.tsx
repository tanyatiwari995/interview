import Image from "next/image";
import { SmallInfoIcon, StatIcon } from "@/components/ui/SectionIcons";
import type { OfficesData } from "@/types/home";

interface OfficesSectionProps {
  data: OfficesData;
}

export function OfficesSection({ data }: OfficesSectionProps) {
  return (
    <section
      id="offices"
      aria-labelledby="offices-heading"
      className="w-full bg-white"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-4 py-14 sm:px-8 lg:gap-[24px] lg:px-[160px] lg:py-[100px]">
        {/* Header Row */}
        <div
          data-reveal="up"
          className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-[24px]"
        >
          <div className="flex max-w-[425px] shrink-0 flex-col gap-[9.14px]">
            <p className="text-[16px] font-medium uppercase leading-normal text-brand-accent">
              {data.eyebrow}
            </p>
            <h2
              id="offices-heading"
              className="text-[20px] font-medium leading-normal text-[#070a0f]"
            >
              {data.heading}
            </h2>
          </div>
          <p className="max-w-[645px] text-[12px] font-light leading-[1.5] text-black">
            {data.description}
          </p>
        </div>

        {/* 4x2 Office Location Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-[12px] lg:gap-y-[26px]">
          {data.locations.map((office, index) => (
            <article
              key={office.id}
              data-reveal="up"
              data-reveal-delay={String((index % 4) + 1)}
              data-interactive-card
              className="flex flex-col overflow-hidden rounded-[12.59px] bg-white shadow-[0px_4px_20px_rgba(0,0,0,0.06)]"
            >
              <div className="relative h-[159.37px] w-full shrink-0 overflow-hidden">
                <Image
                  src={office.imageSrc}
                  alt={office.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 272px"
                  className="object-cover"
                />
                <span className="absolute left-[8.85px] top-[10.07px] inline-flex h-[29.35px] items-center justify-center rounded-[6.3px] bg-brand-accent px-[14px] font-inter text-[11.51px] font-bold leading-normal text-white">
                  {office.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-[12px] p-[10px] pt-[12px]">
                <h3 className="text-[17.71px] font-medium leading-tight text-[#222]">
                  {office.city}
                </h3>

                <ul className="flex flex-col gap-[10px] text-[12px] font-normal leading-[1.45] text-black lg:text-[8.85px] lg:leading-[1.4]">
                  <li className="flex items-start gap-[10px]">
                    <span className="mt-0.5">
                      <SmallInfoIcon type="pin" />
                    </span>
                    <span>{office.address}</span>
                  </li>
                  <li className="flex items-center gap-[10px]">
                    <SmallInfoIcon type="clock" />
                    <span>{office.hours}</span>
                  </li>
                  <li className="flex items-center gap-[10px]">
                    <SmallInfoIcon type="phone" />
                    <span>{office.phone}</span>
                  </li>
                  <li className="flex items-center gap-[10px]">
                    <SmallInfoIcon type="mail" />
                    <span className="truncate">{office.email}</span>
                  </li>
                </ul>

                <div className="mt-auto grid grid-cols-1 gap-[8px] pt-2 min-[380px]:grid-cols-2">
                  <a
                    href={office.mapsHref}
                    className="btn-glow-outline inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[2.52px] border-[1.48px] border-[#dddddd] px-2 text-[12px] font-medium text-black transition-colors hover:border-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black lg:h-[32.46px] lg:min-h-0 lg:text-[8.85px]"
                  >
                    <span>View On Maps</span>
                    <SmallInfoIcon type="pin" />
                  </a>
                  <a
                    href={office.appointmentHref}
                    className="btn-glow inline-flex min-h-[44px] items-center justify-center rounded-[2.52px] bg-brand-accent px-2 text-[12px] font-medium text-white transition-colors hover:bg-brand-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent lg:h-[32.46px] lg:min-h-0 lg:text-[8.85px]"
                  >
                    Book Appointment
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Maroon Gradient Stats Bar (Figma node 1:16196) */}
        <div
          data-reveal="up"
          data-interactive-card
          className="mt-2 grid grid-cols-1 gap-6 rounded-[14.62px] px-6 py-8 text-white sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:px-[42px] lg:py-[24px]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, #1c0309 0%, #820f2b 50%, #1c0309 100%)",
          }}
        >
          {data.stats.map((stat, index) => (
            <div
              key={stat.id}
              className={`flex items-center gap-[20px] lg:px-5 ${
                index > 0 ? "lg:border-l lg:border-white/50" : "lg:pl-0"
              }`}
            >
              <StatIcon
                name={stat.icon}
                className="h-[46px] w-[46px] shrink-0 text-white"
              />
              <div className="flex flex-col">
                {stat.number && (
                  <span className="text-[29.24px] font-normal leading-none">
                    {stat.number}
                  </span>
                )}
                <span className="text-[13.16px] font-normal leading-snug">
                  {stat.title}
                </span>
                <span className="mt-0.5 text-[10.69px] font-normal leading-snug text-white/85">
                  {stat.subtitle}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
