import styles from './App.module.scss';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PokemonCatalog } from './features/catalog/PokemonCatalog';

const App = () => (
  <>
    <Header />
    <main className={styles.main}>
      <PokemonCatalog />
    </main>
    <Footer />
  </>
);

export default App;
