import React, { useState } from 'react';
import { ALL_GENRES, games, genres, money } from '../data/games.js';
import {
  Badge,
  Button,
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
} from './ui.jsx';

export default function Library({ onBuy }) {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState(ALL_GENRES);

  const filteredGames = games.filter(
    (game) =>
      (genre === ALL_GENRES || game.genre === genre) &&
      game.title.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div>
      <div className="mb-8 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Bibliothèque de jeux</h1>
        <p className="text-muted-foreground">
          Parcourez notre catalogue et choisissez votre prochaine aventure.
        </p>
      </div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {genres.map((item) => (
            <Button
              key={item}
              size="sm"
              variant={genre === item ? 'default' : 'outline'}
              className="rounded-full"
              onClick={() => setGenre(item)}
            >
              {item}
            </Button>
          ))}
        </div>
        <Input
          className="sm:max-w-xs"
          placeholder="Rechercher des jeux…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Rechercher des jeux"
        />
      </div>
      {filteredGames.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">Aucun jeu ne correspond à votre recherche.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredGames.map((game) => (
            <Card
              key={game.id}
              className="group flex flex-col overflow-hidden transition-shadow hover:shadow-lg"
            >
              <div className="aspect-video overflow-hidden bg-muted">
                <img
                  src={game.img}
                  alt={`${game.title} — capture d’écran`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary">{game.genre}</Badge>
                  <span className="text-sm text-muted-foreground">★ {game.rating}</span>
                </div>
                <CardTitle className="pt-2">{game.title}</CardTitle>
                <CardDescription>{game.desc}</CardDescription>
              </CardHeader>
              <CardFooter className="mt-auto justify-between">
                <span className="text-lg font-semibold">{money(game.price)}</span>
                <Button onClick={() => onBuy(game)}>Acheter maintenant</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
