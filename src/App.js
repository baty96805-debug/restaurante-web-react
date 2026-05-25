import React from "react";
import Inicio from "./components/Inicio";
import Menu from "./components/Menu";
import Contacto from "./components/Contacto";

function App() {
  return (
    <div>
      <h1>Restaurante Familiar</h1>
      <Inicio />
      <Menu />
      <Contacto />
    </div>
  );
}

export default App;
