import styles from './SearchBar.module.css';

const SearchBar = ({ value, onChange, onSearch, placeholder }) => {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <div className={styles.searchBar}>
      <input 
        type="text" 
        placeholder={placeholder || "Search..."} 
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown} 
        className={styles.searchInput}
      />
      <button onClick={onSearch} className={styles.searchButton}>
        Search
      </button>
    </div>
  );
};

export default SearchBar;