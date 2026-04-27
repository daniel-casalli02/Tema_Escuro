import { useState } from "react";
import styles from "./TemaDinamico.module.css";

function TemaDinamico() {
  // Estado booleano: false = Light Mode, true = Dark Mode
  const [modoEscuro, setModoEscuro] = useState(false);

  // A função que inverte o tema vai aqui
      // Função que inverte o booleano a cada clique
  const alternarTema = () => {
    setModoEscuro(!modoEscuro);
  };

  return (
    /* 1. Ternário para escolher a classe CSS (juntamos a base comum + a classe variante light ou dark) */
    <div className={`${styles.containerBase} ${modoEscuro ? styles.containerDark : styles.containerLight}`}>
      
      <div className={styles.card}>
        {/* 2. Ternário para decidir qual saudação e ícone mostrar no título */}
        <h1>{modoEscuro ? "Boa Noite! 🌙" : "Bom Dia! ☀️"}</h1>
        <p>Clique no botão abaixo para alterar o tema da aplicação.</p>
        
        {/* 3. Ternário que inverte o próprio texto dentro do botão de ação */}
        <button onClick={alternarTema} className={styles.botao}>
          Mudar para o Modo {modoEscuro ? "Claro" : "Escuro"}
        </button>
      </div>

    </div>
  );

}
export default TemaDinamico;