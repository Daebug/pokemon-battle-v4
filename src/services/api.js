// Base URL for the PokeAPI
const BASE_URL = 'https://pokeapi.co/api/v2'
const JSON_SERVER = 'http://localhost:3000'

// Function to get a list of Pokemon with pagination
export const getPokemonList = async (limit = 20, offset = 0) => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`)
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching Pokemon list:', error)
    throw error
  }
}

// Function to get detailed information about a specific Pokemon
export const getPokemonDetails = async (idOrName) => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon/${idOrName}`)
    const data = await response.json()
    return data
  } catch (error) {
    console.error(`Error fetching details for Pokemon ${idOrName}:`, error)
    throw error
  }
}

// Function to search Pokemon by name
export const searchPokemon = async (name) => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon/${name.toLowerCase()}`)
    const data = await response.json()
    return data
  } catch (error) {
    console.error(`Error searching for Pokemon ${name}:`, error)
    throw error
  }
}

// Team management functions
export const getTeam = async () => {
  try {
    const response = await fetch(`${JSON_SERVER}/team`)
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching team:', error)
    throw error
  }
}

export const addToTeam = async (pokemon) => {
  try {
    const team = await getTeam()
    
    // Check if team already has 6 Pokemon
    if (team.length >= 6) {
      throw new Error('Team can have a maximum of 6 Pokemon')
    }
    
    // Check if Pokemon is already in team
    if (team.some(p => p.id === pokemon.id)) {
      throw new Error('This Pokemon is already in your team')
    }
    
    const response = await fetch(`${JSON_SERVER}/team`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(pokemon),
    })
    
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error adding Pokemon to team:', error)
    throw error
  }
}

export const removeFromTeam = async (pokemonId) => {
  try {
    const team = await getTeam()
    const pokemon = team.find(p => p.id === pokemonId)
    
    if (!pokemon) {
      throw new Error('Pokemon not found in team')
    }
    
    const response = await fetch(`${JSON_SERVER}/team/${pokemon.id}`, {
      method: 'DELETE',
    })
    
    return true
  } catch (error) {
    console.error(`Error removing Pokemon ${pokemonId} from team:`, error)
    throw error
  }
}

// Battle functions
export const saveBattleResult = async (battle) => {
  try {
    const response = await fetch(`${JSON_SERVER}/battles`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...battle,
        date: new Date().toISOString(),
      }),
    })
    
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error saving battle result:', error)
    throw error
  }
}

export const getBattleHistory = async () => {
  try {
    const response = await fetch(`${JSON_SERVER}/battles`)
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching battle history:', error)
    throw error
  }
}