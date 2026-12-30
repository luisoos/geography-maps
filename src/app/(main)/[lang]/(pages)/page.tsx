import { notFound } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { getDictionary, hasLocale } from "../dictionaries";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;

  if (!hasLocale(lang)) {
    notFound();
  }

  const dictionary = await getDictionary(lang);

  return (
    <div>
      <h1 className="animate-main-entrance text-xl" data-delay="0">{dictionary.home.title}</h1>
      <ul className="animate-main-entrance mt-2 list-disc list-inside" data-delay="1">
        <li>
          <a
            href={`/${lang}/climate-diagrams`}
            className={buttonVariants({ variant: "link", size: "default" })}
          >
            {dictionary.home.climateDiagrams}
          </a>
        </li>
        <li>
          <a
            href={`/${lang}/trade`}
            className={buttonVariants({ variant: "link", size: "default" })}
          >
            {dictionary.home.trade}
          </a>
        </li>

        <li>
          <a
            href={`/${lang}/ruhrgebiet-atlas`}
            className={buttonVariants({ variant: "link", size: "default" })}
          >
            {dictionary.home.ruhrAtlas}
          </a>
        </li>
      </ul>
    </div>
  );
}