import type { Metadata } from 'next';
import { getDictionary, hasLocale } from '../dictionaries';

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]/trade">): Promise<Metadata> {
  const { lang } = await params;

  if (!hasLocale(lang)) {
    return {
      title: 'Global Trade Map',
      description: 'Interactive visualization of international merchandise trade flows',
    };
  }

  const dictionary = await getDictionary(lang);

  return {
    title: dictionary.trade.title,
    description: dictionary.trade.title,
  };
}

export default function TradeLocLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="h-dvh w-full overflow-hidden">{children}</div>;
}