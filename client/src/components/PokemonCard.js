import React from 'react';

export default function PokemonCard({ pokemon }) {
  return (
    <div className="card">
      <h2>{pokemon.name} #{pokemon.id}</h2>

      <img src={pokemon.sprites.official} alt={pokemon.name} />

      <p><b>Description:</b> {pokemon.description}</p>

      <p><b>Types:</b> {pokemon.types.join(', ')}</p>

      <p><b>Abilities:</b> {pokemon.abilities.join(', ')}</p>

      <h3>Stats</h3>
      <ul>
        {pokemon.stats.map(s => (
          <li key={s.name}>{s.name}: {s.value}</li>
        ))}
      </ul>
    </div>
  );
}

