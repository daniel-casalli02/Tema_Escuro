import TemaDinamico from "../src/temaDinamico.jsx";
import styles from "./App.module.css";

function App() {
  return (
    <div className={styles.appWrapper}>
      {/* O Header tem um estilo neutro para não brigar com a troca de tema contida abaixo dele */}
      <header className={styles.topBar}>
        <h1>Configurações de Interface</h1>
      </header>

      <main className={styles.conteudoPrincipal}>
        {/* O nosso componente vivo entra aqui! */}
        <TemaDinamico />
      </main>

      <footer className={styles.rodape}>
        <p>Prática de React: Hooks e Estilização Condicional</p>
      </footer>
    </div>
  );

}

export default App;
