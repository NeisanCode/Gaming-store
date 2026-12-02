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
    genre: 'Action-Aventure',
    price: 69.99,
    img: 'https://www.rockstargames.com/VI/_next/static/media/Jason_Lucia_Rooftop_landscape.0c6p5do~-8~7..jpg?akim=1&imdensity=1&imwidth=1920',
    rating: '4.9',
    desc: 'Explorez les rues ensoleillées de Vice City et l’État de Leonida dans l’aventure en monde ouvert de Rockstar.',
  },
  {
    id: 'shattered-pixel-dungeon',
    title: 'Shattered Pixel Dungeon',
    genre: 'Roguelike',
    price: 14.99,
    img: spdImage,
    rating: '4.8',
    desc: 'Un roguelike au tour par tour avec des pixels dessinés à la main, des centaines d’objets et des donjons sans fin.',
  },
  {
    id: 'luanti',
    title: 'Luanti',
    genre: 'Bac à sable',
    price: 19.99,
    img: luantiImage,
    rating: '4.6',
    desc: 'Un monde de voxels ouvert où vous minez, construisez et fabriquez, avec des milliers de mods de la communauté.',
  },
  {
    id: 'battle-for-wesnoth',
    title: 'The Battle for Wesnoth',
    genre: 'Stratégie',
    price: 12.99,
    img: wesnothImage,
    rating: '4.7',
    desc: 'Commandez des armées dans une campagne de haute fantasy au tour par tour, avec un combat tactique approfondi.',
  },
  {
    id: 'unciv',
    title: 'Unciv',
    genre: 'Stratégie',
    price: 9.99,
    img: uncivImage,
    rating: '4.7',
    desc: 'Fondez une civilisation et guidez-la à travers les âges dans ce jeu de stratégie 4X simplifié.',
  },
  {
    id: 'tuxemon',
    title: 'Tuxemon',
    genre: 'Jeu de rôle',
    price: 11.99,
    img: tuxemonImage,
    rating: '4.4',
    desc: 'Attrapez, entraînez et faites combattre des créatures dans un jeu de rôle de collection de monstres au monde ouvert et plein de charme.',
  },
  {
    id: 'cataclysm-dda',
    title: 'Cataclysm: Dark Days Ahead',
    genre: 'Survie',
    price: 16.99,
    img: cddaImage,
    rating: '4.5',
    desc: 'Survivez dans un monde post-apocalyptique grâce à un système de fabrication et de survie très détaillé.',
  },
];

export const ALL_GENRES = 'Tous';

export const genres = [ALL_GENRES, ...new Set(games.map((game) => game.genre))];

export const money = (amount) => `$${amount.toFixed(2)}`;
