"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import type { HeroSearchData, SearchTab } from "@/types/home";

interface HeroSearchBarProps {
  data: HeroSearchData;
}

export function HeroSearchBar({ data }: HeroSearchBarProps) {
  const [activeTab, setActiveTab] = useState<SearchTab>("buy");
  const [selectedType, setSelectedType] = useState<string>(data.defaultType);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();
  const inputId = useId();

  useEffect(() => {
    if (!dropdownOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [dropdownOpen]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const tabLabel =
      data.tabs.find((tab) => tab.id === activeTab)?.label ?? "Buy";
    const trimmed = query.trim();
    setStatusMessage(
      trimmed
        ? `Searching ${tabLabel} · ${selectedType} for "${trimmed}"`
        : `Showing ${tabLabel} · ${selectedType} properties`
    );
  };

  return (
    <div className="w-full pt-[24px]">
      {/* Mode Tabs matching Figma node 1:12648 */}
      <div
        role="tablist"
        aria-label="Property search mode"
        className="flex w-full max-w-full overflow-hidden rounded-t-[8px] border-[0.5px] border-white backdrop-blur-[10.5px] sm:inline-flex sm:w-auto"
      >
        {data.tabs.map((tab, index) => {
          const isActive = activeTab === tab.id;
          const inactiveBg =
            index === 1 ? "bg-white/20" : "bg-white/10";
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveTab(tab.id);
                setStatusMessage(null);
              }}
              className={`btn-glow-outline inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 px-3 py-3 text-[15px] font-medium leading-[1.4] transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white sm:flex-none sm:gap-[10px] sm:px-10 sm:py-3.5 sm:text-[20px] sm:leading-[1.5] lg:px-[56px] lg:py-[16px] lg:text-[24px] ${
                isActive
                  ? "bg-white/50 text-white shadow-[0_0_20px_rgba(255,255,255,0.28)]"
                  : `${inactiveBg} text-white/70 hover:bg-white/30 hover:text-white`
              }`}
            >
              <span>{tab.label}</span>
              {tab.hasAiIcon && (
                <Image
                  src="/assets/icon-ai-sparkle-lg.svg"
                  alt=""
                  width={26}
                  height={30}
                  aria-hidden="true"
                  className="h-[22px] w-[19px] shrink-0 scale-x-[-1] lg:h-[30.2px] lg:w-[25.66px]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Search Panel matching Figma node 1:12659 */}
      <form
        onSubmit={handleSubmit}
        className="hero-search-glow w-full rounded-b-[8px] border-[0.5px] border-white bg-white px-4 py-5 backdrop-blur-[10.5px] sm:rounded-tr-[8px] sm:px-7 sm:py-8 lg:px-[32px] lg:py-[42px]"
      >
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-[8px]">
          {/* Type Selector */}
          <div
            ref={dropdownRef}
            className="relative flex flex-col gap-[8px] lg:shrink-0 lg:px-[32px]"
          >
            <span className="text-[16px] font-medium leading-[1.5] text-text-primary/70 lg:text-[22px]">
              {data.typeLabel}
            </span>
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={dropdownOpen}
              aria-controls={listboxId}
              onClick={() => setDropdownOpen((prev) => !prev)}
              className="flex min-h-[44px] cursor-pointer items-center justify-between gap-[16px] rounded text-left text-[18px] font-medium leading-[1.45] text-text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary lg:min-h-0 lg:text-[24px]"
            >
              <span className="whitespace-nowrap">{selectedType}</span>
              <Image
                src="/assets/icon-chevron-down.svg"
                alt=""
                width={28}
                height={28}
                aria-hidden="true"
                className={`h-[24px] w-[24px] shrink-0 transition-transform lg:h-[28px] lg:w-[28px] ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {dropdownOpen && (
              <ul
                id={listboxId}
                role="listbox"
                aria-label="Property type"
                className="absolute left-0 top-[calc(100%+10px)] z-30 min-w-[210px] rounded-[8px] border border-black/10 bg-white py-1.5 shadow-lg lg:left-[32px]"
              >
                {data.typeOptions.map((option) => (
                  <li key={option} role="option" aria-selected={selectedType === option}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedType(option);
                        setDropdownOpen(false);
                        setStatusMessage(null);
                      }}
                      className={`flex w-full cursor-pointer items-center px-4 py-2.5 text-left text-[15px] transition-colors hover:bg-black/5 focus-visible:bg-black/5 focus-visible:outline-none ${
                        selectedType === option
                          ? "font-semibold text-brand-accent"
                          : "font-medium text-text-primary"
                      }`}
                    >
                      {option}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Vertical Divider (desktop) */}
          <div
            aria-hidden="true"
            className="hidden h-[40px] w-px shrink-0 bg-black/15 lg:block"
          />

          {/* Where Search Input */}
          <div className="flex min-w-0 flex-1 flex-col gap-[8px] border-t border-black/10 pt-5 lg:border-t-0 lg:px-[42px] lg:pt-0">
            <label
              htmlFor={inputId}
              className="text-[16px] font-medium leading-[1.5] text-text-primary/70 lg:text-[22px]"
            >
              {data.whereLabel}
            </label>
            <div className="flex min-w-0 items-center gap-[12px]">
              <Image
                src="/assets/icon-search.svg"
                alt=""
                width={28}
                height={28}
                aria-hidden="true"
                className="h-[24px] w-[24px] shrink-0 lg:h-[28px] lg:w-[28px]"
              />
              <input
                id={inputId}
                type="text"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  if (statusMessage) setStatusMessage(null);
                }}
                placeholder={data.wherePlaceholder}
                className="min-h-[44px] min-w-0 flex-1 bg-transparent text-[16px] font-normal leading-[1.45] text-text-primary placeholder:text-black/50 placeholder:opacity-80 focus:outline-none focus-visible:underline lg:min-h-0 lg:text-[12px]"
              />
              <Image
                src="/assets/icon-ai-sparkle-sm.svg"
                alt=""
                width={18}
                height={21}
                aria-hidden="true"
                className="h-[19px] w-[16px] shrink-0 scale-x-[-1] lg:h-[21.19px] lg:w-[18px]"
              />
            </div>
          </div>

          {/* Vertical Divider (desktop) */}
          <div
            aria-hidden="true"
            className="hidden h-[40px] w-px shrink-0 bg-black/15 lg:block"
          />

          {/* Submit Button */}
          <div className="shrink-0 lg:w-[264px]">
            <Button
              type="submit"
              variant="primary"
              className="h-[56px] w-full whitespace-nowrap px-6 py-3 text-[16px] leading-[1.5] lg:h-[76px] lg:px-[42px] lg:py-[16px] lg:text-[20px]"
            >
              {data.ctaLabel}
            </Button>
          </div>
        </div>

        {statusMessage && (
          <p
            role="status"
            aria-live="polite"
            className="mt-4 text-sm font-medium text-brand-primary"
          >
            {statusMessage}
          </p>
        )}
      </form>
    </div>
  );
}
