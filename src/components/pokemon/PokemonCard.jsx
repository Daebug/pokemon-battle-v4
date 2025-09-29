import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { addToTeam } from '../../services/api'

const PokemonCard = ({ pokemon }) => {
  const [isAdding, setIsAdding] = useState(false)
  const [message, setMessage] = useState(null)
  
  const handleAddToTeam = async () => {
    try {
      setIsAdding(true)
      // Simplify the Pokemon object to only store necessary data
      const simplifiedPokemon = {
        id: pokemon.id,
        name: pokemon.name,
        sprites: {
          front_default: pokemon.sprites.front_default
        },
        types: pokemon.types,
        stats: pokemon.stats
      }
      
      await addToTeam(simplifiedPokemon)
      setMessage({ type: 'success', text: `${formatName(pokemon.name)} added to your team!` })
      setTimeout(() => setMessage(null), 3000)
    } catch (error) {
      setMessage({ type: 'error', text: error.message })
      setTimeout(() => setMessage(null), 3000)
    } finally {
      setIsAdding(false)
    }
  }

  // Format Pokemon name (capitalize first letter)
  const formatName = (name) => {
    return name.charAt(0).toUpperCase() + name.slice(1)
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105">
      <div className="p-4">
        <img 
          src={pokemon.sprites.front_default} 
          alt={pokemon.name} 
          className="mx-auto h-32 w-32"
        />
        <h2 className="text-xl font-semibold text-center capitalize mt-2">
          {pokemon.name}
        </h2>
        <div className="flex justify-center mt-2 space-x-2">
          {pokemon.types.map(type => (
            <span 
              key={type.type.name}
              className={`px-2 py-1 rounded text-white text-xs ${getTypeColor(type.type.name)}`}
            >
              {type.type.name}
            </span>
          ))}
        </div>
        
        {message && (
          <div className={`mt-2 text-center text-sm ${message.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
            {message.text}
          </div>
        )}
        
        <div className="mt-4 flex justify-between">
          <Link 
            to={`/pokemon/${pokemon.id}`}
            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
          >
            Details
          </Link>
          <button
            onClick={handleAddToTeam}
            disabled={isAdding}
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm disabled:bg-red-300"
          >
            {isAdding ? 'Adding...' : 'Add to Team'}
          </button>
        </div>
      </div>
    </div>
  )
}

// Function to get background color based on Pokemon type
const getTypeColor = (type) => {
  const colors = {
    normal: 'bg-gray-400',
    fire: 'bg-red-500',
    water: 'bg-blue-500',
    grass: 'bg-green-500',
    electric: 'bg-yellow-500',
    ice: 'bg-blue-300',
    fighting: 'bg-red-700',
    poison: 'bg-purple-500',
    ground: 'bg-yellow-700',
    flying: 'bg-indigo-300',
    psychic: 'bg-pink-500',
    bug: 'bg-green-700',
    rock: 'bg-yellow-800',
    ghost: 'bg-purple-700',
    dragon: 'bg-indigo-700',
    dark: 'bg-gray-700',
    steel: 'bg-gray-500',
    fairy: 'bg-pink-300',
  }
  
  return colors[type] || 'bg-gray-400'
}

export default PokemonCard