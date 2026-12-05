import { lazy, Suspense, useEffect, useSyncExternalStore } from "react";
import SeoArticle from "./SeoArticle";
import { pageSeo, siteUrl, structuredData } from "./seo.ts";

const Board = lazy(() => import("./Board"));
const subscribe = () => () => {};

function GameLoading() {
  return (
    <div className="game-loading" role="status">
      Ładowanie planszy… Gra wymaga włączonego JavaScriptu.
    </div>
  );
}

function GamePage() {
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  return (
    <main className="game-page">
      <Suspense fallback={<GameLoading />}>
        {mounted ? <Board /> : <GameLoading />}
      </Suspense>
      <section className="game-help" aria-labelledby="game-help-title">
        <h1>Pasjans Klondike – gra w przeglądarce</h1>
        <h2 id="game-help-title">Jak obsługiwać planszę?</h2>
        <p>
          Kliknij stos dobierania, aby odkryć jedną kartę. Przeciągaj karty lub
          wybierz kartę i kliknij miejsce docelowe. W kolumnach układaj je
          malejąco, naprzemiennie czerwone i czarne; puste miejsce może zająć
          tylko król.
        </p>
        <p>
          Na czterech stosach końcowych układaj karty od asa do króla w tym
          samym kolorze: pik, kier, karo lub trefl. „Auto” przenosi dostępne
          karty na te stosy, a „Nowa gra” rozpoczyna nowe rozdanie.
        </p>
        <a href="/#zasady">Poznaj pełne zasady pasjansa</a> ·{" "}
        <a href="/#wskazowki">Sprawdź wskazówki do gry</a>
      </section>
    </main>
  );
}

function App({ pathname }: { pathname: string }) {
  const isGame = pathname.replace(/\/+$/, "") === "/graj";

  useEffect(() => {
    const path = isGame ? "/graj/" : "/";
    const metadata = pageSeo[path];
    document.title = metadata.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", metadata.description);
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", `${siteUrl}${path}`);
    for (const [property, content] of Object.entries({
      "og:title": metadata.title,
      "og:description": metadata.description,
      "og:url": `${siteUrl}${path}`,
    })) {
      document
        .querySelector(`meta[property="${property}"]`)
        ?.setAttribute("content", content);
    }
  }, [isGame]);

  const schema = (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData(isGame)).replace(/</g, "\\u003c"),
      }}
    />
  );

  if (isGame) {
    return (
      <>
        {schema}
        <GamePage />
      </>
    );
  }

  return (
    <div className="landing">
      {schema}
      <header className="landing-header">
        <a
          className="landing-brand"
          href="/"
          aria-label="Pasjans – strona główna"
        >
          <span className="brand-icon" aria-hidden="true">
            ♠
          </span>
          <span>
            Pasjans <small>online</small>
          </span>
        </a>
        <a className="header-play" href="/graj/">
          Zagraj <span aria-hidden="true">→</span>
        </a>
      </header>

      <main className="landing-main">
        <SeoArticle />
      </main>

      <footer className="landing-footer">
        <span>♠ &nbsp; Darmowy Pasjans Online</span>
        <span>Klasyczna gra, zawsze pod ręką.</span>
      </footer>
    </div>
  );
}

export default App;
