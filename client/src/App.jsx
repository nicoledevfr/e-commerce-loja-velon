import BarraDeNavegacao from "./BarraDeNavegacao/BarraDeNavegacao";
import Inicio from "./Inicio/Inicio";
import Sobre from "./Sobre/Sobre";
import Produtos from "./Produtos/Produtos";
import RodaPe from "./RodaPe/RodaPe";
import "./Styles/root.css";
import "./Styles/reset.css";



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
