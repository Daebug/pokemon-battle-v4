import React from 'react'
import { Link } from 'react-router-dom'
import { removeFromTeam } from '../../services/api'

const TeamPokemonCard = ({ pokemon, onRemove, isSelecting = false, onSelect, isSelected = false }) => {
  const handleRemove = async () => {
    try {
      await removeFromTeam(pokemon.id)
      onRemove(pokemon.id)
    } catch (error) {
      console.error('Error removing Pokemon:', error)
    }
  }

  // Format Pokemon name (capitalize first letter)
  const formatName = (name) => {
    return name.charAt(0).toUpperCase() + name.slice(1)
  }

  // Find HP, Attack, and Speed stats
  const getStatValue = (statName) => {
    const stat = pokemon.stats.find(s => s.stat.name === statName)
    return stat ? stat.base_stat : 0
  }

  const hp = getStatValue('hp')
  const attack = getStatValue('attack')
  const speed = getStatValue('speed')

  return (
    <div className={`bg-white rounded-lg shadow-md overflow-hidden ${isSelected ? 'ring-4 ring-blue-500' : ''}`}>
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
        
        <div className="mt-4 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm">HP:</span>
            <span className="font-medium">{hp}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm">Attack:</span>
            <span className="font-medium">{attack}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm">Speed:</span>
            <span className="font-medium">{speed}</span>
          </div>
        </div>
        
        <div className="mt-4 flex justify-between">
          {isSelecting ? (
            <button
              onClick={() => onSelect(pokemon)}
              className={`w-full ${isSelected ? 'bg-blue-600' : 'bg-blue-500 hover:bg-blue-600'} text-white px-3 py-1 rounded text-sm`}
            >
              {isSelected ? 'Selected' : 'Select'}
            </button>
          ) : (
            <>
              <Link 
                to={`/pokemon/${pokemon.id}`}
                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
              >
                Details
              </Link>
              <button
                onClick={handleRemove}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
              >
                Remove
              </button>
            </>
          )}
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

export default TeamPokemonCard