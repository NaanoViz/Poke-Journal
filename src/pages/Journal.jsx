import { useState, useEffect, useCallback } from 'react';
import { fetchJournal, deleteEntry, updateNickname } from '../services/airtableApi';
import Container from '../shared/Container';
import styles from './Journal.module.css';
import SearchBar from '../shared/SearchBar';
import PokemonBadge from '../features/PokemonBadge.jsx';

const Journal = () => {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [activeSearch, setActiveSearch] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchJournal();
        setEntries(data);
      } catch (err) {
        setError("Failed to load your journal entries.");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const handleSearch = () => {
  setActiveSearch(searchTerm);
  };

  const handleRelease = useCallback(async (id) => {
    if (!window.confirm("Release this Pokémon?")) return;
    try {
      await deleteEntry(id);
      setEntries((prev) => prev.filter(entry => entry.id !== id));
    } catch (err) {
      alert("Error: Could not release Pokémon.");
    }
  }, []);

  const handleRename = async (id, currentName) => {
    const newName = prompt("Enter new nickname:", currentName);
    if (!newName || newName === currentName) return;
    try {
      await updateNickname(id, newName);
      setEntries((prev) => prev.map(entry => 
        entry.id === id ? { ...entry, fields: { ...entry.fields, Nickname: newName } } : entry
      ));
    } catch (err) {
      alert("Error: Could not update nickname.");
    }
  };

  const filteredEntries = entries.filter(entry => {
    const nickname = entry.fields?.Nickname?.toLowerCase() || "";
    const name = entry.fields?.Name?.toLowerCase() || "";
    const search = activeSearch.toLowerCase();
    return nickname.includes(search) || name.includes(search);
  });

  if (loading) return <Container title="Journal"><p>Loading your catches...</p></Container>;
  if (error) return <Container title="Journal"><p>{error}</p></Container>;

  return (
    <Container title="My Journey Log">
      <SearchBar 
        value={searchTerm} 
        onChange={setSearchTerm} 
        onSearch={handleSearch} 
        placeholder="Search nickname or species..."
      />
      {filteredEntries.length === 0 ? (
        <p>No Pokémon caught yet. Go to the Pokedex to start log! "{activeSearch}"</p>
      ) : (
        <div className={styles.list}>
          {filteredEntries.map((entry) => (
            <div key={entry.id} className={styles.entryCard}>
              <PokemonBadge 
                type={entry.fields.Type} 
                id={entry.fields.PokeID} 
              />
              <img src={entry.fields.Sprite} alt={entry.fields.Name} />
              <h3>{entry.fields.Nickname} ({entry.fields.Name})</h3>
              <p>{entry.fields.Notes}</p>
              <div className={styles.actions}>
                <button onClick={() => handleRename(entry.id, entry.fields.Nickname)}>Rename</button>
                <button onClick={() => handleRelease(entry.id)} className={styles.deleteBtn}>Release</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </Container>
  );
};

export default Journal; 