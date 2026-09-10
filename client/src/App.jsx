import BarraDeNavegacao from "./BarraDeNavegacao/BarraDeNavegacao";
import Inicio from "./Inicio/Inicio";
import Sobre from "./Sobre/Sobre";
import Produtos from "./Produtos/Produtos";
import "./Styles/root.css";
import "./Styles/reset.css";
import RodaPe from "./RodaPe/RodaPe";

function App() {
  return (
    <>
      <BarraDeNavegacao />
      <Inicio />
      <Sobre />
      <Produtos />
      <RodaPe />
    </>
  );
}
export default App;
