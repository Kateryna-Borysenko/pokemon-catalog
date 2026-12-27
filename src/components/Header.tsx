import styles from './Header.module.scss';
import { Pokeball } from './Pokeball';
import { ThemeToggle } from './ThemeToggle';
import { Wordmark } from './Wordmark';

export const Header = () => (
  <header className={styles.header}>
    <div className={styles.inner}>
      <Pokeball className={styles.logo} />
      <h1 className={styles.title}>
        <Wordmark className={styles.wordmark} />
      </h1>
      <ThemeToggle />
    </div>
  </header>
);
