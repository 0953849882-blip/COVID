import { useState } from "react";
import Header from "./components/Header";
import Menu from "./components/Menu";
import Inicio from "./components/Inicio";
import Noticias from "./components/Noticias";
import Mortandad from "./components/Mortandad";

function App() {
  const [vista, setVista] = useState("inicio");

  return (
    <div style={{ backgroundColor: "rgba(118, 183, 230, 1)", minHeight: "100vh", width: "100vw" }}>
      <Header />
      <Menu cambiarVista={setVista} />

      <main style={{ padding: "20px", color: "white" }}>
        {vista === "inicio" && <Inicio />}
        {vista === "noticias" && <Noticias />}
        {vista === "mortandad" && <Mortandad />}
      </main>
    </div>
  );
}

export default App;
