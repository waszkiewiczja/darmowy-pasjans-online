# Darmowy Pasjans Online

Klasyczny pasjans (Klondike Solitaire) w przeglądarce — za darmo, bez rejestracji.

**[Darmowy Pasjans Online](https://darmowy-pasjans-online.pl/)**

Strona główna zawiera opis i zasady gry. Rozgrywka jest dostępna pod adresem [darmowy-pasjans-online.pl/graj/](https://darmowy-pasjans-online.pl/graj/).

Podczas budowania React renderuje obie strony do statycznego HTML, który jest następnie hydratowany w przeglądarce. Opis, zasady, FAQ i instrukcja planszy są dostępne w odpowiedzi HTML także bez JavaScriptu. Losowe rozdanie jest tworzone dopiero w przeglądarce, aby uniknąć niezgodności podczas hydratacji. Kod planszy ładuje się osobno i nie jest potrzebny na stronie głównej. GitHub Pages serwuje gotowe pliki i nie obsługuje dynamicznego renderowania przy każdym żądaniu.

## SEO on-site

- Strona główna jest docelowym adresem frazy **darmowy pasjans online**. Podstrona gry ma odrębny title i H1 dla intencji **pasjans Klondike — gra**.
- Każda strona ma własny canonical, opis i Open Graph. Wspólna grafika udostępniania ma rozmiar 1200 × 630.
- Widoczne FAQ i JSON-LD korzystają z tych samych danych. Schematy opisują witrynę, strony, bezpłatną aplikację i ścieżkę nawigacji; nie zawierają wymyślonych ocen.
- Mapa witryny zawiera tylko dwa kanoniczne adresy. Plik robots wskazuje jej położenie i nie blokuje zasobów gry.
- `npm run test:render` buduje projekt i sprawdza gotowy HTML, metadane, nagłówki, FAQ, schematy i pliki dla robotów. `npm run lint` sprawdza kod.

Szczegóły audytu, ograniczenia i czynności po publikacji: [SEO-AUDIT.md](SEO-AUDIT.md).