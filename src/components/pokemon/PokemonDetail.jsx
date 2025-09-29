import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getPokemonDetails, addToTeam } from '../../services/api'

const PokemonDetail = () => {
  const { id } = useParams()
  const [pokemon, setPokemon] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [message, setMessage] = useState(null)
  const [isAdding, setIsAdding] = useState(false)
  
  useEffect(() => {
    const fetchPokemonDetails = async () => {
      try {
        setLoading(true)
        const data = await getPokemonDetails(id)
        setPokemon(data)
        setLoading(false)
      } catch (err) {
        setError('Failed to load Pokemon details')
        setLoading(false)
      }
    }
    
    fetchPokemonDetails()
  }, [id])
  
  const handleAddToTeam = async () => {
    try {
      setIsAdding(true)
      // Simplify the Pokemon object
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
  
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl flex items-center">
          <img 
            src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png" 
            alt="Loading" 
            className="animate-spin mr-2 h-8 w-8" 
          />
          Loading Pokémon details...
        </div>
      </div>
    )
  }
  
  if (error || !pokemon) {
    return (
      <div className="text-red-500 text-center p-4 bg-red-100 rounded-lg">
        <div className="text-xl font-semibold mb-2">Error</div>
        {error || 'Pokemon not found'}
        <div className="mt-4">
          <Link to="/" className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
            Back to Pokemon List
          </Link>
        </div>
      </div>
    )
  }
  
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex flex-col md:flex-row">
        <div className="md:w-1/3 flex justify-center">
          <div className="space-y-4">
            <div className="bg-gray-100 rounded-lg p-4">
              <img 
                src={pokemon.sprites.front_default} 
                alt={pokemon.name} 
                className="w-48 h-48 mx-auto"
              />
            </div>
            {pokemon.sprites.back_default && (
              <div className="bg-gray-100 rounded-lg p-4">
                <img 
                  src={pokemon.sprites.back_default} 
                  alt={`${pokemon.name} back view`} 
                  className="w-48 h-48 mx-auto"
                />
              </div>
            )}
          </div>
        </div>
        
        <div className="md:w-2/3 mt-6 md:mt-0 md:pl-8">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-bold capitalize">{pokemon.name}</h1>
            <span className="text-xl bg-gray-200 px-3 py-1 rounded-full">#{pokemon.id.toString().padStart(3, '0')}</span>
          </div>
          
          <div className="mb-4">
            <h2 className="text-xl font-semibold mb-2">Types</h2>
            <div className="flex space-x-2">
              {pokemon.types.map(type => (
                <span 
                  key={type.type.name}
                  className={`px-3 py-1 rounded text-white ${getTypeColor(type.type.name)}`}
                >
                  {type.type.name}
                </span>
              ))}
            </div>
          </div>
          
          <div className="mb-4">
            <h2 className="text-xl font-semibold mb-2">Stats</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pokemon.stats.map(stat => (
                <div key={stat.stat.name}>
                  <div className="flex justify-between">
                    <span className="capitalize">{formatStatName(stat.stat.name)}</span>
                    <span className="font-semibold">{stat.base_stat}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5 mt-1">
                    <div 
                      className="bg-red-500 h-2.5 rounded-full" 
                      style={{ width: `${Math.min(100, (stat.base_stat / 255) * 100)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mb-4">
            <h2 className="text-xl font-semibold mb-2">Abilities</h2>
            <ul className="list-disc list-inside">
              {pokemon.abilities.map(ability => (
                <li key={ability.ability.name} className="capitalize">
                  {ability.ability.name.replace('-', ' ')}
                  {ability.is_hidden && <span className="text-gray-500 text-sm ml-2">(Hidden)</span>}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="mb-4">
            <h2 className="text-xl font-semibold mb-2">Physical</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="font-medium">Height:</span> {pokemon.height / 10} m
              </div>
              <div>
                <span className="font-medium">Weight:</span> {pokemon.weight / 10} kg
              </div>
            </div>
          </div>
          
          {message && (
            <div className={`mt-4 p-2 rounded ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {message.text}
            </div>
          )}
          
          <div className="mt-6 flex space-x-4">
            <Link 
              to="/"
              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
            >
              Back to List
            </Link>
            <button
              onClick={handleAddToTeam}
              disabled={isAdding}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded disabled:bg-red-300"
            >
              {isAdding ? 'Adding...' : 'Add to Team'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Helper function to format stat names
const formatStatName = (statName) => {
  switch (statName) {
    case 'hp':
      return 'HP'
    case 'attack':
      return 'Attack'
    case 'defense':
      return 'Defense'
    case 'special-attack':
      return 'Sp. Attack'
    case 'special-defense':
      return 'Sp. Defense'
    case 'speed':
      return 'Speed'
    default:
      return statName.replace('-', ' ')
  }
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

export default PokemonDetail