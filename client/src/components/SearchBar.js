import React, { useState } from 'react';

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState('');

  function submit(e) {
    e.preventDefault();
    if (value.trim()) onSearch(value.trim().toLowerCase());
  }

  return (
    <form onSubmit={submit}>
      <input
        value={value}
        placeholder="Enter Pokémon name..."
        onChange={e => setValue(e.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  );
}

