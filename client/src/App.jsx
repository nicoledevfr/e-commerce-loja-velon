import BarraDeNavegacao from "./BarraDeNavegacao/BarraDeNavegacao";
import "./Styles/root.css";
import "./Styles/reset.css";
import Inicio from "./Inicio/Inicio";
import Sobre from "./Sobre/Sobre";

function App() {
  return (
    <>
      <BarraDeNavegacao />
      <Inicio />
      <Sobre />
    </>
  );
}

export default App;
