import { useState, useEffect } from 'react';
import { fetchPokemonList } from '../services/pokemonApi';
import Container from '../shared/Container';
import styles from './Pokedex.module.css';
import { addToJournal } from '../services/airtableApi.js';
import CatchForm from '../features/CatchForm';


const Pokedex = () => {
  const [pokemon, setPokemon] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  const [selected, setSelected] = useState(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');

  const [activeSearch, setActiveSearch] = useState('');


  useEffect(() => {
    const getPokemon = async () => {
      try {
        const data = await fetchPokemonList();
        setPokemon(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    getPokemon();
  }, []); 

  const handleCatchSubmit = async (formData) => {
    setIsSubmitting(true);
    try {
      await addToJournal({
      ...formData, 
      Type: selected.types[0].type.name, 
      PokeID: selected.id,               
      Sprite: selected.sprites.front_default 
    });
      alert(`${formData.nickname} was added to your Journal!`);
      setSelected(null); 
    } catch (err) {
      alert('Failed to save to Airtable. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSearchSubmit = (e) => {
  if (e) e.preventDefault(); 
  setActiveSearch(searchTerm);
};

const handleKeyDown = (e) => {
  if (e.key === 'Enter') {
    handleSearchSubmit();
  }
};


  if (loading) return <p className={styles.status}>Gathering Pokémon data...</p>;
  if (error) return <p className={styles.error}>Error: {error}</p>;

 return (
    <Container title="Browse & Catch">
      <div className={styles.searchBar}>
  <input 
        type="text" 
        placeholder="Type and press Enter..." 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onKeyDown={handleKeyDown} 
        className={styles.searchInput}
      />
      <button onClick={handleSearchSubmit} className={styles.searchButton}>
        Search
      </button>
    </div>
  
      {selected && (
        <CatchForm 
          selectedPokemon={selected} 
          onConfirm={handleCatchSubmit} 
          onCancel={() => setSelected(null)}
          submitting={isSubmitting}
        />
      )}

  <div className={styles.grid}>
      {pokemon
        .filter((p) => p.name.toLowerCase().includes(activeSearch.toLowerCase())) 
        .map((p) => (
          <div key={p.id} className={styles.card}>
            <img src={p.sprites.front_default} alt={p.name} />
            <h3>{p.name}</h3>
            <button onClick={() => setSelected(p)}>Catch!</button>
          </div>
        ))}
    </div>

    {pokemon.filter((p) => p.name.toLowerCase().includes(activeSearch.toLowerCase())).length === 0 && (
      <p className={styles.noResults}>No Pokémon found matching"{activeSearch}"</p>
    )}
  </Container>
  );
};

export default Pokedex;