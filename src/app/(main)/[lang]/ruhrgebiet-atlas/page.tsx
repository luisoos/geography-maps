import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "../dictionaries";
import { BackToHome } from "@/components/back-to-home";
import RuhrAtlas from "@/components/ruhr-atlas/RuhrAtlas";

export default async function RuhrgebietAtlasPage({
  params,
}: PageProps<"/[lang]/ruhrgebiet-atlas">) {
  const { lang } = await params;

  if (!hasLocale(lang)) {
    notFound();
  }

  const dict = await getDictionary(lang);

  return (
    <div className="min-h-full flex flex-col max-w-[97.5%] pt-10 md:pt-14 xl:max-w-7xl mx-auto pb-10">
      <div className="animate-main-entrance mb-3" data-delay="0">
        <BackToHome href={`/${lang}`} label={dict.home.backToOverview} />
      </div>
      <h1 className="animate-main-entrance text-xl" data-delay="1">{dict.ruhrAtlas.title}</h1>
      <p className="animate-main-entrance mt-1 text-sm text-muted-foreground max-w-2xl" data-delay="2">{dict.ruhrAtlas.subtitle}</p>
      <div className="animate-main-entrance mt-5" data-delay="3">
        <RuhrAtlas lang={lang} t={dict.ruhrAtlas} />
      </div>
    </div>
  );
}
