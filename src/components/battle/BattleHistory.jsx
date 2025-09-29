import React, { useState, useEffect } from 'react'
import { getBattleHistory } from '../../services/api'
import { Link } from 'react-router-dom'

const BattleHistory = () => {
  const [battles, setBattles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  useEffect(() => {
    const fetchBattleHistory = async () => {
      try {
        setLoading(true)
        const data = await getBattleHistory()
        // Sort by date, newest first
        const sortedData = data.sort((a, b) => new Date(b.date) - new Date(a.date))
        setBattles(sortedData)
        setLoading(false)
      } catch (err) {
        setError('Failed to load battle history. Please try again later.')
        setLoading(false)
      }
    }
    
    fetchBattleHistory()
  }, [])
  
  // Format the date
  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }
    return new Date(dateString).toLocaleDateString(undefined, options)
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
          Loading battle history...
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
      <h1 className="text-3xl font-bold mb-6">Battle History</h1>
      
      {battles.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <h2 className="text-2xl font-semibold mb-4">No battles yet!</h2>
          <p className="mb-6">Start battling with your Pokémon to build your history.</p>
          <Link 
            to="/battle"
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-medium"
          >
            Go to Battle
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pokémon 1</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pokémon 2</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Winner</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {battles.map((battle, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(battle.date)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <img 
                            src={battle.pokemon1.sprite} 
                            alt={battle.pokemon1.name}
                            className="h-10 w-10" 
                          />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900 capitalize">
                            {battle.pokemon1.name}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <img 
                            src={battle.pokemon2.sprite} 
                            alt={battle.pokemon2.name}
                            className="h-10 w-10" 
                          />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900 capitalize">
                            {battle.pokemon2.name}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <img 
                            src={battle.winner === battle.pokemon1.id ? battle.pokemon1.sprite : battle.pokemon2.sprite} 
                            alt="Winner"
                            className="h-10 w-10" 
                          />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900 capitalize">
                            {battle.winner === battle.pokemon1.id ? battle.pokemon1.name : battle.pokemon2.name}
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      
      <div className="mt-6 text-center">
        <Link 
          to="/battle"
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded inline-block"
        >
          Back to Battle
        </Link>
      </div>
    </div>
  )
}

export default BattleHistory