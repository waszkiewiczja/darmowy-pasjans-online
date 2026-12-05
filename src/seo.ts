export const siteUrl = "https://darmowy-pasjans-online.pl";

export const pageSeo = {
  "/": {
    title: "Darmowy pasjans online – graj",
    description:
      "Darmowy pasjans online w przeglądarce, bez rejestracji i pobierania. Poznaj zasady Klondike, sprawdź wskazówki i zagraj na telefonie lub komputerze bez opłat.",
  },
  "/graj/": {
    title: "Pasjans Klondike – gra w przeglądarce | Zagraj",
    description:
      "Rozpocznij grę w pasjansa Klondike: dobieraj po jednej karcie, układaj kolumny i zbierz cztery kolory od asa do króla. Gra w przeglądarce, bez konta i opłat.",
  },
};

export const faqItems = [
  {
    question: "Czy pasjans jest całkowicie darmowy?",
    answer:
      "Tak. Możesz rozpocząć dowolną liczbę rozdań bez opłat, zakładania konta i rejestracji. Nie trzeba też pobierać ani instalować aplikacji.",
  },
  {
    question: "Jaki wariant pasjansa jest dostępny na stronie?",
    answer:
      "To klasyczny Klondike z talią 52 kart, siedmioma kolumnami i dobieraniem po jednej karcie. Po wykorzystaniu stosu dobierania możesz odwrócić go i przejrzeć karty ponownie.",
  },
  {
    question: "Jak grać w pasjansa na telefonie?",
    answer:
      "Otwórz stronę gry w przeglądarce telefonu. Przeciągnij odkrytą kartę palcem albo dotknij jej, a następnie wybierz kartę lub puste miejsce docelowe. Na komputerze te same ruchy wykonasz myszką.",
  },
  {
    question: "Czy każde rozdanie pasjansa można wygrać?",
    answer:
      "Nie. Losowe rozdanie nie gwarantuje wygranej, a dostępne ruchy zależą od kolejności kart. Jeśli nie możesz już wykonać użytecznego ruchu, przycisk „Nowa gra” pozwala rozpocząć kolejne rozdanie.",
  },
  {
    question: "Co robi przycisk Auto?",
    answer:
      "Przycisk Auto przenosi dostępne karty na stosy końcowe, gdy pozwalają na to zasady. Nie rozwiązuje całego rozdania i nie odkrywa za Ciebie wszystkich zakrytych kart.",
  },
];

export function structuredData(isGame: boolean) {
  const path = isGame ? "/graj/" : "/";
  const url = `${siteUrl}${path}`;
  const metadata = pageSeo[path];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: "Darmowy Pasjans Online",
        inLanguage: "pl-PL",
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: metadata.title,
        description: metadata.description,
        inLanguage: "pl-PL",
        isPartOf: { "@id": `${siteUrl}/#website` },
        ...(isGame
          ? {
              mainEntity: { "@id": `${siteUrl}/graj/#game` },
              breadcrumb: { "@id": `${siteUrl}/graj/#breadcrumb` },
            }
          : {}),
      },
      ...(isGame
        ? [
            {
              "@type": "WebApplication",
              "@id": `${siteUrl}/graj/#game`,
              name: "Pasjans Klondike",
              url,
              applicationCategory: "GameApplication",
              operatingSystem: "Any",
              browserRequirements: "Wymaga przeglądarki z obsługą JavaScript.",
              inLanguage: "pl-PL",
              isAccessibleForFree: true,
              offers: { "@type": "Offer", price: "0", priceCurrency: "PLN" },
            },
            {
              "@type": "BreadcrumbList",
              "@id": `${siteUrl}/graj/#breadcrumb`,
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Darmowy Pasjans Online",
                  item: `${siteUrl}/`,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Pasjans Klondike",
                  item: url,
                },
              ],
            },
          ]
        : [
            {
              "@type": "FAQPage",
              "@id": `${siteUrl}/#faq`,
              isPartOf: { "@id": `${siteUrl}/#webpage` },
              mainEntity: faqItems.map(({ question, answer }) => ({
                "@type": "Question",
                name: question,
                acceptedAnswer: { "@type": "Answer", text: answer },
              })),
            },
          ]),
    ],
  };
}
