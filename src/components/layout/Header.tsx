import Image from "next/image";
import Link from "next/link";
import { MobileMenu } from "@/components/layout/MobileMenu";
import type { HeaderData } from "@/types/home";

interface HeaderProps {
  data: HeaderData;
}

export function Header({ data }: HeaderProps) {
  return (
    <header className="relative z-20 w-full">
      <div className="mx-auto flex h-[88px] w-full max-w-[1440px] items-center justify-between px-4 py-4 sm:px-8 lg:h-[128px] lg:px-[100px] lg:py-[28px]">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <Image
            src={data.logoSrc}
            alt={data.logoAlt}
            width={142}
            height={60}
            priority
            className="h-auto w-[112px] sm:w-[128px] lg:w-[142.02px]"
          />
        </Link>

        {/* Desktop Contact Us pill matching Figma node 1:12581 */}
        <a
          href={data.contactHref}
          className="btn-glow-white hidden h-[72px] shrink-0 items-center justify-center rounded-full bg-white px-[32px] py-[8px] text-[16px] font-medium leading-[1.5] text-text-primary backdrop-blur-[2px] transition-colors hover:bg-white/95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:inline-flex"
        >
          {data.contactLabel}
        </a>

        {/* Responsive menu drawer for viewports below 1024px (no mobile Figma frame) */}
        <MobileMenu
          contactLabel={data.contactLabel}
          contactHref={data.contactHref}
        />
      </div>
    </header>
  );
}
