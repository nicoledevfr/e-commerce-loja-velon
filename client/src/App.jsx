import BarraDeNavegacao from "./BarraDeNavegacao/BarraDeNavegacao";
import "./Styles/root.css";
import "./Styles/reset.css";
import Inicio from "./Inicio/Inicio";
import Sobre from "./Sobre/Sobre";
import Produtos from "./Produtos/Produtos";

function App() {
  return (
    <>
      <BarraDeNavegacao />
      <Inicio />
      <Sobre />
      <Produtos />
    </>
  );
}

export default App;
