import TopicPage, { topicStaticParams, topicMetadata } from '@/lib/topicPage';

export const generateStaticParams = topicStaticParams;
export const generateMetadata = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  return topicMetadata('historia-plaza-de-francia', locale);
};

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  return <TopicPage topicId="historia-plaza-de-francia" params={params} />;
}
