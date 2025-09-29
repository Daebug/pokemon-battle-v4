import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getTeam } from '../../services/api'
import TeamPokemonCard from './TeamPokemonCard'

const TeamBuilder = () => {
  const [team, setTeam] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  useEffect(() => {
    const fetchTeam = async () => {
      try {
        setLoading(true)
        const data = await getTeam()
        setTeam(data)
        setLoading(false)
      } catch (err) {
        setError('Failed to load your team. Please try again later.')
        setLoading(false)
      }
    }
    
    fetchTeam()
  }, [])
  
  const handleRemove = (pokemonId) => {
    setTeam(team.filter(p => p.id !== pokemonId))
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
          Loading your team...
        </div>
      </div>
    )
  }
  
  if (error) {
    return (
      <div className="text-red-500 text-center p-4 bg-red-100 rounded-lg">
        <div className="text-xl font-semibold mb-2">Error</div>
        {error}
      </div>
    )
  }
  
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">My Pokémon Team</h1>
        <div className="text-gray-600">
          {team.length}/6 Pokémon
        </div>
      </div>
      
      {team.length === 0 ? (
        <div className="bg-gray-100 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-semibold mb-4">Your team is empty!</h2>
          <p className="mb-6">Start building your team by adding Pokémon from the browser.</p>
          <Link 
            to="/"
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-medium"
          >
            Browse Pokémon
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 mt-6">
            {team.map(pokemon => (
              <TeamPokemonCard 
                key={pokemon.id} 
                pokemon={pokemon}
                onRemove={handleRemove}
              />
            ))}
            
            {/* Placeholder cards for incomplete team */}
            {Array.from({ length: Math.max(0, 6 - team.length) }).map((_, index) => (
              <div 
                key={`empty-${index}`} 
                className="bg-gray-100 rounded-lg shadow-md flex items-center justify-center h-64 border-2 border-dashed border-gray-300"
              >
                <div className="text-center p-4">
                  <div className="text-gray-400 text-4xl mb-2">+</div>
                  <p className="text-gray-500">Empty Slot</p>
                </div>
              </div>
            ))}
          </div>
          
          {team.length >= 2 && (
            <div className="mt-8 text-center">
              <Link 
                to="/battle"
                className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-medium inline-flex items-center"
              >
                <span className="mr-2">⚔️</span>
                Battle with your Pokémon
              </Link>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default TeamBuilder