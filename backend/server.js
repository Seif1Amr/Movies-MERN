const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const movies = [
  {
    id: 1,
    title: 'Aurora Echo',
    year: 2024,
    genre: ['Sci-Fi', 'Thriller'],
    rating: '8.7',
    description: 'A rogue signal from deep space awakens a hidden city beneath the Arctic ice.',
    image: '/images/aurora-echo.svg',
    poster: '/images/aurora-echo.svg',
    featured: true
  },
  {
    id: 2,
    title: 'Midnight Circuit',
    year: 2023,
    genre: ['Action', 'Cyberpunk'],
    rating: '8.2',
    description: 'A former racer must outsmart a digital syndicate to save the city’s power grid.',
    image: '/images/midnight-circuit.svg',
    poster: '/images/midnight-circuit.svg'
  },
  {
    id: 3,
    title: 'Velvet Horizon',
    year: 2022,
    genre: ['Drama', 'Romance'],
    rating: '7.9',
    description: 'Two artists in a coastal town uncover a shared future through their unfinished masterpiece.',
    image: '/images/velvet-horizon.svg',
    poster: '/images/velvet-horizon.svg'
  },
  {
    id: 4,
    title: 'Neon Harbor',
    year: 2021,
    genre: ['Crime', 'Mystery'],
    rating: '8.1',
    description: 'An undercover inspector follows a trail of missing cargo into a labyrinth of secrets.',
    image: '/images/neon-harbor.svg',
    poster: '/images/neon-harbor.svg'
  },
  {
    id: 5,
    title: 'Echoes of the Wild',
    year: 2020,
    genre: ['Adventure', 'Family'],
    rating: '7.6',
    description: 'A young explorer and a runaway drone search for a lost valley hidden in the mountains.',
    image: '/images/echoes-of-the-wild.svg',
    poster: '/images/echoes-of-the-wild.svg'
  },
  {
    id: 6,
    title: 'Shadow Parade',
    year: 2019,
    genre: ['Fantasy', 'Drama'],
    rating: '8.4',
    description: 'A city’s lantern keepers guard the boundary between memory and illusion.',
    image: '/images/shadow-parade.svg',
    poster: '/images/shadow-parade.svg'
  }
];

app.get('/api/movies', (req, res) => {
  res.json(movies);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
