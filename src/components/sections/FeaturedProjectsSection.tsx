"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ProjectCard } from "@/components/ui/ProjectCard";
import type { FeaturedProjectsData } from "@/types/home";

interface FeaturedProjectsSectionProps {
  data: FeaturedProjectsData;
}

export function FeaturedProjectsSection({
  data,
}: FeaturedProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<string>(data.filters[0]);

  const filteredProjects =
    activeFilter === data.filters[0]
      ? data.projects
      : data.projects.filter((project) =>
          project.filterCategories.includes(activeFilter)
        );

  const visibleProjects =
    filteredProjects.length > 0 ? filteredProjects : data.projects;

  return (
    <section
      id="projects"
      aria-labelledby="featured-projects-heading"
      className="w-full bg-white"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-4 py-14 sm:px-8 lg:gap-[13px] lg:px-[160px] lg:py-[100px]">
        {/* Header Row */}
        <div
          data-reveal="up"
          className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-[40px]"
        >
          <div className="flex flex-col items-start gap-[1.5px]">
            <p className="text-[15.36px] font-medium leading-normal text-brand-accent">
              {data.eyebrow}
            </p>
            <div className="flex items-center gap-1">
              <h2
                id="featured-projects-heading"
                className="text-[22px] font-medium leading-normal text-[#070a0f] sm:text-[24.38px]"
              >
                {data.heading}
              </h2>
              <Image
                src="/assets/icon-dropdown-triangle.svg"
                alt=""
                width={30}
                height={30}
                aria-hidden="true"
                className="h-[26px] w-[26px] shrink-0 sm:h-[29.7px] sm:w-[29.7px]"
              />
            </div>
            <p className="font-inter text-[11.52px] font-medium leading-normal text-[#a7a7a7]">
              {data.description}
            </p>
          </div>

          {/* Filter Pills + View All Link */}
          <div className="flex flex-wrap items-center gap-3 lg:flex-nowrap lg:gap-[21.33px]">
            {data.filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center whitespace-nowrap rounded-[3.05px] px-[15.24px] font-inter text-[12px] font-medium leading-normal transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent lg:h-[30.48px] lg:min-h-0 lg:text-[9.14px] ${
                    isActive
                      ? "btn-glow bg-brand-accent text-white"
                      : "btn-glow-outline border-[1.52px] border-[#ebeded] bg-white text-[#111] hover:border-brand-accent/50"
                  }`}
                >
                  {filter}
                </button>
              );
            })}

            <Link
              href={data.viewAllHref}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-[15.24px] whitespace-nowrap text-[13px] font-medium leading-normal text-brand-accent transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent lg:min-h-0 lg:text-[12.19px]"
            >
              <span>{data.viewAllLabel}</span>
              <Image
                src="/assets/icon-arrow-right-red.svg"
                alt=""
                width={12}
                height={9}
                aria-hidden="true"
                className="h-[9.14px] w-[12.19px] shrink-0"
              />
            </Link>
          </div>
        </div>

        {/* Project Cards Grid */}
        <div
          data-reveal="up"
          data-reveal-delay="1"
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[25px]"
        >
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              highlighted={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
