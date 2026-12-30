import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "../../dictionaries";
import { BackToHome } from "@/components/back-to-home";
import ClimateDiagramGenerator from "@/components/climate-diagram-generator";

export default async function ClimateDiagrams({
  params,
}: PageProps<"/[lang]/climate-diagrams">) {
  const { lang } = await params;

  if (!hasLocale(lang)) {
    notFound();
  }

  const dictionary = await getDictionary(lang);

  return (
    <div>
      <div className="animate-main-entrance mb-3" data-delay="0">
        <BackToHome href={`/${lang}`} label={dictionary.home.backToOverview} />
      </div>
      <h1 className="animate-main-entrance text-xl" data-delay="1">{dictionary.climateDiagrams.title}</h1>
      <div className="animate-main-entrance" data-delay="2">
        <ClimateDiagramGenerator
        lang={lang}
        placeholder={dictionary.climateDiagrams.searchPlaceholder}
        emptyMessage={dictionary.climateDiagrams.noCities}
        generateMessage={dictionary.climateDiagrams.generate}
        generateLoadingMessage={dictionary.climateDiagrams.generateLoading}
        displayPrecipitationAsLineMessage={
          dictionary.climateDiagrams.displayPrecipitationAsLineMessage
        }
        showMinMessage={dictionary.climateDiagrams.showMinMessage}
        showMaxMessage={dictionary.climateDiagrams.showMaxMessage}
        showMeanMessage={dictionary.climateDiagrams.showMeanMessage}
        colorLabel={dictionary.shared.color}
        colorDescription={dictionary.shared.colorDescription}
        chartLabels={dictionary.climateDiagrams.chart}
        statsLabels={dictionary.climateDiagrams.stats}
        errorMessage={dictionary.climateDiagrams.error}
        displaySettingsHeading={dictionary.climateDiagrams.displaySettingsHeading}
        colorsHeading={dictionary.climateDiagrams.colorsHeading}
        precipitationColorMessage={dictionary.climateDiagrams.precipitationColorMessage}
      />
      </div>
    </div>
  );
}