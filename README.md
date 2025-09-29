# Pokemon Battle App

A React-based Pokemon battle application that allows users to browse Pokemon, build teams, and simulate battles between Pokemon.

## Features

- **Pokemon Browser**: Browse through Pokemon with pagination (20 Pokemon per page)
- **Pokemon Search**: Search for specific Pokemon by name
- **Pokemon Details**: View detailed information about each Pokemon including stats, types, and sprites
- **Team Builder**: Build your own team of up to 6 Pokemon
- **Battle Simulator**: Simulate battles between two Pokemon from your team
  - Battle system compares HP, Attack, and Speed stats across 3 rounds
  - Winner determined by best 2 out of 3 rounds
  - Real-time battle log showing round-by-round results
- **Battle History**: View past battle results with statistics

## Tech Stack

- **React** 19.0.0 - UI framework
- **React Router DOM** 7.5.1 - Client-side routing
- **Vite** 6.3.1 - Build tool and development server
- **Tailwind CSS** 4.1.4 - Styling
- **json-server** 1.0.0-beta.3 - Mock REST API for local data persistence
- **PokeAPI** - External API for Pokemon data

## Project Structure

```
src/
├── components/
│   ├── battle/
│   │   ├── BattleHistory.jsx      # View past battles
│   │   ├── BattleResult.jsx       # Display battle results
│   │   └── BattleSimulator.jsx    # Battle simulation logic
│   ├── layout/
│   │   ├── Footer.jsx             # App footer
│   │   ├── Header.jsx             # App header
│   │   ├── Layout.jsx             # Main layout wrapper
│   │   └── Navigation.jsx         # Navigation menu
│   ├── pokemon/
│   │   ├── PokemonCard.jsx        # Pokemon card display
│   │   ├── PokemonDetail.jsx      # Detailed Pokemon view
│   │   ├── PokemonList.jsx        # Pokemon listing with pagination
│   │   └── PokemonSearch.jsx      # Pokemon search functionality
│   └── team/
│       ├── TeamBuilder.jsx        # Build and manage team
│       └── TeamPokemonCard.jsx    # Team Pokemon card with selection
├── services/
│   └── api.js                     # API service functions
├── App.jsx                        # Main app component with routing
├── main.jsx                       # App entry point
└── index.css                      # Global styles

db.json                            # json-server database
```

## Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

## Running the Application

Start both the development server and json-server:
```bash
npm start
```

This runs:
- Vite dev server on default port (typically http://localhost:5173)
- json-server on http://localhost:3000

Alternatively, run them separately:
```bash
# Development server only
npm run dev

# json-server only
npm run server
```

## Available Scripts

- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run server` - Start json-server
- `npm start` - Start both dev server and json-server concurrently

## API Endpoints

### External (PokeAPI)
- `GET https://pokeapi.co/api/v2/pokemon?limit={limit}&offset={offset}` - List Pokemon
- `GET https://pokeapi.co/api/v2/pokemon/{id}` - Get Pokemon details

### Local (json-server)
- `GET http://localhost:3000/team` - Get user's team
- `POST http://localhost:3000/team` - Add Pokemon to team
- `DELETE http://localhost:3000/team/{id}` - Remove Pokemon from team
- `GET http://localhost:3000/battles` - Get battle history
- `POST http://localhost:3000/battles` - Save battle result

## Routes

- `/` - Pokemon list with pagination
- `/pokemon/:id` - Individual Pokemon details
- `/team` - Team builder
- `/battle` - Battle simulator
- `/history` - Battle history

## Battle System

The battle simulator compares two Pokemon across three rounds:
1. **Round 1**: HP comparison
2. **Round 2**: Attack comparison
3. **Round 3**: Speed comparison

The Pokemon that wins 2 out of 3 rounds wins the battle. In case of a perfect tie, the winner is determined by total stats (HP + Attack + Speed), or randomly if stats are equal.

## Data Persistence

Team data and battle history are stored locally using json-server in `db.json`:
- `team`: Array of Pokemon objects in the user's team (max 6)
- `battles`: Array of battle results with stats and winner information
- `favorites`: Reserved for future use

## Development

The app uses:
- ESLint for code linting
- Vite for fast development and hot module replacement
- Tailwind CSS for responsive styling
- React 19 features including hooks and concurrent rendering