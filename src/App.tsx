import styles from './App.module.scss';
import { BackToTop } from './components/BackToTop';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PokemonCatalog } from './features/catalog/PokemonCatalog';

const App = () => (
  <>
    <Header />
    {/* Before the content: after a jump to the top, Tab continues with the search. */}
    <BackToTop />
    <main className={styles.main}>
      <PokemonCatalog />
    </main>
    <Footer />
  </>
);

export default App;
