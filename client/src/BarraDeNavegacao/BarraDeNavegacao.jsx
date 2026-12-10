import "./BarraDeNavegacao.css";
import { useState } from "react";

function BarraDeNavegacao() {
  const [estaAberto, setEstaAberto] = useState(false);

  function HamburguerNav() {
    setEstaAberto(!estaAberto);
  }


  return (
    <div className="BarraDeNavegacao">
      <header>
        <nav className="container_navegacao">
          <div className="logomarca_velon">Velon</div>

         <button 
            className={`botao_hamburguer ${estaAberto ? "ativo" : ""}`} 
            onClick={HamburguerNav}
            aria-label="Abrir menu"
          >
            <span className="linha"></span>
            <span className="linha"></span>
            <span className="linha"></span>
          </button>


          <div className={`barraDeNavegacao ${estaAberto ? "ativa" : ""}`}>
            <ul className="links">
              <li>
                <a href="#home" onClick={() => setEstaAberto(false)}>Home</a>
              </li>
              <li>
                <a href="#catalogo" onClick={() => setEstaAberto(false)}>Catalogo</a>
              </li>
              <li>
                <a href="#contato" onClick={() => setEstaAberto(false)}>Contato</a>
              </li>
            </ul>
          </div>
        </nav>
      </header>
    </div>
  );
}

export default BarraDeNavegacao;









