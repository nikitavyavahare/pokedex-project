const express = require('express');
const axios = require('axios');
const LRU = require('lru-cache');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const { LRUCache } = require('lru-cache');

const cache = new LRUCache({
  max: 200,
  ttl: 1000 * 60 * 5
});


app.get('/api/pokemon/:name', async (req, res) => {
  try {
    const name = req.params.name.toLowerCase();
    const key = `pokemon:${name}`;

    if (cache.has(key)) {
      return res.json({source: "cache", data: cache.get(key)});
    }

    const pokemonUrl = `https://pokeapi.co/api/v2/pokemon/${name}`;
    const speciesUrl = `https://pokeapi.co/api/v2/pokemon-species/${name}`;

    const [pRes, sRes] = await Promise.all([
      axios.get(pokemonUrl),
      axios.get(speciesUrl)
    ]);

    const descriptionEntry = sRes.data.flavor_text_entries.find(e => e.language.name === "en");

    const finalData = {
      id: pRes.data.id,
      name: pRes.data.name,
      sprites: {
        official: pRes.data.sprites.other["official-artwork"].front_default
      },
      types: pRes.data.types.map(t => t.type.name),
      abilities: pRes.data.abilities.map(a => a.ability.name),
      stats: pRes.data.stats.map(s => ({
        name: s.stat.name,
        value: s.base_stat
      })),
      description: descriptionEntry ? descriptionEntry.flavor_text.replace(/\n/g, " ") : ""
    };

    cache.set(key, finalData);
    res.json({source: "api", data: finalData});

  } catch (err) {
    res.status(404).json({error: "Pokemon not found"});
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));
