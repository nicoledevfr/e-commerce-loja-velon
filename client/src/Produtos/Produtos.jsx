import "./Produtos.css";
import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function Produtos() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3001";

  useEffect(() => {
    axios
      .get(`${apiUrl}/api/produtos`)
      .then((response) => {
        setProdutos(response.data);
      })
      .catch((error) => {
        console.error("Erro ao buscar produtos:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [apiUrl]);

  const produtosNoir = produtos.filter((p) => p.categoria === "Noir");
  const produtosPopulares = produtos.filter((p) => p.categoria === "Populares");

  if (loading) return <p>Carregando produtos...</p>;

  function ClicarNoComprar(produto) {
    try {
      const carrinho = JSON.parse(localStorage.getItem("carrinho") || "[]");

      if (!Array.isArray(carrinho)) {
        throw new Error("Os dados salvos no carrinho são inválidos.");
      }

      const itemExistente = carrinho.find((item) => item.id === produto.id);
      const carrinhoAtualizado = itemExistente
        ? carrinho.map((item) =>
            item.id === produto.id
              ? { ...item, quantidade: (Number(item.quantidade) || 1) + 1 }
              : item,
          )
        : [...carrinho, { ...produto, quantidade: 1 }];

      localStorage.setItem("carrinho", JSON.stringify(carrinhoAtualizado));
    } catch (error) {
      console.error("Erro ao adicionar produto ao carrinho:", error);
      Swal.fire({
        title: "NÃO FOI POSSÍVEL ADICIONAR",
        text: "Tente novamente.",
        icon: "error",
        background: "#0a0a0a",
        color: "#ffffff",
      });
      return;
    }

    Swal.fire({
      title: "ITEM ADICIONADO",
      text: "O produto foi adicionado na sua sacola.",
      icon: "success",
      showCancelButton: true,
      confirmButtonText: "FINALIZAR COMPRA",
      cancelButtonText: "CONTINUAR COMPRANDO",
      reverseButtons: true,
      background: "#0a0a0a",
      color: "#ffffff",
      iconColor: "#568a61",
      buttonsStyling: false,
      customClass: {
        popup: "swal-subtitulo",
        title: "swal-titulo",
        confirmButton: "meu-botao-confirmar",
        cancelButton: "meu-botao-cancelar",
      },
    }).then(function (result) {
      if (result.isConfirmed) {
        navigate("/pagamento");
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
                <p className="preco-produto">R$ {produto.preco}</p>
                <button
                  className="botao-comprar-produto"
                  onClick={() => ClicarNoComprar(produto)}
                >
                  Comprar
                </button>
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
                <p className="preco-produto">R$ {produto.preco}</p>
                <button
                  className="botao-comprar-produto"
                  onClick={() => ClicarNoComprar(produto)}
                >
                  Comprar
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
export default Produtos;
