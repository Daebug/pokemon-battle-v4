import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import PokemonList from './components/pokemon/PokemonList'
import PokemonDetail from './components/pokemon/PokemonDetail'
import TeamBuilder from './components/team/TeamBuilder'
import BattleSimulator from './components/battle/BattleSimulator'
import BattleHistory from './components/battle/BattleHistory'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<PokemonList />} />
          <Route path="/pokemon/:id" element={<PokemonDetail />} />
          <Route path="/team" element={<TeamBuilder />} />
          <Route path="/battle" element={<BattleSimulator />} />
          <Route path="/history" element={<BattleHistory />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App