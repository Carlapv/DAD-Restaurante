import React from "react";
import { Link } from "react-router-dom";
import "./MenuItem.css";

export default function MenuItem({ item }) {
  return (
    <div className="menu-item">
      <Link to={`/meal/${item.id}`} className="menu-item__link">
        <img src={item.thumb} alt={item.name} className="menu-item__img" />
        <div className="menu-item__body">
          <h2 className="menu-item__name">{item.name}</h2>
          <p className="menu-item__category">{item.category}</p>
          <p className="menu-item__price"> {item.price} €</p>
        </div>
      </Link>
    </div>
  );
}