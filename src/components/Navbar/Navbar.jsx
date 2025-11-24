import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar({ search, setSearch }) {
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    // Al buscar, navegamos a home para mostrar resultado filtrado
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar__left">
        <h1 className="navbar__logo">🍽️ React Ristorante</h1>
        <div className="navbar__links">
          <NavLink to="/" end className={({isActive})=> isActive ? "navlink active": "navlink"}>Inicio</NavLink>
          <NavLink to="/categories"  className={({isActive})=> isActive ? "navlink active": "navlink"}>Categorías</NavLink>
        </div>
      </div>

      <form className="navbar__search" onSubmit={onSubmit}>
        <input
          type="text"
          placeholder="Buscar plato..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="navbar__search-input"
        />
      </form>
    </nav>
  );
}