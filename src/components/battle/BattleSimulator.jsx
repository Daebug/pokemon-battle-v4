import React, { useState, useEffect } from 'react'
import { getTeam, saveBattleResult } from '../../services/api'
import TeamPokemonCard from '../team/TeamPokemonCard'
import BattleResult from './BattleResult'

const BattleSimulator = () => {
  const [team, setTeam] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedPokemon1, setSelectedPokemon1] = useState(null)
  const [selectedPokemon2, setSelectedPokemon2] = useState(null)
  const [battleResult, setBattleResult] = useState(null)
  const [battleLog, setBattleLog] = useState([])
  const [battling, setBattling] = useState(false)
  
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
  
  const handleSelectPokemon = (pokemon) => {
    if (!selectedPokemon1) {
      setSelectedPokemon1(pokemon)
    } else if (!selectedPokemon2 && pokemon.id !== selectedPokemon1.id) {
      setSelectedPokemon2(pokemon)
    } else if (pokemon.id === selectedPokemon1.id) {
      setSelectedPokemon1(null)
    } else if (pokemon.id === selectedPokemon2.id) {
      setSelectedPokemon2(null)
    }
  }
  
  const resetSelection = () => {
    setSelectedPokemon1(null)
    setSelectedPokemon2(null)
    setBattleResult(null)
    setBattleLog([])
  }
  
  const simulateBattle = async () => {
    if (!selectedPokemon1 || !selectedPokemon2) {
      return
    }
    
    setBattling(true)
    setBattleLog([])
    
    // Add battle start log
    addToBattleLog(`Battle begins between ${selectedPokemon1.name} and ${selectedPokemon2.name}!`, true)
    
    // Get stats
    const getStatValue = (pokemon, statName) => {
      const stat = pokemon.stats.find(s => s.stat.name === statName)
      return stat ? stat.base_stat : 0
    }
    
    const pokemon1HP = getStatValue(selectedPokemon1, 'hp')
    const pokemon1Attack = getStatValue(selectedPokemon1, 'attack')
    const pokemon1Speed = getStatValue(selectedPokemon1, 'speed')
    
    const pokemon2HP = getStatValue(selectedPokemon2, 'hp')
    const pokemon2Attack = getStatValue(selectedPokemon2, 'attack')
    const pokemon2Speed = getStatValue(selectedPokemon2, 'speed')
    
    // Compare stats
    addToBattleLog(`Round 1: HP Comparison`, true)
    addToBattleLog(`${selectedPokemon1.name} HP: ${pokemon1HP}`)
    addToBattleLog(`${selectedPokemon2.name} HP: ${pokemon2HP}`)
    
    const hpWinner = pokemon1HP > pokemon2HP ? selectedPokemon1.id : 
                      pokemon2HP > pokemon1HP ? selectedPokemon2.id : 'tie'
    
    if (hpWinner === 'tie') {
      addToBattleLog(`Round 1 result: Tie!`)
    } else {
      const hpWinnerName = hpWinner === selectedPokemon1.id ? selectedPokemon1.name : selectedPokemon2.name
      addToBattleLog(`Round 1 winner: ${hpWinnerName}`)
    }
    
    await delay(1000)
    
    addToBattleLog(`Round 2: Attack Comparison`, true)
    addToBattleLog(`${selectedPokemon1.name} Attack: ${pokemon1Attack}`)
    addToBattleLog(`${selectedPokemon2.name} Attack: ${pokemon2Attack}`)
    
    const attackWinner = pokemon1Attack > pokemon2Attack ? selectedPokemon1.id : 
                          pokemon2Attack > pokemon1Attack ? selectedPokemon2.id : 'tie'
    
    if (attackWinner === 'tie') {
      addToBattleLog(`Round 2 result: Tie!`)
    } else {
      const attackWinnerName = attackWinner === selectedPokemon1.id ? selectedPokemon1.name : selectedPokemon2.name
      addToBattleLog(`Round 2 winner: ${attackWinnerName}`)
    }
    
    await delay(1000)
    
    addToBattleLog(`Round 3: Speed Comparison`, true)
    addToBattleLog(`${selectedPokemon1.name} Speed: ${pokemon1Speed}`)
    addToBattleLog(`${selectedPokemon2.name} Speed: ${pokemon2Speed}`)
    
    const speedWinner = pokemon1Speed > pokemon2Speed ? selectedPokemon1.id : 
                        pokemon2Speed > pokemon1Speed ? selectedPokemon2.id : 'tie'
    
    if (speedWinner === 'tie') {
      addToBattleLog(`Round 3 result: Tie!`)
    } else {
      const speedWinnerName = speedWinner === selectedPokemon1.id ? selectedPokemon1.name : selectedPokemon2.name
      addToBattleLog(`Round 3 winner: ${speedWinnerName}`)
    }
    
    await delay(1000)
    
    // Count wins
    const pokemon1Wins = [hpWinner, attackWinner, speedWinner].filter(winner => winner === selectedPokemon1.id).length
    const pokemon2Wins = [hpWinner, attackWinner, speedWinner].filter(winner => winner === selectedPokemon2.id).length
    
    // Determine final winner
    let winner
    if (pokemon1Wins > pokemon2Wins) {
      winner = selectedPokemon1.id
      addToBattleLog(`${selectedPokemon1.name} wins the battle with ${pokemon1Wins} out of 3 rounds!`, true)
    } else if (pokemon2Wins > pokemon1Wins) {
      winner = selectedPokemon2.id
      addToBattleLog(`${selectedPokemon2.name} wins the battle with ${pokemon2Wins} out of 3 rounds!`, true)
    } else {
      // In case of a tie, determine by highest total stat
      const pokemon1Total = pokemon1HP + pokemon1Attack + pokemon1Speed
      const pokemon2Total = pokemon2HP + pokemon2Attack + pokemon2Speed
      
      if (pokemon1Total > pokemon2Total) {
        winner = selectedPokemon1.id
        addToBattleLog(`Battle ended in a tie, but ${selectedPokemon1.name} wins based on higher total stats!`, true)
      } else if (pokemon2Total > pokemon1Total) {
        winner = selectedPokemon2.id
        addToBattleLog(`Battle ended in a tie, but ${selectedPokemon2.name} wins based on higher total stats!`, true)
      } else {
        // If still a tie, pick randomly
        winner = Math.random() < 0.5 ? selectedPokemon1.id : selectedPokemon2.id
        const randomWinnerName = winner === selectedPokemon1.id ? selectedPokemon1.name : selectedPokemon2.name
        addToBattleLog(`Battle ended in a perfect tie! ${randomWinnerName} wins by luck!`, true)
      }
    }
    
    setBattleResult(winner)
    
    // Save battle result to history
    const battleData = {
      pokemon1: {
        id: selectedPokemon1.id,
        name: selectedPokemon1.name,
        sprite: selectedPokemon1.sprites.front_default
      },
      pokemon2: {
        id: selectedPokemon2.id,
        name: selectedPokemon2.name,
        sprite: selectedPokemon2.sprites.front_default
      },
      winner: winner,
      stats: {
        pokemon1: {
          hp: pokemon1HP,
          attack: pokemon1Attack,
          speed: pokemon1Speed
        },
        pokemon2: {
          hp: pokemon2HP,
          attack: pokemon2Attack,
          speed: pokemon2Speed
        }
      }
    }
    
    try {
      await saveBattleResult(battleData)
    } catch (error) {
      console.error('Error saving battle result:', error)
    }
    
    setBattling(false)
  }
  
  const addToBattleLog = (message, highlight = false) => {
    setBattleLog(prev => [...prev, { message, highlight }])
  }
  
  // Helper function to create delays
  const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))
  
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
  
  if (team.length < 2) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 text-center">
        <h1 className="text-2xl font-bold mb-4">Battle Simulator</h1>
        <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 mb-6">
          <p className="text-yellow-700">
            You need at least 2 Pokémon in your team to battle. Please add more Pokémon to your team.
          </p>
        </div>
        <a 
          href="/team" 
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded inline-block"
        >
          Go to My Team
        </a>
      </div>
    )
  }
  
  if (battleResult) {
    return (
      <BattleResult 
        pokemon1={selectedPokemon1} 
        pokemon2={selectedPokemon2} 
        winner={battleResult}
        battleLog={battleLog}
      />
    )
  }
  
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Battle Simulator</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Select 2 Pokémon to Battle</h2>
        <p className="mb-4 text-gray-600">
          Choose two Pokémon from your team to battle. The battle will compare HP, Attack, and Speed stats to determine the winner.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 mt-6">
          {team.map(pokemon => (
            <div key={pokemon.id} className="w-full sm:w-64">
              <TeamPokemonCard 
                pokemon={pokemon}
                isSelecting={true}
                onSelect={handleSelectPokemon}
                isSelected={
                  (selectedPokemon1 && selectedPokemon1.id === pokemon.id) || 
                  (selectedPokemon2 && selectedPokemon2.id === pokemon.id)
                }
              />
            </div>
          ))}
        </div>
      </div>
      
      {(selectedPokemon1 || selectedPokemon2) && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Selected Pokémon</h2>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <div className="w-64">
              {selectedPokemon1 ? (
                <div className="bg-blue-50 p-4 rounded-lg">
                  <img 
                    src={selectedPokemon1.sprites.front_default} 
                    alt={selectedPokemon1.name} 
                    className="w-32 h-32 mx-auto"
                  />
                  <h3 className="text-center text-lg font-medium capitalize">{selectedPokemon1.name}</h3>
                </div>
              ) : (
                <div className="bg-gray-100 h-48 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                  <span className="text-gray-500">Select first Pokémon</span>
                </div>
              )}
            </div>
            
            <div className="text-3xl font-bold">VS</div>
            
            <div className="w-64">
              {selectedPokemon2 ? (
                <div className="bg-red-50 p-4 rounded-lg">
                  <img 
                    src={selectedPokemon2.sprites.front_default} 
                    alt={selectedPokemon2.name} 
                    className="w-32 h-32 mx-auto"
                  />
                  <h3 className="text-center text-lg font-medium capitalize">{selectedPokemon2.name}</h3>
                </div>
              ) : (
                <div className="bg-gray-100 h-48 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                  <span className="text-gray-500">Select second Pokémon</span>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex justify-center mt-6 space-x-4">
            <button
              onClick={resetSelection}
              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
            >
              Reset Selection
            </button>
            <button
              onClick={simulateBattle}
              disabled={!selectedPokemon1 || !selectedPokemon2 || battling}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded disabled:bg-red-300"
            >
              {battling ? 'Battling...' : 'Start Battle'}
            </button>
          </div>
        </div>
      )}
      
      {battling && battleLog.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Battle Progress</h2>
          <div className="bg-gray-100 rounded-lg p-4">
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
        </div>
      )}
    </div>
  )
}

export default BattleSimulator