import { Link, useLocation } from 'react-router-dom'

const Navigation = () => {
  const location = useLocation()
  
  const isActive = (path) => {
    return location.pathname === path ? 'bg-red-700' : ''
  }
  
  return (
    <nav className="bg-red-500 text-white shadow-md">
      <div className="container mx-auto">
        <ul className="flex flex-wrap">
          <li className={`p-4 hover:bg-red-600 transition-colors ${isActive('/')}`}>
            <Link to="/" className="flex items-center">
              <span className="mr-1">🔍</span> Browse Pokémon
            </Link>
          </li>
          <li className={`p-4 hover:bg-red-600 transition-colors ${isActive('/team')}`}>
            <Link to="/team" className="flex items-center">
              <span className="mr-1">👥</span> My Team
            </Link>
          </li>
          <li className={`p-4 hover:bg-red-600 transition-colors ${isActive('/battle')}`}>
            <Link to="/battle" className="flex items-center">
              <span className="mr-1">⚔️</span> Battle
            </Link>
          </li>
          <li className={`p-4 hover:bg-red-600 transition-colors ${isActive('/history')}`}>
            <Link to="/history" className="flex items-center">
              <span className="mr-1">📜</span> Battle History
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navigation
