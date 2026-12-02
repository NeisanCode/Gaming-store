import React from 'react';
import { money } from '../data/games.js';
import {
  Alert,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './ui.jsx';

export default function Success({ order, onBackToLibrary }) {
  const { game } = order;

  return (
    <div className="mx-auto max-w-lg">
      <Card className="overflow-hidden text-center">
        <img src={game.img} alt={game.title} className="aspect-video w-full object-cover" />
        <CardHeader className="items-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-2xl text-emerald-600">
            ✓
          </div>
          <CardTitle className="pt-2 text-2xl">Purchase successful!</CardTitle>
          <CardDescription>
            Thank you, {order.name}. {game.title} has been added to your library.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Alert className="text-left">
            A receipt for {money(game.price)} was sent to {order.email} (card ending {order.last4}).
          </Alert>
        </CardContent>
        <CardFooter className="justify-center">
          <Button onClick={onBackToLibrary}>Back to library</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
