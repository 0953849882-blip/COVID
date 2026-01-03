function Menu({ cambiarVista }) {
  return (
    <nav style={{ textAlign: "center", marginTop: "20px" }}>
      <button onClick={() => cambiarVista("inicio")}>Inicio</button>
      <button onClick={() => cambiarVista("noticias")}>Noticias</button>
      <button onClick={() => cambiarVista("mortandad")}>Mortandad</button>
    </nav>
  );
}

export default Menu;
