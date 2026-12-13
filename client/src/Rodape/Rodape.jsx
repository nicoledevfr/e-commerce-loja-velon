import "./Rodape.css";

export function RodaPe() {
  const anoAtual = new Date().getFullYear();

  return (
    <footer className="rodape-velon">
      <div className="rodape-conteudo">
        <div className="rodape-marca">
          <h2 className="rodape-logo">VELON</h2>
          <p className="rodape-subtitulo">Essência Noir & Moda Subterrânea.</p>
        </div>

        <div className="rodape-coluna">
          <h4 className="rodape-titulo">SUPORTE</h4>
          <ul>
            <li>
              <a href="#Duvidas">Dúvidas Frequentes</a>
            </li>
            <li>
              <a href="#Envios">Envios e Devoluções</a>
            </li>
            <li>
              <a href="#Contato">Contato</a>
            </li>
            <li>
              <a href="#Privacidade">Termos e Privacidade</a>
            </li>
          </ul>
        </div>

        {/* Redes Sociais */}
        <div className="rodape-coluna">
          <h4 className="rodape-titulo">REDES</h4>
          <ul>
            <li>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                Instagram
              </a>
            </li>
            <li>
              <a href="https://tiktok.com" target="_blank" rel="noreferrer">
                TikTok
              </a>
            </li>
            <li>
              <a href="https://pinterest.com" target="_blank" rel="noreferrer">
                Pinterest
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="rodape-inferior">
        <p>&copy; {anoAtual} VELON. TODOS OS DIREITOS RESERVADOS.</p>

        <p className="rodape-credito">
          DESENVOLVIDO POR <span>nicoledevfr</span>
        </p>
      </div>
    </footer>
  );
}

export default RodaPe;
