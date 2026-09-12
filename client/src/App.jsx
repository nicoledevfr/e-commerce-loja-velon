import { Routes, Route } from "react-router-dom";
import BarraDeNavegacao from "./BarraDeNavegacao/BarraDeNavegacao";
import Inicio from "./Inicio/Inicio";
import Sobre from "./Sobre/Sobre";
import Produtos from "./Produtos/Produtos";
import Pagamento from "./Produtos/Pagamento";
import "./Styles/root.css";
import "./Styles/reset.css";
import RodaPe from "./RodaPe/RodaPe";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <BarraDeNavegacao />
            <Inicio />
            <Sobre />
            <Produtos />
            <RodaPe />
          </>
        }
      />
      <Route path="/pagamento" element={<Pagamento />} />
    </Routes>
  );
}

export default App;
