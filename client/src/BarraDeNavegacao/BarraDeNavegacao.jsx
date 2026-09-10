import "./BarraDeNavegacao.css";


function BarraDeNavegacao() {
  return (
    <div className="BarraDeNavegacao">
      <header>
        <nav className="container_navegacao">
          <div className="logomarca_velon">Velon</div>
          <div className="barraDeNavegacao">
            <ul className="links">
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#catalogo">Catalogo</a>
              </li>
              <li>
                <a href="#contato">Contato</a>
              </li>
              <li>
                <a href="#Diferenciais">Diferenciais</a>
              </li>
              <li>
                <a href="#NoirEssence">Noir Essence</a>
              </li>
              <li>
                <a href="#Editorial">Editorial</a>
              </li>
              <li>
                <a href="InnerCircle">InnerCircle</a>
              </li>
            </ul>
          </div>
        </nav>
      </header>
    </div>
  );
}

export default BarraDeNavegacao;




