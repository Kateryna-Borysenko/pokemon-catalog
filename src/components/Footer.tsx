import styles from './Footer.module.scss';
import { Pokeball } from './Pokeball';

export const Footer = () => (
  <footer className={styles.footer}>
    <span>Developed by Kateryna Borysenko</span>
    <Pokeball className={styles.ball} />
    <span>{new Date().getFullYear()}</span>
  </footer>
);
