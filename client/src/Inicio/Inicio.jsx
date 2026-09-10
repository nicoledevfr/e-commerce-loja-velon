import "./Inicio.css";
import imagemmodelo from "../assets/modelo-ficticio-colecaonoir.jpg";

function Inicio() {
  return (
    <div className="inicio">
      <div className="parte-texto">
        <p>COLEÇÃO</p>
        <h2>NOIR ESSENCE</h2>
        <button className="botao-saiba-mais">Saiba Mais</button>
      </div>
      <div className="parte-imagem">
        <img src={imagemmodelo} alt="Imagem modelo ficticio" />
      </div>
    </div>
  );
}

export default Inicio;
