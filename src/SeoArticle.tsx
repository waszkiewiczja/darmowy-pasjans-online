import { faqItems } from "./seo.ts";

export default function SeoArticle() {
  return (
    <article className="seo-article">
      <div className="landing-hero">
        <div className="hero-copy">
          <span className="hero-eyebrow">
            <span aria-hidden="true">✦</span> CHWILA TYLKO DLA CIEBIE
          </span>
          <h1>
            Darmowy Pasjans <span>Online</span>
          </h1>

          <p>
            <strong>Darmowy pasjans online</strong> to klasyczny Klondike, w
            który zagrasz bezpośrednio w przeglądarce – bez rejestracji, bez
            pobierania i bez opłat. Dobieraj po jednej karcie i układaj cztery
            kolory od asa do króla. Rozpocznij rozdanie na komputerze lub
            telefonie albo najpierw poznaj zasady poniżej.
          </p>
          <a className="play-button" href="/graj/">
            Zagraj w pasjansa <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-halo" />
          <div className="art-card art-card-back">
            <span>♣</span>
          </div>
          <div className="art-card art-card-middle">
            <span>
              A<br />♥
            </span>
            <b>♥</b>
          </div>
          <div className="art-card art-card-front">
            <span>
              A<br />♠
            </span>
            <b>♠</b>
          </div>
          <span className="art-sparkle art-sparkle-one">✦</span>
          <span className="art-sparkle art-sparkle-two">✧</span>
        </div>
      </div>

      <div className="article-content">
        <nav className="article-toc" aria-label="Spis treści poradnika">
          <strong>Przejdź do wybranej sekcji</strong>
          <ul>
            <li>
              <a href="#zasady">Zasady pasjansa Klondike</a>
            </li>
            <li>
              <a href="#na-telefonie">Gra na telefonie i komputerze</a>
            </li>
            <li>
              <a href="#wskazowki">Wskazówki do gry</a>
            </li>
            <li>
              <a href="#faq">Najczęściej zadawane pytania</a>
            </li>
          </ul>
        </nav>
        <div className="article-label">
          POZNAJ GRĘ <span>♦</span>
        </div>
        <h2>Czym jest pasjans?</h2>
        <p>
          Pasjans, znany również jako Klondike Solitaire, to jedna z
          najpopularniejszych jednoosobowych gier karcianych na świecie. Celem
          gry jest ułożenie wszystkich 52 kart na czterech stosach
          fundamentowych – od asa do króla – w ramach jednego koloru. Gra wymaga
          strategicznego myślenia, planowania ruchów i odrobiny szczęścia.
        </p>

        <h2 id="zasady">Jak grać w pasjansa Klondike? Zasady krok po kroku</h2>
        <p>
          Rozdanie zaczyna się od siedmiu kolumn, zawierających kolejno od
          jednej do siedmiu kart. W każdej kolumnie tylko wierzchnia karta jest
          odkryta. Pozostałe 24 karty trafiają do stosu dobierania. Aby wygrać,
          przenieś wszystkie karty na cztery stosy końcowe.
        </p>
        <ul>
          <li>
            <strong>Tableau (7 kolumn)</strong> – karty układamy naprzemiennie
            kolorami (czerwony na czarny) w kolejności malejącej (np. 10♠ na
            J♥).
          </li>
          <li>
            <strong>Fundamenty (4 stosy końcowe)</strong> – tutaj odkładamy
            karty od asa do króla w ramach jednego koloru karcianego: pik, kier,
            karo lub trefl (np. A♠, 2♠, 3♠…).
          </li>
          <li>
            <strong>Stos dobierania</strong> – kliknij, aby dobrać jedną kartę.
            Gdy stos się skończy, kliknij ponownie, aby go odwrócić.
          </li>
          <li>
            <strong>Przenoszenie kart</strong> – przeciągnij odkrytą kartę lub
            uporządkowaną sekwencję między kolumnami. Możesz też wybrać kartę i
            kliknąć cel. Dwukrotne kliknięcie wierzchniej odkrytej karty
            przeniesie ją na fundament, jeśli ruch jest dozwolony.
          </li>
          <li>
            <strong>Puste kolumny i odkrywanie</strong> – pustą kolumnę może
            zająć tylko król lub sekwencja zaczynająca się od króla. Po
            usunięciu odkrytych kart kolejna zakryta karta odsłania się
            automatycznie.
          </li>
        </ul>

        <h2>Dlaczego warto grać w pasjansa online?</h2>
        <ul>
          <li>
            <strong>Planowanie ruchów</strong> – każde rozdanie daje okazję do
            porównywania możliwości i szukania kolejnych ruchów.
          </li>
          <li>
            <strong>Relaks i odstresowanie</strong> – spokojny charakter gry
            pomaga się zrelaksować po ciężkim dniu.
          </li>
          <li>
            <strong>Dostępność</strong> – graj na komputerze, tablecie lub
            telefonie. Nasza wersja jest w pełni responsywna.
          </li>
          <li>
            <strong>Bez reklam i opłat</strong> – nasz darmowy pasjans online
            jest całkowicie bezpłatny, bez ukrytych kosztów.
          </li>
        </ul>

        <h2 id="na-telefonie">
          Pasjans na telefon i komputer – bez instalacji
        </h2>
        <p>
          Nasz <strong>pasjans online</strong> został zaprojektowany tak, aby
          działał zarówno na dużych ekranach komputerów, jak i na małych
          wyświetlaczach smartfonów. Interfejs automatycznie dostosowuje się do
          rozmiaru ekranu – karty, przyciski i układ gry skalują się płynnie.
          Możesz przeciągać karty palcem na ekranie dotykowym lub klikać myszką
          – wybór należy do Ciebie.
        </p>

        <h2 id="wskazowki">Wskazówki do pasjansa: jak planować ruchy?</h2>
        <ol>
          <li>
            <strong>Odkrywaj zakryte karty</strong> – priorytetowo traktuj
            ruchy, które odsłaniają nowe karty w kolumnach tableau.
          </li>
          <li>
            <strong>Nie przenoś każdej karty od razu</strong> – czasem lepiej
            poczekać z przeniesieniem karty na fundament, jeśli może być
            potrzebna w tableau.
          </li>
          <li>
            <strong>Puste kolumny</strong> – na pustą kolumnę możesz położyć
            wyłącznie króla. Wykorzystuj to strategicznie.
          </li>
          <li>
            <strong>Rozważ użycie Auto</strong> – przycisk przenosi dostępne
            karty na fundamenty, ale nie rozwiązuje całego rozdania. Najpierw
            sprawdź, czy karty nie przydadzą się do ruchów w kolumnach.
          </li>
        </ol>

        <h2>Historia pasjansa</h2>
        <p>
          Pasjans ma swoje korzenie w XVIII-wiecznej Europie. Pierwotnie był
          znany jako gra cierpliwości (fr. <em>patience</em>). Zyskał ogromną
          popularność dzięki systemowi Windows, który od 1990 roku dołączał grę
          Solitaire do swojego systemu operacyjnego. Wersja przeglądarkowa
          pozwala wrócić do tej klasycznej gry bez instalowania programu.
        </p>

        <section id="faq" aria-labelledby="faq-title">
          <h2 id="faq-title">Najczęściej zadawane pytania o pasjansa</h2>
          {faqItems.map(({ question, answer }) => (
            <div className="faq-item" key={question}>
              <h3>{question}</h3>
              <p>{answer}</p>
            </div>
          ))}
        </section>

        <h2>Sprawdź także pasjansa Pająka</h2>
        <p>
          Masz ochotę na inny wariant gry karcianej? Wypróbuj{" "}
          <a href="https://darmowy-pasjans-pajak-online.pl/">
            darmowy pasjans pająk online
          </a>{" "}
          i układaj sekwencje kart od króla do asa.
        </p>

        <h2>Rozpocznij swoje pierwsze rozdanie</h2>
        <p>
          Nie czekaj – rozpocznij rozgrywkę! Nasz darmowy pasjans online czeka
          na Ciebie. Przetasuj karty, zaplanuj ruchy i postaraj się ułożyć
          wszystkie cztery stosy. Powodzenia!
        </p>
        <a className="play-button play-button-bottom" href="/graj/">
          Zagraj w pasjansa <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  );
}
