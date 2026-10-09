import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import AccessNotice from '@/components/AccessNotice';
import Intro from '@/components/Intro';
import BasicInfo from '@/components/BasicInfo';
import HistoryTimeline from '@/components/HistoryTimeline';
import HistoryStorySection from '@/components/HistoryStorySection';
import RouteSection from '@/components/RouteSection';
import HoursSection from '@/components/HoursSection';
import TicketsSection from '@/components/TicketsSection';
import TransportSection from '@/components/TransportSection';
import PracticalInfoSection from '@/components/PracticalInfoSection';
import WeatherSection from '@/components/WeatherSection';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import TopicLinks from '@/components/TopicLinks';
import LandmarksSection from '@/components/LandmarksSection';
import MapEmbed from '@/components/MapEmbed';
import FAQSection from '@/components/FAQSection';
import SourcesSection from '@/components/SourcesSection';
import Footer from '@/components/Footer';
import { ATTRACTION, BASE_URL, SCHEMA_IMAGES } from '@/lib/site';

type FaqItem = { q: string; a: string };

function buildTouristAttractionLd(description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    '@id': `${BASE_URL}/#attraction`,
    name: ATTRACTION.name,
    alternateName: ATTRACTION.alternateNames,
    description,
    url: BASE_URL,
    image: SCHEMA_IMAGES,
    isAccessibleForFree: true,
    address: {
      '@type': 'PostalAddress',
      streetAddress: ATTRACTION.streetAddress,
      addressLocality: ATTRACTION.addressLocality,
      addressRegion: ATTRACTION.addressRegion,
      postalCode: ATTRACTION.postalCode,
      addressCountry: ATTRACTION.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: ATTRACTION.latitude,
      longitude: ATTRACTION.longitude,
    },
    hasMap: ATTRACTION.mapsShareUrl,
    sameAs: [
      ATTRACTION.mapsShareUrl,
      ATTRACTION.officialTourismUrl,
      ATTRACTION.miculturaHeritageUrl,
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: ATTRACTION.googleRating,
      bestRating: 5,
      ratingCount: ATTRACTION.googleReviewCount,
    },
  };
}

function buildFaqLd(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = (await import(`@/messages/${locale}.json`)).default as any;
  const description =
    messages?.meta?.description ||
    'Comprehensive visitor guide to Plaza de Francia in Panama City, Provincia de Panamá, Panama.';
  const faqItems: FaqItem[] = (messages?.faq?.items || []) as FaqItem[];

  const touristAttractionLd = buildTouristAttractionLd(description);
  const faqLd = buildFaqLd(faqItems);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <AccessNotice />
        <Intro />
        <BasicInfo />
        <HistoryTimeline />
        <HistoryStorySection />
        <RouteSection />
        <HoursSection />
        <TicketsSection />
        <TransportSection />
        <PracticalInfoSection />
        <WeatherSection />
        <Gallery />
        <Reviews />
        <TopicLinks />
        <LandmarksSection />
        <MapEmbed />
        {faqItems.length > 0 && <FAQSection />}
        <SourcesSection />
      </main>
      <Footer />

      {/* Schema.org structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(touristAttractionLd) }}
      />
      {faqItems.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}
    </>
  );
}
