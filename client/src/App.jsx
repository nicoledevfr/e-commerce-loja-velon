import BarraDeNavegacao from "./BarraDeNavegacao/BarraDeNavegacao";
import Inicio from "./Inicio/Inicio";
import Produtos from "./Produtos/Produtos";
import "./Styles/root.css";
import "./Styles/reset.css";

function App() {
  return (
    <>
      <BarraDeNavegacao />
      <Inicio />
      <Produtos />
    </>
  );
}

export default App;
