import "./Inicio.css";
import imagemmodelo from "../assets/modelo-ficticio-colecaonoir.jpg";
import Swal from 'sweetalert2'

function Inicio() {
  function clicarNoSaibaMais() {
    console.log("cliquei")
    Swal.fire({
      title: "Noir Essence: a mais nova coleção Velon",
      text: 'Onde o all black encontra a elegância urbana. A linha Noir Essence da Velon une o caimento impecável da alfaiataria com o peso do streetwear contemporâneo. Peças desenhadas em tons profundos de preto, com tecidos de alta densidade e corte estruturado para quem faz da presença marcante o seu estilo pessoal.',
      icon: 'info',
      confirmButtonText: 'Entendi',
      confirmButtonColor: '#000000',
      background: '#111111', 
      color: '#ffffff'
    })
  }
  return (
    <div className="inicio" id="inicio">
      <div className="parte-texto">
        <p>COLEÇÃO</p>
        <h2>NOIR ESSENCE</h2>
        <button className="botao-saiba-mais" onClick={clicarNoSaibaMais}>Saiba Mais</button>
      </div>
      <div className="parte-imagem">
        <img src={imagemmodelo} alt="Imagem modelo ficticio" />
      </div>
    </div>
  );
}

export default Inicio;
