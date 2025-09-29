import React, { useState } from 'react'
import { searchPokemon } from '../../services/api'

const PokemonSearch = ({ onSearch, onReset }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [error, setError] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  
  const handleSearch = async (e) => {
    e.preventDefault()
    
    if (!searchTerm.trim()) {
      return
    }
    
    try {
      setIsLoading(true)
      setError(null)
      const result = await searchPokemon(searchTerm.trim())
      onSearch(result)
      setIsLoading(false)
    } catch (err) {
      setError('Pokemon not found. Please try a different name or ID.')
      setIsLoading(false)
    }
  }
  
  const handleReset = () => {
    setSearchTerm('')
    setError(null)
    onReset()
  }
  
  return (
    <div className="mb-6">
      <form onSubmit={handleSearch} className="flex flex-col sm:flex-row">
        <input
          type="text"
          placeholder="Search by name or ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-grow p-2 border border-gray-300 rounded-l focus:outline-none focus:ring-2 focus:ring-red-500"
          disabled={isLoading}
        />
        <div className="flex mt-2 sm:mt-0">
          <button
            type="submit"
            className="bg-red-500 text-white px-4 py-2 rounded-r sm:rounded-none hover:bg-red-600 transition-colors disabled:bg-red-300"
            disabled={isLoading}
          >
            {isLoading ? 'Searching...' : 'Search'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="ml-2 bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400 transition-colors"
            disabled={isLoading}
          >
            Reset
          </button>
        </div>
      </form>
      {error && (
        <div className="text-red-500 mt-2">{error}</div>
      )}
    </div>
  )
}

export default PokemonSearch