import Image from "next/image";
import Link from "next/link";
import type { FooterData } from "@/types/home";

interface FooterProps {
  data: FooterData;
}

export function Footer({ data }: FooterProps) {
  return (
    <footer className="w-full bg-black text-white">
      <div
        data-reveal="up"
        className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-8 lg:min-h-[495.53px] lg:grid-cols-4 lg:items-start lg:justify-between lg:gap-[32px] lg:px-[60px] lg:py-[120px] xl:grid-cols-[330px_324px_235px_223px] xl:gap-[40px] xl:px-[80px] xl:py-[154px]"
      >
        {/* Column 1: Logo & Description */}
        <div className="flex flex-col items-start gap-[32px]">
          <Link
            href="/"
            className="inline-flex rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <Image
              src={data.logoSrc}
              alt={data.logoAlt}
              width={142}
              height={60}
              className="h-auto w-[142.02px]"
            />
          </Link>
          <p className="text-[16px] font-normal leading-[1.5] text-white/95">
            {data.description}
          </p>
        </div>

        {/* Column 2: Contact Info */}
        <div className="flex flex-col gap-[12px]">
          <h3 className="text-[18px] font-semibold leading-[1.5] text-white">
            {data.contactTitle}
          </h3>
          <p className="text-[16px] font-normal leading-[1.5] text-white/90">
            {data.address}
          </p>
          <a
            href="tel:9880083870"
            className="text-[16px] font-normal leading-[1.5] text-white/90 transition-colors hover:text-brand-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {data.phone}
          </a>
          <a
            href="mailto:info@investoxpert.com"
            className="text-[16px] font-normal leading-[1.5] text-white/90 transition-colors hover:text-brand-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {data.email}
          </a>
        </div>

        {/* Column 3: Navigation Links */}
        <nav aria-label="Footer navigation" className="flex flex-col gap-[12px]">
          <h3 className="text-[18px] font-semibold leading-[1.5] text-white">
            {data.quickLinksTitle}
          </h3>
          <ul className="flex flex-col gap-[12px]">
            {data.quickLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-[16px] font-normal leading-[1.5] text-white/90 transition-colors hover:text-brand-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Column 4: Resources */}
        <nav aria-label="Footer resources" className="flex flex-col gap-[12px]">
          <h3 className="text-[18px] font-semibold leading-[1.5] text-white">
            {data.resourcesTitle}
          </h3>
          <ul className="flex flex-col gap-[12px]">
            {data.resourcesLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-[16px] font-normal leading-[1.5] text-white/90 transition-colors hover:text-brand-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
