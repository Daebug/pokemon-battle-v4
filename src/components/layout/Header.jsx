import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <header className="bg-red-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold flex items-center">
          <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png" alt="Pokeball" className="mr-2 h-8 w-8" />
          Pokémon Battle App
        </Link>
      </div>
    </header>
  )
}

export default Header