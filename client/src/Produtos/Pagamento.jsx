import React from "react";
import "./Pagamento.css";
import Swal from "sweetalert2";

function Pagamento() {
  function Pagar() {
    Swal.fire({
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
      }
    });
  }

  return (
    <div className="pagamento-container">
      <div>
        <h1 className="titulo-pagamento">Finalize sua compra</h1>
        <h2 className="subtitulo-pagamento">Produtos no carrinho</h2>
        <div className="info-produto">
          <div className="nome-e-quantia">
            <p className="nome-produto">
              Tênis Feminino Grand Court 3.0 adidas Ftwwht/cblack/ftwwht Liso 38
              Br
            </p>
            <input type="number" className="quantidade-produtos" min={1} />
          </div>

          <p className="cor-produto">Cor: Ftwwht/Cblack/Ftwwht</p>
          <p className="preco-produto">Produto: R$ 399,99</p>
        </div>
      </div>

      <div className="resumo-compra">
        <h2 className="texto-resumo-compra">Resumo da compra</h2>
        <p className="frete">Frete: Grátis</p>
        <p className="total-compra">
          <strong>Total:</strong>R$ 273,67
        </p>
        <div className="container-botao-pagar">
          <button type="button" className="botao-pagar" onClick={Pagar}>
          Pagar e finalizar
        </button>
        </div>
        
      </div>
    </div>
  );
}
export default Pagamento;
