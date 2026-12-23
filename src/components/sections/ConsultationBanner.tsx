import Image from "next/image";
import type { ConsultationBannerData } from "@/types/home";

interface ConsultationBannerProps {
  data: ConsultationBannerData;
}

/**
 * Full-bleed consultation banner corresponding to Figma node 1:15576.
 * Note: In the Figma source file this section is flattened into a single raster
 * image layer (including its headline and "Contact Us" button). We render the
 * exact exported asset and make the section keyboard-focusable / clickable to
 * preserve 100% visual fidelity while remaining accessible.
 */
export function ConsultationBanner({ data }: ConsultationBannerProps) {
  return (
    <section aria-label="Schedule a Free Consultation" className="w-full bg-[#120f0d]">
      <a
        href={data.ctaHref}
        data-reveal="scale"
        className="group relative mx-auto block w-full max-w-[1920px] overflow-hidden transition-shadow duration-500 hover:shadow-[0_0_40px_rgba(229,26,75,0.28)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-accent"
      >
        <div className="relative aspect-[1440/465] w-full">
          <Image
            src={data.imageSrc}
            alt={data.imageAlt}
            fill
            sizes="100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.01]"
          />
        </div>
      </a>
    </section>
  );
}
