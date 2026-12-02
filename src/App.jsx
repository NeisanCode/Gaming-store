import React, { useEffect, useState } from 'react';
import Checkout from './components/Checkout.jsx';
import Library from './components/Library.jsx';
import Success from './components/Success.jsx';
import { games } from './data/games.js';

function useRoute() {
  const [route, setRoute] = useState(window.location.hash.slice(1));

  useEffect(() => {
    const updateRoute = () => setRoute(window.location.hash.slice(1));
    window.addEventListener('hashchange', updateRoute);
    return () => window.removeEventListener('hashchange', updateRoute);
  }, []);

  return route;
}

export default function App() {
  const route = useRoute();
  const [order, setOrder] = useState(null);
  const game = route.startsWith('buy-')
    ? games.find((item) => `buy-${item.id}` === route)
    : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route]);

  const openCheckout = (selectedGame) => {
    window.location.hash = `buy-${selectedGame.id}`;
  };
  const backToLibrary = () => {
    window.location.hash = '';
  };
  const completePurchase = (completedOrder) => {
    setOrder(completedOrder);
    window.location.hash = 'done';
  };

  const currentView = game ? (
    <Checkout key={game.id} game={game} onSuccess={completePurchase} />
  ) : route === 'done' && order ? (
    <Success order={order} onBackToLibrary={backToLibrary} />
  ) : (
    <Library onBuy={openCheckout} />
  );

  return (
    <div className={`relative isolate min-h-screen ${game ? 'checkout-scene' : 'bg-background'}`}>
      {game && (
        <div
          key={game.id}
          className="game-backdrop"
          style={{ backgroundImage: `url("${game.img}")` }}
          aria-hidden="true"
        />
      )}
      <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <a href="#" className="flex items-center gap-2 font-bold tracking-tight">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-xs text-primary-foreground">
              PV
            </span>
            GameStation
          </a>
          <span className="hidden text-sm text-muted-foreground sm:block">
            Jeux indépendants et open source
          </span>
        </div>
      </header>
      <main className="relative z-[1] mx-auto max-w-6xl px-4 py-10">
        <div key={route || 'library'} className="route-transition">{currentView}</div>
      </main>
      <footer className="relative z-[1] border-t py-6 text-center text-xs text-muted-foreground">
        Les captures d’écran appartiennent à leurs projets open source respectifs (GitHub). Les prix
        sont donnés à titre de démonstration uniquement.
      </footer>
    </div>
  );
}
