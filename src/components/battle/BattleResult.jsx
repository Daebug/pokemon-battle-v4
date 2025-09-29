import React from 'react'
import { Link } from 'react-router-dom'

const BattleResult = ({ pokemon1, pokemon2, winner, battleLog }) => {
  // Format Pokemon name (capitalize first letter)
  const formatName = (name) => {
    return name.charAt(0).toUpperCase() + name.slice(1)
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-center mb-6">Battle Results</h2>
      
      <div className="flex flex-col sm:flex-row justify-around items-center mb-8">
        <div className={`text-center p-4 rounded-lg ${winner === pokemon1.id ? 'bg-green-100 border-2 border-green-500' : 'bg-gray-100'}`}>
          <img src={pokemon1.sprites.front_default} alt={pokemon1.name} className="w-32 h-32 mx-auto" />
          <h3 className="text-xl font-semibold capitalize">{pokemon1.name}</h3>
          {winner === pokemon1.id && (
            <div className="mt-2 text-green-600 font-bold text-xl">WINNER!</div>
          )}
        </div>
        
        <div className="text-4xl font-bold my-4 sm:my-0">VS</div>
        
        <div className={`text-center p-4 rounded-lg ${winner === pokemon2.id ? 'bg-green-100 border-2 border-green-500' : 'bg-gray-100'}`}>
          <img src={pokemon2.sprites.front_default} alt={pokemon2.name} className="w-32 h-32 mx-auto" />
          <h3 className="text-xl font-semibold capitalize">{pokemon2.name}</h3>
          {winner === pokemon2.id && (
            <div className="mt-2 text-green-600 font-bold text-xl">WINNER!</div>
          )}
        </div>
      </div>
      
      <div className="bg-gray-100 rounded-lg p-4 mb-6">
        <h3 className="text-xl font-semibold mb-4">Battle Summary</h3>
        <div className="space-y-2">
          {battleLog.map((log, index) => (
            <div 
              key={index} 
              className={`p-2 rounded ${log.highlight ? 'bg-yellow-100 font-semibold' : ''}`}
            >
              {log.message}
            </div>
          ))}
        </div>
      </div>
      
      <div className="flex justify-between">
        <Link 
          to="/battle"
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          New Battle
        </Link>
        <Link 
          to="/history"
          className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
        >
          View Battle History
        </Link>
      </div>
    </div>
  )
}

export default BattleResult