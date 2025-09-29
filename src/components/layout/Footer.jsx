
const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white p-4 mt-auto">
      <div className="container mx-auto text-center">
        <p>Pokémon Battle App &copy; {new Date().getFullYear()}</p>
        <p className="text-sm mt-2">Powered by <a href="https://pokeapi.co/" target="_blank" rel="noopener noreferrer" className="underline">PokéAPI</a></p>
      </div>
    </footer>
  )
}

export default Footer