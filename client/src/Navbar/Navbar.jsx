import "./Navbar.css";

function Navbar() {
  return (
    <div className="Navbar">
      <header>
        <nav class="container_navegacao">
            <div class="logomarca_velon">Velon
            </div>
            <div class="barraDeNavegacao">
                <ul class="links">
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
                      <a heref="#diferenciais">Diferenciais</a>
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
  )
}

export default Navbar;



