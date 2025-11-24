import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import MenuList from "../MenuList/MenuList.jsx"; 
import "./CategoriasPaginas.css";

export default function CategoriasPaginas() {
  const { category } = useParams(); 
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false); 

  useEffect(() => {
    setLoading(true);
    setError(false);

    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.meals) {
          const normalized = data.meals.map((item) => ({
            id: item.idMeal,
            name: item.strMeal,
            thumb: item.strMealThumb,
            price: (Math.random() * 15 + 5).toFixed(2),
          }));
          setItems(normalized);
        } else {
          setItems([]);
        }
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <div className="categoria-page">
      <h1>Categoría: {category}</h1>

      {loading && <p>Cargando...</p>}
      {error && <p className="status error">Error al cargar</p>}

      {!loading && !error && <MenuList items={items} />}
    </div>
  );
}