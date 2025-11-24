import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar({ search, setSearch }) {
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar__left">
        <h1 className="navbar__logo">Carla Restaurante</h1>
        <div className="navbar__links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? "navlink active" : "navlink")}
          >
            Inicio
          </NavLink>
          <NavLink
            to="/categories"
            className={({ isActive }) => (isActive ? "navlink active" : "navlink")}
          >
            Categorías
          </NavLink>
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