import React from "react";
import MenuList from "../MenuList/MenuList.jsx"; 
import "./Home.css";

export default function Home({ items, isLoading, error }) {
  return (
    <div>
      {isLoading && <p className="status">Cargando menú...</p>}
      {error && <p className="status error">❌ {error}</p>}
      {!isLoading && !error && <MenuList items={items} />}
    </div>
  );
}