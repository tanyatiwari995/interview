export type SearchTab = "buy" | "rent" | "ai";

export interface HeroSearchData {
  tabs: ReadonlyArray<{
    id: SearchTab;
    label: string;
    hasAiIcon?: boolean;
  }>;
  typeLabel: string;
  defaultType: string;
  typeOptions: ReadonlyArray<string>;
  whereLabel: string;
  wherePlaceholder: string;
  ctaLabel: string;
}

export interface HeaderData {
  logoSrc: string;
  logoAlt: string;
  contactLabel: string;
  contactHref: string;
}

export interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  mirror?: boolean;
  shiftRight?: boolean;
  objectPositionClass?: string;
}

export interface HeroData {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  titleSuffix: string;
  description: string;
  backgroundImageSrc: string;
  backgroundImageAlt: string;
  slides: ReadonlyArray<HeroSlide>;
  search: HeroSearchData;
}

export interface DeveloperLogo {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface DeveloperStripData {
  label: string;
  logos: ReadonlyArray<DeveloperLogo>;
  moreLabel: string;
  moreHref: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  location: string;
  price: string;
  priceSuffix: string;
  configuration: string;
  possession: string;
  score: string;
  scoreVariant: "outline" | "filled";
  tag: string;
  filterCategories: ReadonlyArray<string>;
  imageSrc: string;
  imageAlt: string;
  developerLogoSrc: string;
  developerLogoAlt: string;
  href: string;
}

export interface FeaturedProjectsData {
  eyebrow: string;
  heading: string;
  description: string;
  filters: ReadonlyArray<string>;
  viewAllLabel: string;
  viewAllHref: string;
  projects: ReadonlyArray<ProjectItem>;
}

export interface CityMarketItem {
  id: string;
  name: string;
  avgPrice: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
}

export interface CityMarketsData {
  eyebrow: string;
  heading: string;
  description: string;
  cities: ReadonlyArray<CityMarketItem>;
}

export interface InsightItem {
  id: string;
  badge: string;
  title: string;
  summary: string;
  ctaLabel: string;
  imageSrc: string;
  imageAlt: string;
  publicationLogoSrc: string;
  publicationLogoAlt: string;
  publicationLogoWidth: number;
  publicationLogoHeight: number;
  href: string;
}

export interface MarketIntelligenceData {
  eyebrow: string;
  heading: string;
  description: string;
  items: ReadonlyArray<InsightItem>;
}

export interface AwardItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  sourceLabel?: string;
  sourceLogoSrc?: string;
  sourceLogoAlt?: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
}

export interface AwardsData {
  eyebrow: string;
  heading: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  items: ReadonlyArray<AwardItem>;
}

export interface ConsultationBannerData {
  imageSrc: string;
  imageAlt: string;
  ctaHref: string;
}

export type TrustIconName = "shield" | "advisory" | "trend" | "handshake";

export interface TrustCardItem {
  id: string;
  icon: TrustIconName;
  iconBg: string;
  iconColor: string;
  title: string;
  description: string;
}

export interface WhyTrustData {
  eyebrow: string;
  heading: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  cards: ReadonlyArray<TrustCardItem>;
}

export interface OfficeLocation {
  id: string;
  tag: string;
  city: string;
  address: string;
  hours: string;
  phone: string;
  email: string;
  imageSrc: string;
  imageAlt: string;
  mapsHref: string;
  appointmentHref: string;
}

export type StatIconName = "building" | "advisors" | "meetings" | "pin";

export interface PresenceStat {
  id: string;
  icon: StatIconName;
  number?: string;
  title: string;
  subtitle: string;
}

export interface OfficesData {
  eyebrow: string;
  heading: string;
  description: string;
  locations: ReadonlyArray<OfficeLocation>;
  stats: ReadonlyArray<PresenceStat>;
}

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  quote: string;
  authorLine: string;
  imageSrc: string;
  imageAlt: string;
}

export interface VideoTestimonialsData {
  eyebrow: string;
  heading: string;
  description: string;
  ctaLabel: string;
  featured: TestimonialItem;
  sideItems: ReadonlyArray<TestimonialItem>;
}

export interface EventItem {
  id: string;
  title: string;
  city: string;
  attendees: string;
  imageSrc: string;
  imageAlt: string;
  featured?: boolean;
}

export interface EventsData {
  eyebrow: string;
  heading: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  items: ReadonlyArray<EventItem>;
}

export type JourneyIconName =
  | "search"
  | "expert"
  | "visit"
  | "loan"
  | "book"
  | "support";

export interface JourneyStep {
  number: string;
  heading: string;
  subheading: string;
  description: string;
  icon: JourneyIconName;
  imageSrc: string;
  imageAlt: string;
  side: "left" | "right";
}

export interface BuyingJourneyData {
  bannerEyebrow: string;
  bannerHeading: string;
  bannerDescription: string;
  bannerImageSrc: string;
  bannerImageAlt: string;
  commitmentHeading: string;
  commitmentDescription: string;
  steps: ReadonlyArray<JourneyStep>;
}

export type ValueIconName = "integrity" | "accountability" | "commitment" | "excellence";

export interface CoreValueItem {
  id: string;
  icon: ValueIconName;
  heading: string;
  description: string;
}

export interface WhatWeStandForData {
  heading: string;
  subtitle: string;
  teamImageSrc: string;
  teamImageAlt: string;
  values: ReadonlyArray<CoreValueItem>;
}

export interface ConnectionBannerData {
  heading: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  imageSrc: string;
  imageAlt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ConversationFaqData {
  eyebrow: string;
  heading: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  imageSrc: string;
  imageAlt: string;
  faqHeading: string;
  faqDescription: string;
  faqCtaLabel: string;
  faqCtaHref: string;
  faqs: ReadonlyArray<FaqItem>;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterData {
  logoSrc: string;
  logoAlt: string;
  description: string;
  contactTitle: string;
  address: string;
  phone: string;
  email: string;
  quickLinksTitle: string;
  quickLinks: ReadonlyArray<FooterLink>;
  resourcesTitle: string;
  resourcesLinks: ReadonlyArray<FooterLink>;
}

export interface EventPromoModalData {
  brandLabel: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  bannerImageSrc: string;
  bannerImageAlt: string;
  date: string;
  day: string;
  time: string;
  timezone: string;
  city: string;
  address: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
}

export interface HomeData {
  header: HeaderData;
  hero: HeroData;
  developerStrip: DeveloperStripData;
  featuredProjects: FeaturedProjectsData;
  cityMarkets: CityMarketsData;
  marketIntelligence: MarketIntelligenceData;
  awards: AwardsData;
  consultationBanner: ConsultationBannerData;
  whyTrust: WhyTrustData;
  offices: OfficesData;
  videoTestimonials: VideoTestimonialsData;
  events: EventsData;
  eventPromoModal: EventPromoModalData;
  buyingJourney: BuyingJourneyData;
  whatWeStandFor: WhatWeStandForData;
  connectionBanner: ConnectionBannerData;
  conversationFaq: ConversationFaqData;
  footer: FooterData;
}
