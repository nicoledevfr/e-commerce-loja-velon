import "./Produtos.css";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
import Swal from "sweetalert2";

function Produtos() {

  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:3001/api/produtos")
      .then((response) => {
        setProdutos(response.data);
      })
      .catch((error) => {
        console.error("Erro ao buscar produtos:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const produtosNoir = produtos.filter((p) => p.categoria === "Noir");
  const produtosPopulares = produtos.filter((p) => p.categoria === "Populares");

  if (loading) return <p>Carregando produtos...</p>;

  function ClicarNoComprar() {
    Swal.fire({
    title: 'ITEM ADICIONADO',
    text: 'O produto foi adicionado na sua sacola.',
    icon: 'success',
    showCancelButton: true,
    confirmButtonText: 'FINALIZAR COMPRA',
    cancelButtonText: 'CONTINUAR COMPRANDO',
    reverseButtons: true,
    background: '#0a0a0a',
    color: '#ffffff',
    iconColor: '#568a61',
    buttonsStyling: false,
    customClass: {
      popup: 'swal-subtitulo',
      title: 'swal-titulo',
      confirmButton: 'meu-botao-confirmar',
      cancelButton: 'meu-botao-cancelar'
    }
  }).then(function(result) {
    if (result.isConfirmed) {
      window.location.href = '/checkout';
    }
  });
  }


  return (
    <div id="catalogo">
      <div>
        <p className="titulo-produtos">Produtos NOIR ESSENCE </p>
        <div className="produtos">
          <div className="container-cards">
            {produtosNoir.map((produto) => (
              <div key={produto.id} className="card-produto">
                <div className="container-imagem">
                  <img src={produto.imagem} alt={produto.nome} />
                </div>
                <p className="nome-produto">{produto.nome}</p>
                <p className="preco-produto">{produto.preco}</p>
                <button className="botao-comprar-produto" onClick={ClicarNoComprar}>Comprar</button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        <p className="titulo-produtos">Mais Populares da Velon</p>
        <div className="produtos">
          <div className="container-cards">
            {produtosPopulares.map((produto) => (
              <div key={produto.id} className="card-produto">
                <div className="container-imagem">
                  <img src={produto.imagem} alt={produto.nome} />
                </div>
                <p className="nome-produto">{produto.nome}</p>
                <p className="preco-produto">{produto.preco}</p>
                <button className="botao-comprar-produto" onClick={ClicarNoComprar}>Comprar</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
export default Produtos;
