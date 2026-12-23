import Image from "next/image";
import Link from "next/link";
import type { ProjectItem } from "@/types/home";

interface ProjectCardProps {
  project: ProjectItem;
  highlighted?: boolean;
}

export function ProjectCard({ project, highlighted = false }: ProjectCardProps) {
  return (
    <article
      data-interactive-card
      className="flex h-full flex-col overflow-hidden rounded-[10px] bg-white shadow-[0px_2px_4px_rgba(0,0,0,0.08),0px_12px_24px_rgba(0,0,0,0.06)]"
    >
      {/* Image + Tag + Developer Logo */}
      <div className="relative h-[126px] w-full shrink-0 overflow-hidden">
        <Image
          src={project.imageSrc}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 256px"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[47px] bg-gradient-to-b from-black/60 to-transparent"
        />
        <span className="absolute left-[12px] top-[8px] inline-flex items-center justify-center rounded-[5px] bg-white px-[12.19px] py-[6.1px] font-inter text-[11px] font-medium leading-normal text-[#4d402d] lg:text-[9.14px]">
          {project.tag}
        </span>
        <div className="absolute bottom-0 left-[12px] flex h-[23px] w-[47px] items-center justify-center rounded-t-[3.05px] bg-white px-1.5">
          <Image
            src={project.developerLogoSrc}
            alt={project.developerLogoAlt}
            width={32}
            height={15}
            className="h-auto max-h-[15px] w-auto max-w-[33px] object-contain"
          />
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col px-[16px] pb-[10px] pt-[8px]">
        <h3 className="text-[16px] font-medium leading-normal text-[#222]">
          {project.name}
        </h3>
        <p className="mt-[7px] text-[12px] font-medium leading-normal text-[#a0a1a1]">
          {project.location}
        </p>

        <div className="mt-[7px] flex items-baseline gap-[3px] font-inter font-medium leading-normal">
          <span className="text-[16px] text-[#222]">{project.price}</span>
          <span className="text-[12px] text-[#a0a1a1]">
            {project.priceSuffix}
          </span>
        </div>

        <p className="mt-[7px] font-inter text-[12px] font-medium leading-normal text-[#a0a1a1] lg:text-[10px]">
          {project.configuration}
        </p>

        <div className="mt-[7px] flex flex-wrap items-center justify-between gap-2">
          <span className="whitespace-nowrap font-inter text-[11px] font-medium leading-normal text-[#a0a1a1] lg:text-[10px]">
            {project.possession}
          </span>
          <span
            className={`inline-flex h-[20px] shrink-0 items-center justify-center whitespace-nowrap rounded-full px-2 text-[10px] font-medium leading-normal text-[#198838] lg:h-[16px] lg:text-[6px] ${
              project.scoreVariant === "filled"
                ? "bg-[#f3f3df]"
                : "border border-[#198838]"
            }`}
          >
            {project.score}
          </span>
        </div>

        <Link
          href={project.href}
          className={`mt-auto inline-flex min-h-[44px] w-full items-center justify-between rounded-[2px] px-[14px] pt-0 text-[12px] font-medium leading-normal text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent lg:h-[32px] lg:min-h-0 lg:text-[10.24px] ${
            highlighted
              ? "btn-glow bg-brand-accent hover:bg-brand-accent-hover"
              : "btn-glow-dark bg-[#9c9c9c] hover:bg-brand-accent"
          }`}
          style={{ marginTop: "7px" }}
        >
          <span>View Details</span>
          <Image
            src="/assets/icon-arrow-right-white.svg"
            alt=""
            width={11}
            height={9}
            aria-hidden="true"
            className="h-[9.14px] w-[10.99px] shrink-0"
          />
        </Link>
      </div>
    </article>
  );
}
