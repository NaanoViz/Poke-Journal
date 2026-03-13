export const fetchPokemonList = async (limit = 50) => {
 const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}`);
  
  if (!response.ok) throw new Error('Failed to fetch Pokémon');
  const data = await response.json();
  
  const detailedData = await Promise.all(
    data.results.map(async (pokemon) => {
      const res = await fetch(pokemon.url);
      return res.json();
    })
  );
  return detailedData;
};