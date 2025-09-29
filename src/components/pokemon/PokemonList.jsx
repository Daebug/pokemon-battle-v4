import React, { useState, useEffect } from 'react'
import { getPokemonList, getPokemonDetails } from '../../services/api'
import PokemonCard from './PokemonCard'
import PokemonSearch from './PokemonSearch'

const PokemonList = () => {
  const [pokemon, setPokemon] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [searchMode, setSearchMode] = useState(false)
  const limit = 20

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setLoading(true)
        const offset = (currentPage - 1) * limit
        const response = await getPokemonList(limit, offset)
        
        // Fetch details for each Pokemon
        const pokemonDetailsPromises = response.results.map(p => 
          getPokemonDetails(p.name)
        )
        
        const pokemonDetails = await Promise.all(pokemonDetailsPromises)
        setPokemon(pokemonDetails)
        
        // Calculate total pages
        setTotalPages(Math.ceil(response.count / limit))
        
        setLoading(false)
      } catch (err) {
        setError("Failed to load Pokémon. Please try again later.")
        setLoading(false)
      }
    }
    
    if (!searchMode) {
      fetchPokemon()
    }
  }, [currentPage, searchMode])

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) {
      setCurrentPage(newPage)
      window.scrollTo(0, 0)
    }
  }

  const handleSearch = (searchResults) => {
    if (searchResults) {
      setPokemon([searchResults])
      setSearchMode(true)
    }
  }

  const resetSearch = async () => {
    setSearchMode(false)
    setCurrentPage(1)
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
          Loading Pokémon...
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-red-500 text-center p-4 bg-red-100 rounded-lg">
        <div className="text-xl font-semibold mb-2">Error</div>
        {error}
        <button 
          onClick={resetSearch} 
          className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Pokémon Browser</h1>
      
      <PokemonSearch onSearch={handleSearch} onReset={resetSearch} />
      
      {pokemon.length === 0 ? (
        <div className="text-center p-8 bg-gray-100 rounded-lg">
          <p className="text-xl">No Pokémon found</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
            {pokemon.map(p => (
              <PokemonCard key={p.id} pokemon={p} />
            ))}
          </div>
          
          {/* Pagination controls - only show if not in search mode */}
          {!searchMode && (
            <div className="flex justify-center mt-8">
              <button 
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-red-500 text-white rounded disabled:bg-gray-300 disabled:cursor-not-allowed mr-2"
              >
                Previous
              </button>
              <span className="px-4 py-2">
                Page {currentPage} of {totalPages}
              </span>
              <button 
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-red-500 text-white rounded disabled:bg-gray-300 disabled:cursor-not-allowed ml-2"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default PokemonList