import "./Pagamento.css";
import Swal from "sweetalert2";
import { RiDeleteBin4Line } from "react-icons/ri";
import { IoArrowBackCircle } from "react-icons/io5";
import { FaCartShopping } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const formatarPreco = (preco) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number(preco));

function Pagamento() {
  const navigate = useNavigate();
  const [carrinho, setCarrinho] = useState(() => {
    const carrinhoSalvo = JSON.parse(localStorage.getItem("carrinho") || "[]");
    return Array.isArray(carrinhoSalvo)
      ? carrinhoSalvo.map((produto) => ({
          ...produto,
          quantidade:
            Number.isInteger(produto.quantidade) && produto.quantidade > 0
              ? produto.quantidade
              : 1,
        }))
      : [];
  });
  const total = carrinho.reduce(
    (soma, produto) => soma + Number(produto.preco) * produto.quantidade,
    0,
  );

  function AtualizarQuantidade(index, quantidade) {
    const quantidadeValida = Math.max(1, Math.floor(Number(quantidade) || 1));
    const carrinhoAtualizado = carrinho.map((produto, indice) =>
      indice === index ? { ...produto, quantidade: quantidadeValida } : produto,
    );

    setCarrinho(carrinhoAtualizado);
    localStorage.setItem("carrinho", JSON.stringify(carrinhoAtualizado));

  }
  function RemoverProduto(index) {
    const carrinhoAtualizado = carrinho.filter((_, indice) => indice !== index);
    setCarrinho(carrinhoAtualizado);
    localStorage.setItem("carrinho", JSON.stringify(carrinhoAtualizado));
  }

  async function Pagar() {
    const resultado = await Swal.fire({
      title: "COMPRA FINALIZADA",
      text: "O produto será enviado em até 5 dias úteis",
      icon: "success",
      confirmButtonText: "OK",
      background: "#0a0a0a",
      color: "#ffffff",
      iconColor: "#568a61",
      buttonsStyling: false,
      customClass: {
        confirmButton: "botao-ok-pagamento",
        title: "titulo-swal-compra",
        popup: "texto-swal-compra",
      },
    });

    if (resultado.isConfirmed) {
      localStorage.removeItem("carrinho");
      setCarrinho([]);
    }
  }

  return (
    <div className="pagamento-container">

      <div>
        <a onClick={() => navigate("/")} className="voltar-pagamento">
          <IoArrowBackCircle className="btn-voltar-pagamento"/>
        </a>
        <h1 className="titulo-pagamento">Finalize sua compra</h1>
        <h2 className="subtitulo-pagamento">Produtos no carrinho</h2>
        <div className="info-produtos">
          {carrinho.length === 0 ? (
            <p>Seu carrinho está vazio.</p>
          ) : (
            carrinho.map((produto, index) => (
              <div className="info-produto" key={`${produto.id}-${index}`}>
                <div className="nome-e-quantia">
                  <p className="nome-produto">{produto.nome}</p>
                  <div className="controle-quantidade">
                    <button
                      type="button"
                      className="botao-ajustar-quantidade"
                      aria-label={`Diminuir quantidade de ${produto.nome}`}
                      disabled={produto.quantidade <= 1}
                      onClick={() =>
                        AtualizarQuantidade(index, produto.quantidade - 1)
                      }
                    >
                      −
                    </button>
                    <input
                      type="number"
                      className="quantidade-produtos"
                      min={1}
                      step={1}
                      value={produto.quantidade}
                      aria-label={`Quantidade de ${produto.nome}`}
                      onChange={(event) =>
                        AtualizarQuantidade(index, event.target.value)
                      }
                    />
                    <button
                      type="button"
                      className="botao-ajustar-quantidade"
                      aria-label={`Aumentar quantidade de ${produto.nome}`}
                      onClick={() =>
                        AtualizarQuantidade(index, produto.quantidade + 1)
                      }
                    >
                      +
                    </button>
                  </div>
                  <RiDeleteBin4Line className="botao-remover-produto" onClick={() => RemoverProduto(index)} />
                </div>
                <p className="preco-produto">
                  Produto: {formatarPreco(produto.preco)}
                </p>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="resumo-compra">
        <h2 className="texto-resumo-compra">Resumo da compra</h2>
        <div className="icone-carrinho">
          <FaCartShopping/>
        </div>

        <p className="frete">Frete: Grátis</p>
        <p className="total-compra">
          <strong>Total:</strong> {formatarPreco(total)}
        </p>
        <div className="container-botao-pagar">
          <button
            type="button"
            className="botao-pagar"
            onClick={Pagar}
            disabled={carrinho.length === 0}
          >
            Pagar e finalizar
          </button>
        </div>
      </div>
    </div>
  );
}
export default Pagamento;
