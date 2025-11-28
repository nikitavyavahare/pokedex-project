import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import PokemonCard from './components/PokemonCard';

function App() {
  const [pokemon, setPokemon] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function search(name) {
    setLoading(true);
    setError('');
    setPokemon(null);

    try {
      const res = await fetch(`http://localhost:5000/api/pokemon/${name}`);
      const json = await res.json();
      if (json.error) setError(json.error);
      else setPokemon(json.data);
    } catch {
      setError("Server error");
    }

    setLoading(false);
  }

  return (
    <div className="app">
      <h1>Pokedex Search</h1>
      <SearchBar onSearch={search} />
      {loading && <p>Loading...</p>}
      {error && <p style={{color:"red"}}>{error}</p>}
      {pokemon && <PokemonCard pokemon={pokemon} />}
    </div>
  );
}

export default App;
