import React from "react";
import MenuItem from "../MenuItem/MenuItem.jsx"; 
import "./MenuList.css";

export default function MenuList({ items }) {
  if (!items || items.length === 0) {
    return <p className="menu-list__status">No se encontraron platos 😔</p>;
  }

  return (
    <div className="menu-list__grid">
      {items.map((item) => (
        <MenuItem key={item.id} item={item} />
      ))}
    </div>
  );
}