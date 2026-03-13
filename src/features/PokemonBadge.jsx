import styles from './PokemonBadge.module.css';

const PokemonBadge = ({ type, id }) => {

  const getGeneration = (id) => {
    if (id <= 151) return 'Gen 1';
    if (id <= 251) return 'Gen 2';
    if (id <= 386) return 'Gen 3';
    if (id <= 493) return 'Gen 4';
    if (id <= 649) return 'Gen 5';
    if (id <= 751) return 'Gen 6';
    if (id <= 801) return 'Gen 7';
    if (id <= 905) return 'Gen 8';
    return 'Gen 9';
  };

const typeClass = styles[type?.toLowerCase()] || '';


  return (
    <div className={styles.badgeContainer}>
      <span className={`${styles.badge} ${typeClass}`}>
        {type}
      </span>
      <span className={`${styles.badge} ${styles.genBadge}`}>
        {getGeneration(id)}
      </span>
    </div>
  );
};

export default PokemonBadge;