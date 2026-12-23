import { Suspense } from "react";
import { connection } from "next/server";
import { Footer } from "@/components/layout/Footer";
import { AwardsSection } from "@/components/sections/AwardsSection";
import { BuyingJourneySection } from "@/components/sections/BuyingJourneySection";
import { CityMarketsSection } from "@/components/sections/CityMarketsSection";
import { ConnectionBannerSection } from "@/components/sections/ConnectionBannerSection";
import { ConsultationBanner } from "@/components/sections/ConsultationBanner";
import { ConversationFaqSection } from "@/components/sections/ConversationFaqSection";
import { DeveloperStrip } from "@/components/sections/DeveloperStrip";
import { EventsSection } from "@/components/sections/EventsSection";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { MarketIntelligenceSection } from "@/components/sections/MarketIntelligenceSection";
import { OfficesSection } from "@/components/sections/OfficesSection";
import { VideoTestimonialsSection } from "@/components/sections/VideoTestimonialsSection";
import { WhatWeStandForSection } from "@/components/sections/WhatWeStandForSection";
import { WhyTrustSection } from "@/components/sections/WhyTrustSection";
import { EventPromoModal } from "@/components/ui/EventPromoModal";
import { InteractiveEffects } from "@/components/ui/InteractiveEffects";
import { getHomeData } from "@/lib/getHomeData";

/**
 * Dynamic content wrapper (Server Component).
 *
 * Calls `await connection()` before loading data so rendering waits for an
 * incoming user request (per-request SSR in the Next.js App Router).
 *
 * Wrapped in `<Suspense>` because this project enables Next.js 16 Cache
 * Components (`cacheComponents: true`), which requires request-time work to
 * sit inside a Suspense boundary so the static shell can prerender cleanly.
 *
 * Note: For marketing homepage content that changes infrequently, static
 * rendering (or ISR via `revalidate`) is generally better for TTFB, caching,
 * and lower server load.
 */
async function HomePageContent() {
  await connection();
  const data = await getHomeData();

  return (
    <>
      <main>
        <HeroSection header={data.header} hero={data.hero} />
        <DeveloperStrip data={data.developerStrip} />
        <FeaturedProjectsSection data={data.featuredProjects} />
        <CityMarketsSection data={data.cityMarkets} />
        <MarketIntelligenceSection data={data.marketIntelligence} />
        <AwardsSection data={data.awards} />
        <ConsultationBanner data={data.consultationBanner} />
        <WhyTrustSection data={data.whyTrust} />
        <OfficesSection data={data.offices} />
        <VideoTestimonialsSection data={data.videoTestimonials} />
        <EventsSection data={data.events} />
        <BuyingJourneySection data={data.buyingJourney} />
        <WhatWeStandForSection data={data.whatWeStandFor} />
        <ConnectionBannerSection data={data.connectionBanner} />
        <ConversationFaqSection data={data.conversationFaq} />
      </main>
      <Footer data={data.footer} />
      <EventPromoModal data={data.eventPromoModal} />
      <InteractiveEffects />
    </>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div
          className="min-h-screen w-full bg-black"
          aria-label="Loading homepage"
        />
      }
    >
      <HomePageContent />
    </Suspense>
  );
}
