import styles from './Container.module.css';

const Container = ({ children, title }) => {
  return (
    <section className={styles.wrapper}>
      {title && <h2 className={styles.title}>{title}</h2>}
      {children}
    </section>
  );
};

export default Container;