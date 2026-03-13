import { useState } from 'react';
import styles from './CatchForm.module.css';

const CatchForm = ({ selectedPokemon, onConfirm, onCancel }) => {
  const [nickname, setNickname] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (nickname.trim().length < 3) {
      setError('Nickname must be at least 3 characters long!');
      return;
    }

    setError('');
    onConfirm({
      name: selectedPokemon.name,
      sprite: selectedPokemon.sprites.front_default,
      nickname,
      notes
    });
  };

  return (
    <div className={styles.overlay}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <h3>Catching {selectedPokemon.name}!</h3>
        
        <label htmlFor="nickname">Give it a Nickname:</label>
        <input 
          id="nickname"
          type="text" 
          value={nickname} 
          onChange={(e) => setNickname(e.target.value)} 
          placeholder="e.g. John"
        />
        
        {error && <p className={styles.errorText}>{error}</p>}

        <label htmlFor="notes">Journal Entry:</label>
        <textarea 
          id="notes"
          value={notes} 
          onChange={(e) => setNotes(e.target.value)}
        />

        <div className={styles.buttons}>
          <button type="submit">Add to Journal</button>
          <button type="button" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default CatchForm;