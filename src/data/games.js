import cddaImage from '../assets/cdda.jpg';
import luantiImage from '../assets/luanti.jpg';
import spdImage from '../assets/spd.jpg';
import tuxemonImage from '../assets/tuxemon.jpg';
import uncivImage from '../assets/unciv.jpg';
import wesnothImage from '../assets/wesnoth.jpg';

export const games = [
  {
    id: 'grand-theft-auto-vi',
    title: 'Grand Theft Auto VI',
    genre: 'Action-Adventure',
    price: 69.99,
    img: 'https://www.rockstargames.com/VI/_next/static/media/Jason_Lucia_Rooftop_landscape.0c6p5do~-8~7..jpg?akim=1&imdensity=1&imwidth=1920',
    rating: '4.9',
    desc: 'Explore the sun-soaked streets of Vice City and the wider state of Leonida in Rockstar’s open-world adventure.',
  },
  {
    id: 'shattered-pixel-dungeon',
    title: 'Shattered Pixel Dungeon',
    genre: 'Roguelike',
    price: 14.99,
    img: spdImage,
    rating: '4.8',
    desc: 'A turn-based roguelike with hand-crafted pixel art, hundreds of items and endless dungeon runs.',
  },
  {
    id: 'luanti',
    title: 'Luanti',
    genre: 'Sandbox',
    price: 19.99,
    img: luantiImage,
    rating: '4.6',
    desc: 'An open voxel world where you mine, build and craft, with thousands of community mods.',
  },
  {
    id: 'battle-for-wesnoth',
    title: 'The Battle for Wesnoth',
    genre: 'Strategy',
    price: 12.99,
    img: wesnothImage,
    rating: '4.7',
    desc: 'Command armies in a high-fantasy, turn-based campaign with deep tactical combat.',
  },
  {
    id: 'unciv',
    title: 'Unciv',
    genre: 'Strategy',
    price: 9.99,
    img: uncivImage,
    rating: '4.7',
    desc: 'Found a civilization and lead it through the ages in this streamlined 4X strategy game.',
  },
  {
    id: 'tuxemon',
    title: 'Tuxemon',
    genre: 'RPG',
    price: 11.99,
    img: tuxemonImage,
    rating: '4.4',
    desc: 'Catch, train and battle creatures across a charming open-world monster-collecting RPG.',
  },
  {
    id: 'cataclysm-dda',
    title: 'Cataclysm: Dark Days Ahead',
    genre: 'Survival',
    price: 16.99,
    img: cddaImage,
    rating: '4.5',
    desc: 'Survive a post-apocalyptic world with a deeply simulated crafting and survival system.',
  },
];

export const genres = ['All', ...new Set(games.map((game) => game.genre))];

export const money = (amount) => `$${amount.toFixed(2)}`;
